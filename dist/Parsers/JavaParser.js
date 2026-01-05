"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JavaParser = void 0;
class JavaParser {
    getSupportedExtensions() {
        return ['.java'];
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
            // Still inside the multi-line comment
            return {
                type: "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */,
                context: { isMultiLineComment: true },
            };
        }
        // Check if this line starts a multi-line comment (including Javadoc /** */)
        if (trimmedLine.startsWith('/*')) {
            // Check if it also ends on the same line
            const commentEnd = trimmedLine.indexOf('*/', 2);
            if (commentEnd !== -1) {
                // Multi-line comment starts and ends on the same line
                return {
                    type: "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */,
                    context: { isMultiLineComment: false },
                };
            }
            // Multi-line comment starts but doesn't end
            return {
                type: "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */,
                context: { isMultiLineComment: true },
            };
        }
        // Single-line comment
        if (trimmedLine.startsWith('//')) {
            return {
                type: "SINGLE_LINE_COMMENT" /* LineType.SINGLE_LINE_COMMENT */,
                context: { isMultiLineComment: false },
            };
        }
        // Regular code
        return {
            type: "CODE" /* LineType.CODE */,
            context: { isMultiLineComment: false },
        };
    }
}
exports.JavaParser = JavaParser;
