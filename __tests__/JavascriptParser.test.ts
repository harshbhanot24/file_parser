import { JavascriptParser } from '../Parsers/JavascriptParser';
import { LineType } from '../Utils/constants';

describe('JavascriptParser', () => {
  let parser: JavascriptParser;

  beforeEach(() => {
    parser = new JavascriptParser();
  });

  describe('getSupportedExtensions', () => {
    it('should return JavaScript and TypeScript extensions', () => {
      const extensions = parser.getSupportedExtensions();
      expect(extensions).toEqual(['.js', '.jsx', '.ts', '.tsx']);
    });
  });

  describe('classifyLine', () => {
    it('should classify single-line comment', () => {
      const line = '// This is a comment';
      const result = parser.classifyLine(line);
      
      expect(result.type).toBe(LineType.SINGLE_LINE_COMMENT);
      expect(result.context?.isMultiLineComment).toBe(false);
    });

    it('should classify code line', () => {
      const line = 'const x = 5; // variable declaration';
      const result = parser.classifyLine(line);
      
      expect(result.type).toBe(LineType.CODE);
      expect(result.context?.isMultiLineComment).toBe(false);
    });

    it('should classify whitespace line', () => {
      const line = '   ';
      const result = parser.classifyLine(line);
      
      expect(result.type).toBe(LineType.WHITESPACE);
    });

    it('should handle multi-line comment start', () => {
      const line = '/* This is a multi-line comment';
      const result = parser.classifyLine(line);
      
      expect(result.type).toBe(LineType.MULTI_LINE_COMMENT);
      expect(result.context?.isMultiLineComment).toBe(true);
    });

    it('should handle multi-line comment continuation', () => {
      const line = ' * Still commenting';
      const context = { isMultiLineComment: true };
      const result = parser.classifyLine(line, context);
      
      expect(result.type).toBe(LineType.MULTI_LINE_COMMENT);
      expect(result.context?.isMultiLineComment).toBe(true);
    });

    it('should handle multi-line comment end', () => {
      const line = ' * End of comment */';
      const context = { isMultiLineComment: true };
      const result = parser.classifyLine(line, context);
      
      expect(result.type).toBe(LineType.MULTI_LINE_COMMENT);
      expect(result.context?.isMultiLineComment).toBe(false);
    });

    it('should handle single-line multi-line comment', () => {
      const line = '/* comment */ ';
      const result = parser.classifyLine(line);
      
      expect(result.type).toBe(LineType.MULTI_LINE_COMMENT);
      expect(result.context?.isMultiLineComment).toBe(false);
    });

    it('should not treat string literals with /* as comments', () => {
      const line = "const pattern = '/*';";
      const result = parser.classifyLine(line);
      
      expect(result.type).toBe(LineType.CODE);
    });
  });
});
