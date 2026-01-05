"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JavascriptParser = void 0;
class JavascriptParser {
    getSupportedExtensions() {
        return ['.js', '.jsx', '.ts', '.tsx'];
    }
    classifyLine(line, context) {
        const trimmedLine = line.trim();
        // Check for blank lines
        if (trimmedLine.length === 0) {
            return {
                type: "WHITESPACE" /* LineType.WHITESPACE */,
                context,
            };
        }
        // If we're inside a multi-line comment
        if (context?.isMultiLineComment) {
            // Check if this line ends the multi-line comment
            if (trimmedLine.includes('*/')) {
                return {
                    type: "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */,
                    context: { isMultiLineComment: false },
                };
            }
            return {
                type: "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */,
                context: { isMultiLineComment: true },
            };
        }
        if (trimmedLine.startsWith('/*')) {
            const commentEnd = trimmedLine.indexOf('*/', 2);
            if (commentEnd !== -1) {
                return {
                    type: "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */,
                    context: { isMultiLineComment: false },
                };
            }
            return {
                type: "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */,
                context: { isMultiLineComment: true },
            };
        }
        if (trimmedLine.startsWith('//')) {
            return {
                type: "SINGLE_LINE_COMMENT" /* LineType.SINGLE_LINE_COMMENT */,
                context: { isMultiLineComment: false },
            };
        }
        return {
            type: "CODE" /* LineType.CODE */,
            context: { isMultiLineComment: false },
        };
    }
}
exports.JavascriptParser = JavascriptParser;
