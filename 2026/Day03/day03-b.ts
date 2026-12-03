import { readFile } from "fs/promises";

async function main() {
    const data = await readFile("input.txt");
    const lines = data.toString().trim().split("\n");

    const corners = [];

    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y].length; x++) {
            if (lines[y][x] === '#') {
                corners.push({ x, y });
            }
        }
    }

    // console.log(corners);
    let sum = 0;
    for (const topLeftCorner of corners) {
        const topRightCorners = corners.filter((corner) => corner.y === topLeftCorner.y && corner.x > topLeftCorner.x);
        const bottomLeftCorners = corners.filter((corner) => corner.y > topLeftCorner.y && corner.x === topLeftCorner.x);
        if (!topRightCorners.length || !bottomLeftCorners.length) {
            continue;
        }

        for (const topRightCorner of topRightCorners) {
            for (const bottomLeftCorner of bottomLeftCorners) {
                if (topRightCorner.x - topLeftCorner.x === bottomLeftCorner.y - topLeftCorner.y) {
                    const bottomRightCorner = corners.find((corner) => corner.x === topRightCorner.x && corner.y === bottomLeftCorner.y);
                    if (bottomRightCorner) {
                        sum++;
                    }
                }
            }
        }
    }

    console.log(sum)
}

main();
