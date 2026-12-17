import { readFile } from "fs/promises";

function generateHash(seed: string, length: number) {
    let hash = seed;

    let i = 0;
    while (hash.length < length) {
        const newPart = hash.substring(i, i * 2 + 1).split('').reverse().join('');

        hash += newPart;

        i++;
    }

    return hash;
}

async function main() {
    const data = await readFile("input.txt");
    const lines = data.toString().trim().split("\n");

    const seed = lines[0].split(': ')[1];
    const pwStart = parseInt(lines[1].split(': ')[1]);
    const pwLen = parseInt(lines[2].split(': ')[1]);

    // console.log(seed, pwStart, pwLen);
    const hash = generateHash(seed, pwStart + pwLen);
    console.log(hash.substring(pwStart - 1, pwStart + pwLen - 1));
}

main();
