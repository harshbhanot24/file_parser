"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
class FileProcessor {
    processFile(filePath, parser) {
        const content = fs.readFileSync(filePath, 'utf-8');
        const lines = content.split('\n');
        let context = { isMultiLineComment: false };
        const results = lines.map((line, index) => {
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
        }, {});
        return {
            lines: results,
            counts,
            totalLines: results.length,
        };
    }
    displaySummary(result) {
        console.log('\nLine Count Summary:');
        console.log('─'.repeat(30));
        Object.entries(result.counts).forEach(([type, count]) => {
            console.log(`${type.padEnd(20)}: ${count}`);
        });
        console.log('─'.repeat(30));
        console.log(`${'TOTAL'.padEnd(20)}: ${result.totalLines}`);
    }
    displayDetailedResults(result, filterType) {
        console.log('\nDetailed Line Classification:');
        result.lines.forEach(({ lineNumber, line, type }) => {
            if (!filterType || filterType.includes(type)) {
                console.log(`${lineNumber.toString().padStart(4)}: [${type}] ${line}`);
            }
        });
    }
}
exports.default = FileProcessor;
