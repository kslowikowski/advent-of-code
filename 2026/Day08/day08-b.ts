import { readFile } from "fs/promises";

function generateHash(seed: string, length: number) {
    let hash = seed;

    let i = 0;
    while (hash.length < length) {
        const newPart = hash.substring(i, i * 2 + 1).split('').reverse().join('');

        hash += newPart;

        i++;
        // console.log(i, hash.length);
    }

    return hash;
}

// function count() {
//     let i = 1;
//     let l = 5;
//     while (l < 100_000_000_000_000) {
//         l += i;
//         i++;
//         console.log(i, l);
//     }

//     // 14142137 100000012392321
// }

function reverseGauschenSum(s: number) {
    return (Math.sqrt(8 * s + 1) - 1) / 2
}

function gauschenSum(n: number) {
    return (n * (n + 1)) / 2;
}

async function main() {
    const data = await readFile("input.txt");
    const lines = data.toString().trim().split("\n");

    const seed = lines[0].split(': ')[1];
    const pwStart = parseInt(lines[1].split(': ')[1]);//+ 100_000_000_000_000;
    // 210_791_783
    const pwLen = parseInt(lines[2].split(': ')[1]);

    const hashLen = Math.ceil(reverseGauschenSum(pwStart + pwLen - seed.length));
    console.log('Hash Len:', hashLen);
    const minHash = generateHash(seed, hashLen + pwLen + seed.length);
    console.log('Hash:', minHash);

    let hash = '';
    const minHashIndex = Math.ceil(reverseGauschenSum(pwStart - seed.length)) - 1;
    const maxHashIndex = hashLen - 1;
    for (let i = minHashIndex; i <= maxHashIndex; i++) {
        hash += minHash.substring(i, i * 2 + 1).split('').reverse().join('');
        console.log(i, minHash.substring(i, i * 2 + 1), minHash.substring(i, i * 2 + 1).split('').reverse().join(''))
        // console.log('Index:', i, hashIndex);
        // console.log(minHash[hashIndex + i]);
    }

    console.log(hash);

    // console.log(pwStart + pwLen);

    const pwStartIndex = pwStart - (gauschenSum(minHashIndex) + seed.length) - 1;
    console.log(pwStartIndex)
    console.log(hash.substring(pwStartIndex, pwStartIndex + pwLen))

    // start at pos: 50 (0-index)
    // acbedeaccdceacbedeacc
    //          dceacbed


    // kjfvqbtpkfjqvftbqvkptbqjfkptbvqjfkpttfvqjfkpqbtfvqjfkkvqbtfvqjftpkvqbtfvqjqbtpkvqbtfvq
}

main();

// 0 1 2 3  4  5  6  7  8  9  10
// 5 6 8 11 15 20 26 33 41 50 60