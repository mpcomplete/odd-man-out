const circles = [];
for (let i = 1; i <= 8; i++) {
    circles.push(document.getElementById('circle' + i));
}
const gameContainer = document.getElementById('game-container');
const roundEl = document.getElementById('round');
const incorrectEl = document.getElementById('incorrect');
const resultsDiv = document.getElementById('results');
const scoreListEl = document.getElementById('score-list');
const totalEl = document.getElementById('total');
const avgEl = document.getElementById('avg');
const bestEl = document.getElementById('best');
const worstEl = document.getElementById('worst');
const finalIncorrectEl = document.getElementById('final-incorrect');

let round = 0;
let times = [];
let incorrect = 0;
let startTime;
let currentLit = [];

// Calculate positions
const width = window.innerWidth - 50;
const height = window.innerHeight;
const r = width / 2;
const centerX = width / 2;
const centerY = height;
const deltaTheta = 160 / 8;
const positions = [];
for (let i = 1; i <= 8; i++) {
    let theta = 160 - (i - 1) * deltaTheta;
    let rad = theta * Math.PI / 180;
    let x = centerX + r * Math.cos(rad);
    let y = centerY - r * Math.sin(rad);
    positions.push({ x, y });
}

// Set positions
for (let i = 0; i < 8; i++) {
    circles[i].style.left = (positions[i].x - 75) + 'px';
    circles[i].style.top = (positions[i].y - 75) + 'px';
}

function generateLit() {
    let indices;
    do {
        indices = [];
        while (indices.length < 3) {
            let rand = Math.floor(Math.random() * 8);
            if (!indices.includes(rand)) indices.push(rand);
        }
        indices.sort((a, b) => a - b);
        let a = indices[0], b = indices[1], c = indices[2];
        let gap1 = b - a - 1;
        let gap2 = c - b - 1;
        if (gap1 !== gap2) break;
    } while (true);
    return indices;
}

function displayLit(indices) {
    circles.forEach(c => c.classList.remove('lit'));
    indices.forEach(i => circles[i].classList.add('lit'));
}

function getFarthest(indices) {
    let a = indices[0], b = indices[1], c = indices[2];
    let sumA = (b - a) + (c - a);
    let sumB = (b - a) + (c - b);
    let sumC = (c - a) + (c - b);
    let sums = [sumA, sumB, sumC];
    let maxSum = Math.max(...sums);
    let farthest = [];
    sums.forEach((s, idx) => {
        if (s === maxSum) farthest.push(indices[idx]);
    });
    return farthest;
}

function startRound() {
    if (round >= 25) {
        showResults();
        return;
    }
    round++;
    roundEl.textContent = round;
    currentLit = generateLit();
    displayLit(currentLit);
    startTime = performance.now();
}

function handleChoice(index) {
    let endTime = performance.now();
    let farthest = getFarthest(currentLit);
    let isCorrect = farthest.includes(index);

    // Create feedback
    let feedback = document.createElement('div');
    feedback.classList.add('feedback');
    if (isCorrect) {
        feedback.classList.add('correct');
        feedback.innerHTML = '✓';
    } else {
        feedback.classList.add('incorrect');
        feedback.innerHTML = '✗';
    }

    // Position over the clicked circle
    let circle = circles[index];
    let rect = circle.getBoundingClientRect();
    feedback.style.left = (rect.left + rect.width / 2 - 40) + 'px';
    feedback.style.top = (rect.top + rect.height / 2 - 70) + 'px';
    gameContainer.appendChild(feedback);

    // After animation, remove and proceed
    setTimeout(() => {
        gameContainer.removeChild(feedback);
        let time = (endTime - startTime) / 1000;
        if (isCorrect) {
            times.push(time);
        } else {
            times.push(5);
            incorrect++;
            incorrectEl.textContent = incorrect;
        }
        startRound();
    }, 400);
}

// Event listeners
circles.forEach((c, i) => {
    c.addEventListener('click', () => handleChoice(i));
});

document.addEventListener('keydown', (e) => {
    let num = parseInt(e.key);
    if (num >= 1 && num <= 8) handleChoice(num - 1);
});

function showResults() {
    document.getElementById('game-container').style.display = 'none';
    document.getElementById('scores').style.display = 'none';
    resultsDiv.style.display = 'block';
    scoreListEl.textContent = times.map(t => t.toFixed(2)).join(', ');
    let total = times.reduce((a, b) => a + b, 0);
    let avg = total / times.length;
    let best = Math.min(...times);
    let worst = Math.max(...times);
    totalEl.textContent = total.toFixed(2);
    avgEl.textContent = avg.toFixed(2);
    bestEl.textContent = best.toFixed(2);
    worstEl.textContent = worst.toFixed(2);
    finalIncorrectEl.textContent = incorrect;
}

// Start the game
startRound();
