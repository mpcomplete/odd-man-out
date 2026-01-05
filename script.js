const circles = [
    document.getElementById('circle1'),
    document.getElementById('circle2'),
    document.getElementById('circle3')
];
const fastestEl = document.getElementById('fastest');
const slowestEl = document.getElementById('slowest');
const averageEl = document.getElementById('average');
const attemptsEl = document.getElementById('attempts');

let times = [];
let startTime;
let currentPositions;
const radius = 50;

function generatePositions() {
    const width = window.innerWidth;
    let x1, x2, x3;
    let valid = false;
    while (!valid) {
        x1 = Math.random() * (width - 4 * radius) + radius;
        x2 = Math.random() * (width - 4 * radius) + radius;
        x3 = Math.random() * (width - 4 * radius) + radius;
        let arr = [x1, x2, x3].sort((a, b) => a - b);
        x1 = arr[0];
        x2 = arr[1];
        x3 = arr[2];
        if (x1 < radius || x3 > width - radius) continue;
        let d1 = x2 - x1;
        let d2 = x3 - x2;
        if (d1 < 2 * radius || d2 < 2 * radius) continue;
        let diff = Math.abs(d1 - d2) / Math.max(d1, d2);
        if (diff >= 0.1) valid = true;
    }
    return [x1, x2, x3];
}

function displayCircles(positions) {
    circles[0].style.left = (positions[0] - radius) + 'px';
    circles[1].style.left = (positions[1] - radius) + 'px';
    circles[2].style.left = (positions[2] - radius) + 'px';
}

function getFarthest(positions) {
    let [x1, x2, x3] = positions;
    let sum1 = (x2 - x1) + (x3 - x1);
    let sum2 = (x2 - x1) + (x3 - x2);
    let sum3 = (x3 - x1) + (x3 - x2);
    let sums = [sum1, sum2, sum3];
    let maxSum = Math.max(...sums);
    return sums.indexOf(maxSum) + 1; // 1, 2, or 3
}

function updateScores() {
    if (times.length === 0) return;
    let min = Math.min(...times);
    let max = Math.max(...times);
    let avg = times.reduce((a, b) => a + b, 0) / times.length;
    fastestEl.textContent = min.toFixed(2);
    slowestEl.textContent = max.toFixed(2);
    averageEl.textContent = avg.toFixed(2);
    attemptsEl.textContent = times.length;
}

function startGame() {
    currentPositions = generatePositions();
    displayCircles(currentPositions);
    startTime = performance.now();
}

function handleChoice(choice) {
    let endTime = performance.now();
    let time = (endTime - startTime) / 1000;
    times.push(time);
    updateScores();
    // Since it's continuous, just start new game
    startGame();
}

// Event listeners
document.addEventListener('keydown', (e) => {
    if (e.key === '1') handleChoice(1);
    if (e.key === '3') handleChoice(3);
});

document.addEventListener('touchstart', (e) => {
    let x = e.touches[0].clientX;
    if (x < window.innerWidth / 2) handleChoice(1);
    else handleChoice(3);
});

// Start the game
startGame();