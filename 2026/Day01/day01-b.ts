import { readFile } from "fs/promises";

const bucket: { [key: number]: number } = {}

async function main() {
    const data = await readFile("input.txt");
    const lines = data.toString().trim().split("\n");

    for (const line of lines) {
        const n = parseInt(line);
        if (bucket[n]) {
            bucket[n]++;
        } else {
            bucket[n] = 1;
        }
    }

    const sortedBuckets = Object.entries(bucket).sort((a, b) => a[1] - b[1]);

    // console.log(sortedBuckets);

    console.log(parseInt(sortedBuckets[0][0]) * parseInt(sortedBuckets[1][0]) * parseInt(sortedBuckets[2][0]));
}

main();
