class SlotMachine {
  constructor(config = {}) {
    this.config = {
      minBet: 1,
      maxBet: 100,
      defaultBet: 10,
      betChangeAmount: 5,
      lineCount: 20,
      balance: 1000,
      ...config
    };

    this.currentBet = this.config.defaultBet;
    this.currentLines = Math.min(5, this.config.lineCount);
    this.isSpinning = false;
    this.balance = this.config.balance;
    this.lastWin = 0;

    this.symbols = ['🍒', '🍋', '🍊', '🍇', '💎', '👑', '🔔', '⭐'];
    this.wildSymbol = '🃏';
    this.scatterSymbol = '💰';

    this.payouts = {
      '🍒': { 3: 5, 4: 10, 5: 20 },
      '🍋': { 3: 5, 4: 10, 5: 20 },
      '🍊': { 3: 5, 4: 10, 5: 20 },
      '🍇': { 3: 10, 4: 20, 5: 30 },
      '💎': { 3: 10, 4: 20, 5: 30 },
      '👑': { 3: 15, 4: 30, 5: 45 },
      '🔔': { 3: 10, 4: 20, 5: 30 },
      '⭐': { 3: 5, 4: 10, 5: 20 },
      '🃏': { 3: 0, 4: 0, 5: 0 },
      '💰': { 2: 2, 3: 5, 4: 10, 5: 20 }
    };

    this.reels = [
      this.generateReel(),
      this.generateReel(),
      this.generateReel(),
      this.generateReel(),
      this.generateReel()
    ];

    this.currentReel = [
      Math.floor(Math.random() * this.reels[0].length),
      Math.floor(Math.random() * this.reels[1].length),
      Math.floor(Math.random() * this.reels[2].length),
      Math.floor(Math.random() * this.reels[3].length),
      Math.floor(Math.random() * this.reels[4].length)
    ];

    this.init();
  }

  generateReel() {
    const reel = [];
    for (let i = 0; i < 20; i++) {
      if (Math.random() < 0.1) {
        reel.push(this.wildSymbol);
      } else if (Math.random() < 0.05) {
        reel.push(this.scatterSymbol);
      } else {
        reel.push(this.symbols[Math.floor(Math.random() * this.symbols.length)]);
      }
    }
    return reel;
  }

  init() {
    const container = document.getElementById('slot-machine');
    if (!container) return;

    container.innerHTML = `
      <div class="slot-machine-container">
        <div class="slot-header">
          <h1>🎰 Slot Machine</h1>
          <p>Experience Premium Social Casino Gaming</p>
        </div>

        <div class="reels-container">
          <div class="info-display">
            <div class="info-box">
              <div class="info-label">Balance</div>
              <div class="info-value" id="balance">$${this.balance}</div>
            </div>
            <div class="info-box">
              <div class="info-label">Total Bet</div>
              <div class="info-value" id="totalBet">$${this.currentBet * this.currentLines}</div>
            </div>
            <div class="info-box">
              <div class="info-label">Last Win</div>
              <div class="info-value" id="lastWin">$0</div>
            </div>
          </div>

          <div class="reels" id="reels">
            ${this.reels.map((_, i) => `<div class="reel" id="reel-${i}">${this.reels[i][this.currentReel[i]]}</div>`).join('')}
          </div>

          <div class="controls">
            <div class="control-group">
              <label class="control-label">Bet Per Line</label>
              <div class="bet-controls">
                <button class="bet-btn" onclick="slotMachine.decreaseBet()">−</button>
                <div class="bet-display" id="betDisplay">$${this.currentBet}</div>
                <button class="bet-btn" onclick="slotMachine.increaseBet()">+</button>
              </div>
            </div>

            <div class="control-group">
              <label class="control-label">Active Lines</label>
              <div class="lines-controls">
                <button class="lines-btn" onclick="slotMachine.decreaseLines()">−</button>
                <div class="lines-display" id="linesDisplay">${this.currentLines}</div>
                <button class="lines-btn" onclick="slotMachine.increaseLines()">+</button>
              </div>
            </div>

            <div class="control-group">
              <label class="control-label">Max Bet</label>
              <button class="bet-btn" onclick="slotMachine.maxBet()" style="width: 100%;">MAX BET</button>
            </div>
          </div>

          <button class="spin-button" id="spinBtn" onclick="slotMachine.spin()">SPIN!</button>

          <div class="message" id="message"></div>

          <div class="paytable">
            <h3>💰 Paytable</h3>
            <div class="paytable-grid">
              <div class="paytable-item">
                <div class="paytable-symbol">🍒</div>
                <div class="paytable-payout">x3: 5 | x4: 10 | x5: 20</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">🍋</div>
                <div class="paytable-payout">x3: 5 | x4: 10 | x5: 20</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">🍊</div>
                <div class="paytable-payout">x3: 5 | x4: 10 | x5: 20</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">🍇</div>
                <div class="paytable-payout">x3: 10 | x4: 20 | x5: 30</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">💎</div>
                <div class="paytable-payout">x3: 10 | x4: 20 | x5: 30</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">👑</div>
                <div class="paytable-payout">x3: 15 | x4: 30 | x5: 45</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">🔔</div>
                <div class="paytable-payout">x3: 10 | x4: 20 | x5: 30</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">⭐</div>
                <div class="paytable-payout">x3: 5 | x4: 10 | x5: 20</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">🃏</div>
                <div class="paytable-payout">Wild Symbol</div>
              </div>
              <div class="paytable-item">
                <div class="paytable-symbol">💰</div>
                <div class="paytable-payout">Scatter: x2-x20</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.loadBalance();
  }

  increaseBet() {
    if (this.currentBet < this.config.maxBet) {
      this.currentBet = Math.min(this.currentBet + this.config.betChangeAmount, this.config.maxBet);
      this.updateDisplay();
    }
  }

  decreaseBet() {
    if (this.currentBet > this.config.minBet) {
      this.currentBet = Math.max(this.currentBet - this.config.betChangeAmount, this.config.minBet);
      this.updateDisplay();
    }
  }

  increaseLines() {
    if (this.currentLines < this.config.lineCount) {
      this.currentLines++;
      this.updateDisplay();
    }
  }

  decreaseLines() {
    if (this.currentLines > 1) {
      this.currentLines--;
      this.updateDisplay();
    }
  }

  maxBet() {
    this.currentBet = this.config.maxBet;
    this.currentLines = this.config.lineCount;
    this.updateDisplay();
  }

  updateDisplay() {
    const totalBet = this.currentBet * this.currentLines;
    if (totalBet <= this.balance) {
      document.getElementById('betDisplay').textContent = `$${this.currentBet}`;
      document.getElementById('linesDisplay').textContent = this.currentLines;
      document.getElementById('totalBet').textContent = `$${totalBet}`;
    } else {
      this.currentBet = Math.floor(this.balance / this.currentLines);
      this.updateDisplay();
    }
  }

  spin() {
    const totalBet = this.currentBet * this.currentLines;

    if (this.isSpinning) return;
    if (totalBet > this.balance) {
      document.getElementById('message').textContent = '❌ Insufficient balance!';
      document.getElementById('message').classList.remove('win');
      return;
    }

    this.isSpinning = true;
    document.getElementById('spinBtn').disabled = true;
    document.getElementById('message').textContent = 'Spinning...';
    document.getElementById('message').classList.remove('win');

    this.balance -= totalBet;
    this.saveBalance();
    this.updateDisplay();

    const spinDuration = 2000;
    const startTime = Date.now();

    const spinInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / spinDuration;

      if (progress >= 1) {
        clearInterval(spinInterval);
        this.stopSpin();
      } else {
        for (let i = 0; i < 5; i++) {
          this.currentReel[i] = Math.floor(Math.random() * this.reels[i].length);
          document.getElementById(`reel-${i}`).textContent = this.reels[i][this.currentReel[i]];
          document.getElementById(`reel-${i}`).classList.add('spinning');
        }
      }
    }, 50);
  }

  stopSpin() {
    for (let i = 0; i < 5; i++) {
      document.getElementById(`reel-${i}`).classList.remove('spinning');
    }

    const winAmount = this.checkWin();
    this.lastWin = winAmount;

    if (winAmount > 0) {
      this.balance += winAmount;
      document.getElementById('lastWin').textContent = `$${winAmount}`;
      document.getElementById('message').textContent = `🎉 YOU WIN! $${winAmount}`;
      document.getElementById('message').classList.add('win');

      for (let i = 0; i < 5; i++) {
        document.getElementById(`reel-${i}`).classList.add('win');
      }

      setTimeout(() => {
        for (let i = 0; i < 5; i++) {
          document.getElementById(`reel-${i}`).classList.remove('win');
        }
      }, 1000);
    } else {
      document.getElementById('message').textContent = '❌ No win this time. Try again!';
    }

    this.saveBalance();
    document.getElementById('balance').textContent = `$${this.balance}`;
    document.getElementById('spinBtn').disabled = false;
    this.isSpinning = false;
  }

  checkWin() {
    let totalWin = 0;

    // Check scatter symbols
    const scatterCount = this.currentReel.filter(i => this.reels[this.currentReel.indexOf(i)][i] === this.scatterSymbol).length;
    if (scatterCount >= 2) {
      const scatterPayout = this.payouts[this.scatterSymbol][scatterCount] || 0;
      totalWin += scatterPayout * this.currentBet * this.currentLines;
    }

    // Check horizontal paylines
    for (let line = 0; line < this.currentLines; line++) {
      let symbols = [];
      for (let reel = 0; reel < 5; reel++) {
        symbols.push(this.reels[reel][this.currentReel[reel]]);
      }

      // Check for matching symbols
      for (let symbol of this.symbols) {
        let count = 0;
        for (let i = 0; i < symbols.length; i++) {
          if (symbols[i] === symbol || symbols[i] === this.wildSymbol) {
            count++;
          } else {
            break;
          }
        }

        if (count >= 3) {
          const payout = this.payouts[symbol][count] || 0;
          totalWin += payout * this.currentBet;
        }
      }
    }

    return totalWin;
  }

  saveBalance() {
    localStorage.setItem('slotMachineBalance', this.balance);
  }

  loadBalance() {
    const saved = localStorage.getItem('slotMachineBalance');
    if (saved) {
      this.balance = parseInt(saved);
      document.getElementById('balance').textContent = `$${this.balance}`;
    }
  }
}

// Initialize the slot machine when the page loads
document.addEventListener('DOMContentLoaded', () => {
  window.slotMachine = new SlotMachine({
    minBet: 1,
    maxBet: 100,
    defaultBet: 10,
    betChangeAmount: 5,
    lineCount: 20,
    balance: 1000
  });
});
