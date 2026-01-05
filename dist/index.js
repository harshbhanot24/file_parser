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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const FileSystem = __importStar(require("fs"));
const path_1 = __importDefault(require("path"));
const parserFactory_1 = __importDefault(require("./parserFactory"));
const FileProcessor_1 = __importDefault(require("./Processor/FileProcessor"));
function main() {
    const args = process.argv.slice(2);
    if (args.length === 0) {
        console.log('No arguments provided.');
        process.exit(1);
    }
    const filePath = path_1.default.resolve(args[0]);
    if (!FileSystem.existsSync(filePath)) {
        console.error(`Error: File not found: ${filePath}`);
        process.exit(1);
    }
    const fileExtension = path_1.default.extname(filePath).toLowerCase();
    console.log(`File: ${filePath}`);
    console.log(`Extension: ${fileExtension}`);
    try {
        const parser = parserFactory_1.default.getParser(fileExtension);
        console.log(`Using parser that supports: ${parser.getSupportedExtensions().join(', ')}`);
        // Process the file
        const processor = new FileProcessor_1.default();
        const result = processor.processFile(filePath, parser);
        // Display results
        processor.displayDetailedResults(result, ["CODE" /* LineType.CODE */, "SINGLE_LINE_COMMENT" /* LineType.SINGLE_LINE_COMMENT */, "MULTI_LINE_COMMENT" /* LineType.MULTI_LINE_COMMENT */]);
        processor.displaySummary(result);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(`Error: ${error.message}`);
            console.log(`\nSupported extensions: ${parserFactory_1.default.getSupportedExtensions().join(', ')}`);
        }
        process.exit(1);
    }
}
main();
