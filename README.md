# MiniCode

**A lightweight online code toolkit for formatting, minifying, and validating code.**

MiniCode is a browser-based developer tool that helps you format, minify, and validate HTML, CSS, JavaScript, JSON, and XML in one simple workspace.

It is built to be fast, easy to use, and lightweight, with code processing performed locally in your browser.

## Features

- **Code Minification** — Reduce code size by removing unnecessary whitespace and formatting.
- **Code Beautification** — Format code with consistent indentation and readable structure.
- **Code Validation** — Check code syntax and detect errors.
- **Live Code Editors** — Separate input and output editors for a clean workflow.
- **Copy to Clipboard** — Quickly copy input or processed code.
- **Multiple Languages** — Support for HTML, CSS, JavaScript, JSON, and XML.
- **Custom Indentation** — Choose between 2 or 4 spaces where supported.
- **Dark and Light Themes** — Switch between themes based on your preference.
- **Responsive Design** — Use MiniCode on desktop, tablet, and mobile devices.
- **Browser-Based Processing** — Your code is processed locally without automatic server uploads.

## Supported Languages

| Language | Minify | Beautify | Validate |
|---|:---:|:---:|:---:|
| HTML | ✓ | ✓ | ✓ |
| CSS | ✓ | ✓ | ✓ |
| JavaScript | ✓ | ✓ | ✓ |
| JSON | ✓ | ✓ | ✓ |
| XML | ✓ | ✓ | ✓ |

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- CodeMirror 6

**Processing Engines**
- JSON — Native JavaScript JSON API
- HTML — parse5
- CSS — PostCSS
- JavaScript — Babel Parser, Prettier, and Terser
- XML — xml-formatter

**Backend**
- Node.js
- Fastify

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 22 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/N4choiR/ZouviroMC.git
cd ZouviroMC
```

Install dependencies:

```bash
npm install
```

### Development

Start the development environment:

```bash
npm run dev
```

### Build

Build the project:

```bash
npm run build
```

## Project Structure

```text
MiniCode/
├── apps/
│   ├── web/
│   │   └── src/
│   │       ├── app/
│   │       ├── components/
│   │       └── engines/
│   │           └── browser/
│   └── api/
├── packages/
│   └── core/
├── package.json
└── package-lock.json
```

## Privacy

MiniCode processes supported code locally in your browser. Your input is not automatically uploaded to a remote server for processing.

## Roadmap

- [x] HTML processing
- [x] CSS processing
- [x] JavaScript processing
- [x] JSON processing
- [x] XML processing
- [x] Dark and light themes
- [x] Responsive workspace
- [x] Copy input and output
- [ ] Additional developer tools
- [ ] More language and format support

## Contributing

Contributions, suggestions, and bug reports are welcome.

Feel free to open an issue or submit a pull request.

## License

This project is currently maintained by [N4choiR](https://github.com/N4choiR).

A license has not yet been specified.
