const fs = require('fs');
const input = fs.readFileSync('../inputs/day-3.txt').toString();

const grid = input.trim().split('\n').map((line) => line.split(''));

let squaresCount = 0;

const gridWidth = grid.length;
const gridHeight = grid[0].length;
const maxSteps = (gridWidth < gridHeight ? gridWidth : gridHeight) - 1;

for (let steps = 1; steps <= maxSteps; steps++) {
    for (let x = 0; x < gridWidth - steps; x++) {
        for (let y = 0; y < gridHeight - steps; y++) {
            if (
                grid[x][y] === '#' &&
                grid[x + steps][y] === '#' &&
                grid[x + steps][y + steps] === '#' &&
                grid[x][y + steps] === '#'
            ) squaresCount++;
        }
    }
}

console.log(squaresCount);