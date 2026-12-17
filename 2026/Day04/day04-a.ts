import { readFile } from "fs/promises";

function checkPattern(line: string, pattern: string) {
    for (let i = 0; i < line.length; i++) {
        const lineChar = line[i];
        const patternChar = pattern[i % pattern.length];

        if (lineChar !== '?' && lineChar !== patternChar) {
            if (patternChar === '?') {
                // console.log(line, pattern, i)
                const replacePos = i % pattern.length;
                const alternativePattern = pattern.substring(0, replacePos) + lineChar + pattern.substring(replacePos + 1);
                return checkPattern(line, alternativePattern);
            } else {
                return false;
            }
        }
    }

    return true;
}

function scanCode(line: string) {
    console.log('===================>', line);

    // Trim
    let trimmedLine = line;
    while (trimmedLine.startsWith('?')) {
        trimmedLine = trimmedLine.substring(1);
    }
    while (trimmedLine.endsWith('?')) {
        trimmedLine = trimmedLine.substring(0, trimmedLine.length - 1);
    }
    console.log('Trimmed:', trimmedLine)

    if (trimmedLine.length <= 1) {
        return 1;
    }

    // Pattern
    let pattern = trimmedLine[0];
    for (let i = 1; i < trimmedLine.length; i++) {
        if (checkPattern(trimmedLine, pattern)) {
            continue;
        }

        pattern += trimmedLine[i];

    }
    console.log('Pattern', pattern)

    return pattern.length;

}

async function main() {
    const data = await readFile("input.txt");
    const lines = data.toString().trim().split("\n");

    // Colors: r o y g b v

    let sum = 0;
    for (const line of lines) {
        sum += scanCode(line);
    }

    console.log(sum);
}

main();
