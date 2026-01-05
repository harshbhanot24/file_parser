import { LineType } from "./constants";

export interface LanguageParser{
  getSupportedExtensions(): string[]; 
   classifyLine(line: string, context?: ParserContext): ClassificationResult;
}

export interface ParserContext {
  isMultiLineCommentStart?: boolean;
  isMultiLineCommentEnd?: boolean;
  isMultiLineComment: boolean;
}

export interface ClassificationResult {
  type: LineType;
  context?: ParserContext;
} 
