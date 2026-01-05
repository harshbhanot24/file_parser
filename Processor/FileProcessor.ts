import { LanguageParser, ParserContext } from '../Utils/type';
import * as fs from 'fs';

export interface LineResult {
  lineNumber: number;
  line: string;
  type: string;
}

export interface ProcessingResult {
  lines: LineResult[];
  counts: Record<string, number>;
  totalLines: number;
}

class FileProcessor {
  public processFile(filePath: string, parser: LanguageParser): ProcessingResult {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');

    let context: ParserContext = { isMultiLineComment: false };
    const results: LineResult[] = lines.map((line, index) => {
      const result = parser.classifyLine(line, context);
      context = result.context || { isMultiLineComment: false };
      return {
        lineNumber: index + 1,
        line,
        type: result.type,
      };
    });

    // Count line types
    const counts = results.reduce((acc, { type }) => {
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      lines: results,
      counts,
      totalLines: results.length,
    };
  }

  public displaySummary(result: ProcessingResult): void {
    console.log('\nLine Count Summary:');
    console.log('─'.repeat(30));
    Object.entries(result.counts).forEach(([type, count]) => {
      console.log(`${type.padEnd(20)}: ${count}`);
    });
    console.log('─'.repeat(30));
    console.log(`${'TOTAL'.padEnd(20)}: ${result.totalLines}`);
  }

  public displayDetailedResults(result: ProcessingResult, filterType?: string[]): void {
    console.log('\nDetailed Line Classification:');
    result.lines.forEach(({ lineNumber, line, type }) => {
      if (!filterType || filterType.includes(type)) {
        console.log(`${lineNumber.toString().padStart(4)}: [${type}] ${line}`);
      }
    });
  }
}

export default FileProcessor;