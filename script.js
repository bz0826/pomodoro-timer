let timeLeft = 25 * 60;
let timerId = null;
let isRunning = false;
let currentMode = 'focus';
let sessionCount = 0;

const modes = {
  focus: { minutes: 25, label: '专注时间' },
  shortBreak: { minutes: 5, label: '短休时间' },
  longBreak: { minutes: 15, label: '长休时间' }
};

function switchMode(mode) {
  if (isRunning && !confirm('当前计时未结束，确定切换吗？')) return;
  pause();
  currentMode = mode;
  timeLeft = modes[mode].minutes * 60;
  document.getElementById('modeText').textContent = modes[mode].label;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(mode + 'Btn').classList.add('active');
  updateDisplay();
}

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  document.getElementById('timer').textContent =
    String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function start() {
  if (isRunning) return;
  isRunning = true;
  document.getElementById('startBtn').disabled = true;
  document.getElementById('pauseBtn').disabled = false;
  timerId = setInterval(() => {
    timeLeft--;
    updateDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      isRunning = false;
      document.getElementById('startBtn').disabled = false;
      document.getElementById('pauseBtn').disabled = true;
      if (currentMode === 'focus') {
        sessionCount++;
        document.getElementById('sessionCount').textContent = sessionCount;
      }
      alert(currentMode === 'focus' ? '一个番茄完成！休息一下吧~' : '休息结束！开始新的番茄吧~');
    }
  }, 1000);
}

function pause() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(timerId);
  document.getElementById('startBtn').disabled = false;
  document.getElementById('pauseBtn').disabled = true;
}

function reset() {
  pause();
  timeLeft = modes[currentMode].minutes * 60;
  updateDisplay();
}
