const container = document.getElementById("container");
const playBut = document.getElementById("playButton");
const resetBut = document.getElementById("resetButton");
const cleartBut = document.getElementById("clearButton");
const randBut = document.getElementById("randomButton");
const stopBut = document.getElementById("stopButton");
const algoSelect = document.getElementById("algoDropDown");
const pageTitle = document.getElementById("pageTitle");
const startLab = document.getElementById("startLab");
const endLab = document.getElementById("endLab");

algoSelect.addEventListener('change', () => { ddSelected() });

const obstaclesData = new Map();

const contanerWidth = 500;
const containerHeight = 500;

// Change resolution
const cellSize = 11;

let nos = Math.floor(containerHeight / cellSize);
if (nos % 2 == 0)
    nos -= 1;
const rows = nos;
const cols = nos;

//const rows = Math.floor(containerHeight / cellSize);
//const cols = Math.floor(contanerWidth / cellSize);

// Colours
const borderColour = "rgb(0, 50, 100)";
const cellColour = "rgb(240, 240, 240)";

// Biasing Heuristic
//const e = 0.1;

// Change animation speed
let visitDelay = 20;
const pathDelay = 20;

container.innerHTML = '';
container.style.width = `${contanerWidth}px`
container.style.height = `${containerHeight}px`;
container.style.padding = '10px';
container.style.gridTemplateRows = `repeat(${rows}, ${cellSize}px)`;
container.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`;
//container.style.gap = '1px';

const cellData = new Map();
// cellInfo retrieval: cell = cellData.get('row,col');

function createCells() {
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.style.width = `${cellSize}px`;
            cell.style.height = `${cellSize}px`;

            const cellInfo = { row, col, coloured: false };
            cell.dataset.row = row;
            cell.dataset.col = col;
            cellData.set(`${row},${col}`, cellInfo);

            cell.addEventListener('mousedown', () => {
                drawing = true;
                cell.classList.add('coloured');
                obstaclesData.set(`${row},${col}`, cellInfo);
                cellInfo.coloured = true;
            });
            cell.addEventListener('mouseover', () => {
                if (drawing) {
                    cell.classList.add('coloured');
                    obstaclesData.set(`${row},${col}`, cellInfo);
                    cellInfo.coloured = true;
                }
            });
            container.appendChild(cell);
        }
    }
    document.body.addEventListener('mouseup', () => drawing = false);
}
createCells();

//let running = true;

const start = cellData.get("0,0");
const end = cellData.get(`${rows - 1},${cols - 1}`);
//const end = cellData.get("23,23");

startLab.textContent = `${start.row},${start.col}`;
endLab.textContent = `${end.row},${end.col}`;
let running = false;
playBut.addEventListener('click', () => {
    if (!running) {
        running = true;
        console.log("Clicked");
        let op = algoSelect.value;
        switch (op) {
            case "bfs":
                console.log("Called");
                bfs(start, end);
                break;
            case "dfs":
                dfs(start, end);
                break;
            case "aStar":
                aStar(start, end);
                break;
            case "aStarW":
                aStar(start, end, 0.1);
                break;
            case "dijkstra":
                dijkstra(start, end);
                break;
            case "gB":
                gBest(start, end);
                break;
        }
        playBut.textContent = "Stop";
    }
    else {
        running = false;
        playBut.textContent = "Play";
    }
});

resetBut.addEventListener('click', () => {
    running = false;
    playBut.textContent = "Play";
    drawObstacles();
    count = 0;
    countLabel.textContent = count;
    countLabel2.textContent = 0;
})

cleartBut.addEventListener('click', () => {
    running = false;
    playBut.textContent = "Play";
    container.innerHTML = '';
    cellData.clear();
    obstaclesData.clear();
    createCells();
    count = 0;
    countLabel.textContent = count;
    countLabel2.textContent = 0;
})

randBut.addEventListener('click', () => {
    running = false;
    playBut.textContent = "Play";
    container.innerHTML = '';
    cellData.clear();
    obstaclesData.clear();
    createCells();
    count = 0;
    countLabel.textContent = count;
    countLabel2.textContent = 0;
    let r1 = Number(densitySlider.value);
    let r2 = 0.3;
    switch (r1) {
        case 25:
            r2 = 0.15;
            break;
        case 50:
            r2 = 0.2;
            break;
        case 75:
            r2 = 0.25;
            break;
        case 100:
            r2 = 0.3;
            break;
    }
    generateRandomObstacles(r2);
})