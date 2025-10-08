/*
Given a 10x10 grid of 100 cells, with columns indexed 0 to 9 (left to right) and rows indexed 0 to 9 (bottom to top). 
The input of your program will be a comma-separated string of cell identifiers, identifyng the cells that are coloured black. 
Each cell identifier is a two digit number of the form <column_index><row_index>.

For example, an input of 18,00,95,40,36,26,57,48,54,65,76,87,97,47 represents the following grid:
When given this input, your program should output the size of the largest block of connected black cells, 
witch is outlined in red in the example above. So in this case your program would return 3.

Note that two black cells are considered to be connected if they share an edge, but they are not connected if the share only a corner.
The input could have some cells with invalid format or repeated cells that should not be taken into account.
For example: 00,00,111,1,1a is the same as 00
*/


// Solution

function solution(input) {
  let valids = new Set(input.split(",").filter(v => /^\d\d$/.test(v)));
  let groups = [];
  
  for (let cell of valids) {
    if (!groups.some(v => v.has(cell))) { groups.push(recursiveCrawl(cell, valids)); }
  }
  
  return groups.reduce((p, c) => c.size > p ? c.size : p, 0);
}

function recursiveCrawl(cell, cells, seen = new Set()) {
  seen.add(cell);
  let row = parseInt(cell[0]);
  let col = parseInt(cell[1]);
  
  for (let diff of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let newCell = `${row + diff[0]}${col + diff[1]}`;
    if (!seen.has(newCell) && cells.has(newCell)) { seen = recursiveCrawl(newCell, cells, seen); }
  }
  
  return seen;
}

// or

const gridSize = 10;

const createGrid = (inputList) => {
    const grid = Array.from(Array(gridSize), () => new Array(gridSize).fill(false));
    inputList.forEach((input) => {
        const row = input[0];
        const column = input[1];
        grid[row][column] = true;
    });
    return grid;
};

const transformInputIntoArray = (input) => {
    const splittedValues = [...new Set(input.split(","))]; // Set is used to remove duplicated values
    return splittedValues
        .filter((item) => item.match(/^\d{2}$/)) // only numbers with 2 digits
        .map((item) => [parseInt(item[0]), parseInt(item[1])]);
};

const squareIsFilled = (grid, line, column) => grid[line][column];

const search = (grid, line, column, visitedElements) => {
    visitedElements[line][column] = true;
    const isFilled = squareIsFilled(grid, line, column)
    if (!isFilled) {
        return 0;
    }
    
    let sum = 0;
    //search right
    if (column < (gridSize-1) && visitedElements[line][column + 1] === false) {
        sum += search(grid, line, column + 1, visitedElements);
    }
    //search down
    if (line > 0  && visitedElements[line - 1][column] === false) {
        sum += search(grid, line - 1, column, visitedElements);
    }
    //search left
    if (column > 0 && visitedElements[line][column - 1] === false) {
        sum += search(grid, line, column - 1, visitedElements);
    }
    //search up
    if (line < (gridSize-1) && visitedElements[line + 1][column] === false) {
        sum += search(grid, line + 1, column, visitedElements);
    }

    return 1 + sum;
};

const calculate = (grid, array) => {
    let maxConnectedBlocks = 0;
    for (const tuple of array) {
        const connectedBlocks = search(
            grid,
            tuple[0],
            tuple[1],
            Array.from(Array(gridSize), () => new Array(gridSize).fill(false)),
        );
        if (connectedBlocks > maxConnectedBlocks) {
            maxConnectedBlocks = connectedBlocks;
        }
    }
    return maxConnectedBlocks;
};

const solution = (input) => {
    const array = transformInputIntoArray(input);
    const grid = createGrid(array);
    return calculate(grid, array);
};