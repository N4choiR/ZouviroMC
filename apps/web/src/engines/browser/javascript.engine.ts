import { parse } from "@babel/parser";
import { minify } from "terser";
import * as prettier from "prettier/standalone";
import * as babelPlugin from "prettier/plugins/babel";
import * as estreePlugin from "prettier/plugins/estree";

export type JavaScriptOperation = "minify" | "beautify" | "validate";

export type JavaScriptResult =
  | {
      success: true;
      output: string;
      message: string;
    }
  | {
      success: false;
      output: "";
      message: string;
    };

export async function processJavaScript(
  source: string,
  operation: JavaScriptOperation,
  indentation: 2 | 4 = 2,
): Promise<JavaScriptResult> {
  if (!source.trim()) {
    return {
      success: false,
      output: "",
      message: "Please enter JavaScript code first.",
    };
  }

  try {
    parse(source, {
      sourceType: "unambiguous",
      errorRecovery: false,
    });

    if (operation === "validate") {
      return {
        success: true,
        output: source,
        message: "Valid JavaScript. No syntax errors found.",
      };
    }

    if (operation === "minify") {
      const result = await minify(source, {
        compress: true,
        mangle: true,
        format: {
          comments: /^!/,
        },
      });

      if (!result.code) {
        throw new Error("JavaScript minification failed.");
      }

      return {
        success: true,
        output: result.code,
        message: "JavaScript minified successfully.",
      };
    }

    const output = await prettier.format(source, {
      parser: "babel",
      plugins: [babelPlugin, estreePlugin],
      tabWidth: indentation,
      useTabs: false,
    });

    return {
      success: true,
      output,
      message: `JavaScript formatted successfully (${indentation} spaces).`,
    };
  } catch (error) {
    return {
      success: false,
      output: "",
      message:
        error instanceof Error
          ? error.message
          : "An unexpected JavaScript processing error occurred.",
    };
  }
}