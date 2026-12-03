import { readFile } from "fs/promises";

class Machine {
  public size: number;
  public targetJoltage: number[];
  public buttons: number[][];

  constructor(machineString: string) {
    const firstSpaceIndex = machineString.indexOf(" ");
    const lastSpaceIndex = machineString.lastIndexOf(" ");

    this.targetJoltage = machineString
      .substring(lastSpaceIndex + 2)
      .split(",")
      .map((n) => parseInt(n));

    this.size = this.targetJoltage.length;

    const buttonsStrings = machineString
      .substring(firstSpaceIndex + 1, lastSpaceIndex)
      .split(" ")
      .map((b) => b.substring(1, b.length - 1));

    this.buttons = buttonsStrings
      .map((b) => b.split(",").map((n) => parseInt(n)))
      .map((btn) => {
        const arr = new Array(this.size).fill(0);
        for (const idx of btn) {
          arr[idx] = 1;
        }
        return arr;
      });
  }

  private pressNextBtn(btnPressCounter: number[], maxBtnPresses: number) {
    for (let i = 0; i < btnPressCounter.length; i++) {
      if (btnPressCounter[i] < maxBtnPresses - 1) {
        btnPressCounter[i]++;
        return false;
      } else {
        btnPressCounter[i] = 0;
      }
    }

    return true;
  }

  private verifyBtns(btnPressCounter: number[]) {
    const joltageState = new Array(this.targetJoltage.length).fill(0);
    for (let i = 0; i < btnPressCounter.length; i++) {
      const btnPresses = btnPressCounter[i];
      const btn = this.buttons[i];

      for (let j = 0; j < joltageState.length; j++) {
        joltageState[j] += btn[j] * btnPresses;
      }
    }

    // console.log(joltageState);
    for (let j = 0; j < joltageState.length; j++) {
      if (joltageState[j] !== this.targetJoltage[j]) {
        return false;
      }
    }
    return true;
  }

  public solveByBruteForce() {
    let shortestPath = Infinity;

    const maxBtnPresses = 21;
    const btnPressCounter = new Array(this.buttons.length).fill(0);

    for (let i = 0; i < Math.pow(maxBtnPresses, this.buttons.length); i++) {
      const done = this.pressNextBtn(btnPressCounter, maxBtnPresses);
      if (!done) {
        const isValid = this.verifyBtns(btnPressCounter);
        if (isValid) {
          const pressCount = btnPressCounter.reduce((sum, n) => (sum += n), 0);
          shortestPath = pressCount < shortestPath ? pressCount : shortestPath;
          console.log(btnPressCounter, pressCount);
        }
      }
    }

    return shortestPath;
  }

  public toString() {
    return {
      size: this.size,
      targetJoltage: this.targetJoltage,
      buttons: this.buttons,
    };
  }
}

async function main() {
  const data = await readFile("input.txt");
  const lines = data.toString().split("\n");

  const machines: Machine[] = [];
  for (const line of lines) {
    const machine = new Machine(line);
    machines.push(machine);
  }

  let sum = 0;
  for (let i = 0; i < machines.length; i++) {
    const machine = machines[i];
    // console.log(machine);
    let btnPresses = machine.solveByBruteForce();
    console.log(i, btnPresses);
    sum += btnPresses;
    break;
  }

  console.log("Total:", sum);

  // (0,5) (0,2) (0,2,3,4,5) (0,2,4,5) (1,2,3,4,5) (0,1,4,5) (1,4,5)
  //
  //    0   1   2   3   4   5
  //   ------------------------
  // a  1   0   0   0   0   1
  // b  1   0   1   0   0   0
  // c  1   0   1   1   1   1
  // d  1   0   1   0   1   1
  // e  0   1   1   1   1   1
  // f  1   1   0   0   1   1
  // g  0   1   0   0   1   1
  //   ------------------------
  //    61  15  50  14  45  50

  // 61 = a + b + c + d + f
  // --15 = e + f + g
  // --50 = b + c + d + e
  // --14 = c + e
  // --45 = c + d + e + f + g
  // 50 = a + c + d + e + f + g

  // e = 15 - f - g
  // c = 14 - e
  //   => c = 14 - (15 - f - g)
  //   => c = f + g - 1
  // d = 45 - c - e - f - g
  // b = 50 - c - d - e
  //   => 50 - (f + g - 1) - d - (15 - f - g)
  //   => 50 - f - g + 1 - d - 15 + f + g
  //   => 36 - d
}

main();
