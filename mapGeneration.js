
// Randomly Scattered Cells
function generateRandomObstacles(probability = 0.3) {
    for(let r=0;r<rows;r++) {
        for(let c=0;c<cols;c++) {
            let key = `${r},${c}`;
            let cell = cellData.get(key);
            if(Math.random()<probability &&
                key!='0,0' &&
                key!=`${rows-1},${cols-1}`) {
                cell.coloured = true;
                colourCell(r, c, borderColour);
                cellData.set(key,cell);
            }
        }
    }
}
//generateRandomObstacles(0.25);

// Island Style Map
function generateIslandObstacles(islandCount = 25, maxSize = 1) {
    for (let i = 0; i < islandCount; i++) {
        const r = Math.floor(Math.random() * rows);
        const c = Math.floor(Math.random() * cols);
        const size = Math.floor(Math.random() * maxSize) + 2;

        for (let dr = -size; dr <= size; dr++) {
            for (let dc = -size; dc <= size; dc++) {
                const nr = r + dr;
                const nc = c + dc;
                const key = `${nr},${nc}`;

                if (
                    nr >= 0 && nr < rows &&
                    nc >= 0 && nc < cols &&
                    Math.random() < 0.7 &&
                    key !== '0,0' &&
                    key!=`${rows-1},${cols-1}`
                ) {
                    let cell = cellData.get(key);
                    cell.coloured = true;
                    colourCell(nr, nc, borderColour);
                    cellData.set(key, cell);
                }
            }
        }
    }
}
//generateIslandObstacles();

// Maze Map
function generateMazeObstacles() {
    // Step 1: Fill all cells as obstacles except the last row and column
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const key = `${r},${c}`;
            let cell = cellData.get(key);
            cell.coloured = true;
            colourCell(r, c, borderColour);
            cellData.set(key, cell);
        }
    }

    // Step 2: Maze carving (DFS-based randomized)
    function carve(r, c) {
        const directions = [
            [0, -2], [0, 2], [-2, 0], [2, 0]
        ].sort(() => Math.random() - 0.5); // Randomize directions

        for (let [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;
            const key = `${nr},${nc}`;

            if (
                nr > 0 && nr < rows &&
                nc > 0 && nc < cols &&
                cellData.get(key).coloured === true
            ) {
                const betweenKey = `${r + dr / 2},${c + dc / 2}`;
                let midCell = cellData.get(betweenKey);
                midCell.coloured = false;
                colourCell(r + dr / 2, c + dc / 2, cellColour);
                cellData.set(betweenKey, midCell);

                let targetCell = cellData.get(key);
                targetCell.coloured = false;
                colourCell(nr, nc, cellColour);
                cellData.set(key, targetCell);

                carve(nr, nc); // Recurse
            }
        }
    }

    // Step 3: Start maze carving from (1,1)
    const startCarveKey = `1,1`;
    let startCarveCell = cellData.get(startCarveKey);
    startCarveCell.coloured = false;
    colourCell(1, 1, cellColour);
    cellData.set(startCarveKey, startCarveCell);

    carve(1, 1);

    // Step 4: Ensure start cell (0,0) is open
    const startKey = "0,0";
    let startCell = cellData.get(startKey);
    startCell.coloured = false;
    colourCell(0, 0, cellColour);
    cellData.set(startKey, startCell);
    carveBorderClearance(0, 0); // Ensure area around start is open

    // Step 5: Ensure end cell (rows-1, cols-1) is open and connected
    const endKey = `${rows - 1},${cols - 1}`;
    let endCell = cellData.get(endKey);
    endCell.coloured = false;
    colourCell(rows - 1, cols - 1, cellColour);
    cellData.set(endKey, endCell);

    // Open the cell just before the end (e.g., rows-2, cols-2)
    const secondLastKey = `${rows - 2},${cols - 2}`;
    let secondLastCell = cellData.get(secondLastKey);
    secondLastCell.coloured = false;
    colourCell(rows - 2, cols - 2, cellColour);
    cellData.set(secondLastKey, secondLastCell);

    // Ensure connection between (rows-2, cols-2) and (rows-1, cols-1)
    const bridgeKey = `${rows - 2},${cols - 1}`;
    if (cellData.has(bridgeKey)) {
        let bridgeCell = cellData.get(bridgeKey);
        bridgeCell.coloured = false;
        colourCell(rows - 2, cols - 1, cellColour);
        cellData.set(bridgeKey, bridgeCell);
    }

    carveBorderClearance(rows - 1, cols - 1); // Ensure area around end is open
}

// Helper: Clear cells around the given row,col
function carveBorderClearance(r, c) {
    const directions = [
        [0, -1], [0, 1], [-1, 0], [1, 0]
    ];
    for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            const key = `${nr},${nc}`;
            let cell = cellData.get(key);
            if (cell.coloured) {
                cell.coloured = false;
                colourCell(nr, nc, cellColour);
                cellData.set(key, cell);
            }
        }
    }
}



generateMazeObstacles();