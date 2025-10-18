// Stopwatch variables
let time = 0;
let isRunning = false;
let laps = [];
let intervalId = null;

// DOM Elements
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapList = document.getElementById('lapList');
const lapTimesCard = document.getElementById('lapTimesCard');

// Format time helper
function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return {
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
        milliseconds: String(ms).padStart(2, '0')
    };
}

// Update display
function updateDisplay() {
    const timeFormatted = formatTime(time);
    minutesDisplay.textContent = timeFormatted.minutes;
    secondsDisplay.textContent = timeFormatted.seconds;
    millisecondsDisplay.textContent = timeFormatted.milliseconds;
}

// Start stopwatch
function start() {
    if (!isRunning) {
        isRunning = true;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'flex';
        lapBtn.disabled = false;
        
        intervalId = setInterval(() => {
            time += 10;
            updateDisplay();
        }, 10);
    }
}

// Pause stopwatch
function pause() {
    if (isRunning) {
        isRunning = false;
        clearInterval(intervalId);
        startBtn.style.display = 'flex';
        pauseBtn.style.display = 'none';
    }
}

// Reset stopwatch
function reset() {
    isRunning = false;
    clearInterval(intervalId);
    time = 0;
    laps = [];
    
    updateDisplay();
    
    startBtn.style.display = 'flex';
    pauseBtn.style.display = 'none';
    lapBtn.disabled = true;
    resetBtn.disabled = true;
    
    lapList.innerHTML = '';
    lapTimesCard.style.display = 'none';
}

// Add lap
function addLap() {
    if (time > 0) {
        const lap = {
            id: Date.now(),
            time: time,
            lapNumber: laps.length + 1
        };
        
        laps.unshift(lap);
        resetBtn.disabled = false;
        
        renderLaps();
    }
}

// Render laps
function renderLaps() {
    lapList.innerHTML = '';
    
    if (laps.length > 0) {
        lapTimesCard.style.display = 'block';
        
        laps.forEach((lap, index) => {
            const lapDisplay = formatTime(lap.time);
            const prevLapTime = index < laps.length - 1 ? laps[index + 1].time : 0;
            const lapDiff = lap.time - prevLapTime;
            const lapDiffDisplay = formatTime(lapDiff);
            
            const lapItem = document.createElement('div');
            lapItem.className = 'lap-item';
            lapItem.innerHTML = `
                <div class="lap-info">
                    <span class="lap-number">Lap ${lap.lapNumber}</span>
                    <span class="lap-diff">+${lapDiffDisplay.minutes}:${lapDiffDisplay.seconds}:${lapDiffDisplay.milliseconds}</span>
                </div>
                <span class="lap-time">${lapDisplay.minutes}:${lapDisplay.seconds}:${lapDisplay.milliseconds}</span>
            `;
            
            lapList.appendChild(lapItem);
        });
    } else {
        lapTimesCard.style.display = 'none';
    }
}

// Event Listeners
startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
lapBtn.addEventListener('click', addLap);
resetBtn.addEventListener('click', reset);

// Initialize
updateDisplay();