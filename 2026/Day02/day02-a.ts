import { readFile } from "fs/promises";

async function main() {
  const data = await readFile("input.txt");
  const lines = data.toString().trim().split("\n");

  const waypointPattern = "roygbv";
  let position = 0;

  const path = lines[0].split("");

  for (const waypoint of path) {
    const index = waypointPattern.indexOf(waypoint);
    const modPos = position % waypointPattern.length;
    if (index <= modPos) {
      position += waypointPattern.length + index - modPos;
    } else {
      position += index - (position % waypointPattern.length);
    }
  }

  console.log(position);
}

main();
