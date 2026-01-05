"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const JavascriptParser_1 = require("./JavascriptParser");
class ParserFactory {
    static getParser(extension) {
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
    // can add more parsers here as needed
];
exports.default = ParserFactory;
