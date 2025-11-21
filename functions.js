const speedSlider = document.getElementById("speedSlider");
const densitySlider = document.getElementById("densitySlider");

speedSlider.addEventListener('input', () => {
    let val = Number(speedSlider.value);
    switch (val) {
        case 0:
            visitDelay = 100;
            break;
        case 25:
            visitDelay = 50;
            break;
        case 50:
            visitDelay = 20;
            break;
        case 75:
            visitDelay = 10;
            break;
        case 100:
            visitDelay = 5;
            break;
    }
});

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
const countLabel = document.getElementById("countLabel2");
const countLabel2 = document.getElementById("countLabel3");
countLabel.style.color = "red";
countLabel2.style.color = "red";
let count = 0;

// Graphics

function ddSelected() {
    let op = algoSelect.value;
    switch (op) {
        case "bfs":
            pageTitle.textContent = "Shortest Path - Breadth First Search";
            break;
        case "dfs":
            pageTitle.textContent = "Depth First Search";
            break;
        case "aStar":
            pageTitle.textContent = "Shortest Path - A*";
            break;
        case "aStarW":
            pageTitle.textContent = "Shortest Path - Weighted A*";
            break;
        case "dijkstra":
            pageTitle.textContent = "Shortest Path - Dijkstra";
            break;
        case "gB":
            pageTitle.textContent = "Greedy Best First Search";
            break;
    }
}

function colourCell(row, col, colour = "lime") {
    const selector = `[data-row='${row}'][data-col='${col}']`;
    const cell = document.querySelector(selector);
    if (cell) {
        cell.style.backgroundColor = colour;
    }
}

function drawObstacles() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cell = cellData.get(`${r},${c}`);
            if (cell.coloured) colourCell(r, c, borderColour);
            else colourCell(r, c, cellColour);
        }
    }
    /*
     for (const [key, cell] of obstaclesData) {
         let r = cell.row;
         let c = cell.col;
         if (cell.coloured) colourCell(r, c, "blue");
             else colourCell(r, c, "rgb(240, 240, 240)");
     }
     */
}

function clearObstacles() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cell = cellData.get(`${r},${c}`);
            if (cell.coloured) {
                colourCell(r, c, "rgb(240, 240, 240)");
                cell.coloured = false;
                cellData.set(`${r},${c}`, cell);
            }
        }
    }
}

async function drawPath(path) {
    countLabel2.textContent = path.length;
    for (let i = 0; i < path.length; i++) {
        const cell = path[i];
        //let colour = "lime";
        let d = Math.floor((255*i)/(path.length));
        let fac = Math.random()*255;
        let colour = `rgb(${0}, ${400-d}, ${0})`
        if (i == 0) colour = "red";
        else if (i == path.length - 1) colour = "red";
        await sleep(pathDelay);
        colourCell(cell.row, cell.col, colour);
    }
}

async function colourAnimation(start, curr) {
    if(curr.row === start.row && curr.col === start.col) return;
    let d = dist(start, curr);
    let fac = Math.floor((255*d)/(rows+cols));
    //let fac = Math.floor(Math.random() * 255);
    let c1 = Math.floor(Math.random() * 255);
    let c2 = Math.floor(Math.random() * 255);
    let c3 = Math.floor(Math.random() * 255);
    let colour = `rgb(${255}, ${255-fac}, ${0})`;
    colourCell(curr.row, curr.col, colour);
}

// Helper functions
function dist(start, end) {
    let d = Math.abs(start.row - end.row) + Math.abs(start.col - end.col);
    return d;
}

//Algorithms
async function bfs(start, end) {
    if(!running) return;
    const queue = [start];
    const visited = new Set([`${start.row},${start.col}`]);
    const parent = new Map();

    colourCell(start.row, start.col, "red");
    colourCell(end.row, end.col, "red");

    while (queue.length > 0) {
        if(!running) return;
        const curr = queue.shift();
        const key = `${curr.row},${curr.col}`;

        // Animation
        let rw = curr.row;
        let cl = curr.col;

        // Colour Experimentation

        if (rw == start.row && cl == start.col) colour = "red";
        else if (rw == end.row && cl == end.col) colour = "red";
        await sleep(visitDelay);
        colourAnimation(start, curr);
        countLabel.textContent = ++count;

        if (curr.row === end.row && curr.col === end.col) {
            const path = [];
            let node = curr;
            while (node) {
                path.unshift(node);
                const parentKey = parent.get(`${node.row},${node.col}`);
                node = parentKey ? cellData.get(parentKey) : null;
            }
            drawObstacles();
            colourCell(start.row, start.col, "red");
            colourCell(end.row, end.col, "red");
            await drawPath(path);
            return;
        }

        if (curr.coloured) continue;

        const { row: r, col: c } = curr;

        const directions = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
        ];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                const neighborKey = `${nr},${nc}`;
                if (!visited.has(neighborKey)) {
                    const neighbor = cellData.get(neighborKey);
                    if (neighbor && !neighbor.coloured) {
                        queue.push(neighbor);
                        visited.add(neighborKey);
                        parent.set(neighborKey, key);
                    }
                }
            }
        }
    }

    console.log("No path found");
}

async function dfs(start, end) {
    if(!running) return;
    const stack = [start];
    const visited = new Set([`${start.row},${start.col}`]);
    const parent = new Map();

    colourCell(start.row, start.col, "red");
    colourCell(end.row, end.col, "red");

    while (stack.length > 0) {
        if(!running) return;
        const curr = stack.pop();
        const key = `${curr.row},${curr.col}`;

        // Animation
        let rw = curr.row;
        let cl = curr.col;
        if (rw == start.row && cl == start.col) colour = "red";
        else if (rw == end.row && cl == end.col) colour = "red";
        await sleep(visitDelay);
        colourAnimation(start, curr);
        countLabel.textContent = ++count;

        if (curr.row === end.row && curr.col === end.col) {
            const path = [];
            let node = curr;
            while (node) {
                path.unshift(node);
                const parentKey = parent.get(`${node.row},${node.col}`);
                node = parentKey ? cellData.get(parentKey) : null;
            }
            drawObstacles();
            colourCell(start.row, start.col, "red");
            colourCell(end.row, end.col, "red");
            await drawPath(path);
            return;
        }

        if (curr.coloured) continue;

        const { row: r, col: c } = curr;

        const directions = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
        ];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                const neighborKey = `${nr},${nc}`;
                if (!visited.has(neighborKey)) {
                    const neighbor = cellData.get(neighborKey);
                    if (neighbor && !neighbor.coloured) {
                        stack.push(neighbor);
                        visited.add(neighborKey);
                        parent.set(neighborKey, key);
                    }
                }
            }
        }
    }

    console.log("No path found");
}

async function aStar(start, end, e = 0) {
    if(!running) return;
    const queue = new MinHeap();
    queue.enqueue(start, 0);
    const visited = new Set([`${start.row},${start.col}`]);
    const parent = new Map();
    const gCosts = new Map();
    gCosts.set(`${start.row},${start.col}`, 0);

    colourCell(start.row, start.col, "red");
    colourCell(end.row, end.col, "red");

    while (!queue.isEmpty()) {
        if(!running) return;
        let currNode = queue.dequeue();
        const curr = currNode.item;
        const key = `${curr.row},${curr.col}`;
        visited.add(key);

        // Animation
        let rw = curr.row;
        let cl = curr.col;
        let colour = "yellow";
        if (rw == start.row && cl == start.col) colour = "red";
        else if (rw == end.row && cl == end.col) colour = "red";
        await sleep(visitDelay);
        colourAnimation(start, curr);
        countLabel.textContent = ++count;

        if (curr.row === end.row && curr.col === end.col) {
            const path = [];
            let node = curr;
            while (node) {
                path.unshift(node);
                const parentKey = parent.get(`${node.row},${node.col}`);
                node = parentKey ? cellData.get(parentKey) : null;
            }
            drawObstacles();
            colourCell(start.row, start.col, "red");
            colourCell(end.row, end.col, "red");
            await drawPath(path);
            return;
        }

        if (curr.coloured) continue;

        const { row: r, col: c } = curr;

        const directions = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
        ];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                const neighborKey = `${nr},${nc}`;
                const neighbor = cellData.get(neighborKey);
                if (!neighbor || neighbor.coloured) continue;

                const tentativeG = gCosts.get(key) + 1;

                if (!gCosts.has(neighborKey) || tentativeG < gCosts.get(neighborKey)) {
                    gCosts.set(neighborKey, tentativeG);
                    parent.set(neighborKey, key);
                    let h = dist({ row: nr, col: nc }, end);
                    const f = tentativeG + h + (h * e);
                    if (!visited.has(neighborKey)) {
                        queue.enqueue(neighbor, f);
                        //visited.add(neighborKey);
                    }
                }
            }
        }
    }

    console.log("No path found");
}

async function dijkstra(start, end) {
    if(!running) return;
    const queue = new MinHeap();
    queue.enqueue(start, 0);
    const visited = new Set([`${start.row},${start.col}`]);
    const parent = new Map();
    const gCosts = new Map();
    gCosts.set(`${start.row},${start.col}`, 0);

    colourCell(start.row, start.col, "red");
    colourCell(end.row, end.col, "red");

    while (!queue.isEmpty()) {
        if(!running) return;
        let currNode = queue.dequeue();
        const curr = currNode.item;
        const key = `${curr.row},${curr.col}`;
        visited.add(key);

        // Animation
        let rw = curr.row;
        let cl = curr.col;
        let colour = "yellow";
        if (rw == start.row && cl == start.col) colour = "red";
        else if (rw == end.row && cl == end.col) colour = "red";
        await sleep(visitDelay);
        colourAnimation(start, curr);
        countLabel.textContent = ++count;

        if (curr.row === end.row && curr.col === end.col) {
            const path = [];
            let node = curr;
            while (node) {
                path.unshift(node);
                const parentKey = parent.get(`${node.row},${node.col}`);
                node = parentKey ? cellData.get(parentKey) : null;
            }
            drawObstacles();
            colourCell(start.row, start.col, "red");
            colourCell(end.row, end.col, "red");
            await drawPath(path);
            return;
        }

        if (curr.coloured) continue;

        const { row: r, col: c } = curr;

        const directions = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
        ];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                const neighborKey = `${nr},${nc}`;
                const neighbor = cellData.get(neighborKey);
                if (!neighbor || neighbor.coloured) continue;

                const tentativeG = gCosts.get(key) + 1;

                if (!gCosts.has(neighborKey) || tentativeG < gCosts.get(neighborKey)) {
                    gCosts.set(neighborKey, tentativeG);
                    parent.set(neighborKey, key);
                    const f = tentativeG;
                    if (!visited.has(neighborKey)) {
                        queue.enqueue(neighbor, f);
                        //visited.add(neighborKey);
                    }
                }
            }
        }
    }

    console.log("No path found");
}

async function gBest(start, end) {
    if(!running) return;
    const queue = new MinHeap();
    queue.enqueue(start, 0);
    const visited = new Set([`${start.row},${start.col}`]);
    const parent = new Map();
    const gCosts = new Map();
    gCosts.set(`${start.row},${start.col}`, 0);

    colourCell(start.row, start.col, "red");
    colourCell(end.row, end.col, "red");

    while (!queue.isEmpty()) {
        if(!running) return;
        let currNode = queue.dequeue();
        const curr = currNode.item;
        const key = `${curr.row},${curr.col}`;
        visited.add(key);

        // Animation
        let rw = curr.row;
        let cl = curr.col;
        let colour = "yellow";
        if (rw == start.row && cl == start.col) colour = "red";
        else if (rw == end.row && cl == end.col) colour = "red";
        await sleep(visitDelay);
        colourAnimation(start, curr);
        countLabel.textContent = ++count;

        if (curr.row === end.row && curr.col === end.col) {
            const path = [];
            let node = curr;
            while (node) {
                path.unshift(node);
                const parentKey = parent.get(`${node.row},${node.col}`);
                node = parentKey ? cellData.get(parentKey) : null;
            }
            drawObstacles();
            colourCell(start.row, start.col, "red");
            colourCell(end.row, end.col, "red");
            await drawPath(path);
            return;
        }

        if (curr.coloured) continue;

        const { row: r, col: c } = curr;

        const directions = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
        ];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                const neighborKey = `${nr},${nc}`;
                const neighbor = cellData.get(neighborKey);
                if (!neighbor || neighbor.coloured) continue;

                const tentativeG = gCosts.get(key) + 1;

                if (!gCosts.has(neighborKey) || tentativeG < gCosts.get(neighborKey)) {
                    gCosts.set(neighborKey, tentativeG);
                    parent.set(neighborKey, key);
                    let h = dist({ row: nr, col: nc }, end);
                    const f = h;
                    if (!visited.has(neighborKey)) {
                        queue.enqueue(neighbor, f);
                        //visited.add(neighborKey);
                    }
                }
            }
        }
    }

    console.log("No path found");
}

// test
const path = [
    { row: 20, col: 21, coloured: false },
    { row: 17, col: 9, coloured: false },
    { row: 5, col: 1, coloured: false },
    { row: 13, col: 6, coloured: false },
    { row: 16, col: 19, coloured: false },
];
//drawPath(path);

// 530, 453, 161
