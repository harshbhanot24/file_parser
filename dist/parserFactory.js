"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const JavascriptParser_1 = require("./Parsers/JavascriptParser");
const JavaParser_1 = require("./Parsers/JavaParser");
class ParserFactory {
    static getParser(extension) {
        // Ensure extension starts with a dot
        const ext = extension.startsWith('.') ? extension : `.${extension}`;
        for (const parser of this.parsers) {
            if (parser.getSupportedExtensions().includes(ext)) {
                return parser;
            }
        }
        throw new Error(`No parser found for extension: ${extension}`);
    }
    static getSupportedExtensions() {
        return this.parsers.flatMap(parser => parser.getSupportedExtensions());
    }
}
ParserFactory.parsers = [
    new JavascriptParser_1.JavascriptParser(),
    new JavaParser_1.JavaParser(),
    // Add more parsers here as needed
];
exports.default = ParserFactory;
