import formatXml from "xml-formatter";

export type XmlOperation = "minify" | "beautify" | "validate";

export type XmlResult =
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

export function processXml(
  source: string,
  operation: XmlOperation,
  indentation: 2 | 4 = 2,
): XmlResult {
  if (!source.trim()) {
    return {
      success: false,
      output: "",
      message: "Please enter XML code first.",
    };
  }

  try {
    const options = {
      strictMode: true,
      throwOnFailure: true,
    };

    if (operation === "validate") {
      formatXml(source, options);

      return {
        success: true,
        output: source,
        message: "Valid XML. No syntax errors found.",
      };
    }

    if (operation === "minify") {
      const output = formatXml.minify(source, options);

      return {
        success: true,
        output,
        message: "XML minified successfully.",
      };
    }

    const output = formatXml(source, {
      ...options,
      indentation: " ".repeat(indentation),
      lineSeparator: "\n",
    });

    return {
      success: true,
      output,
      message: `XML formatted successfully (${indentation} spaces).`,
    };
  } catch (error) {
    return {
      success: false,
      output: "",
      message:
        error instanceof Error
          ? error.message
          : "An unexpected XML processing error occurred.",
    };
  }
}