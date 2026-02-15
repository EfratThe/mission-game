// Score Summary Component
// Shows team progress after completing a mission

const ScoreSummary = {
  show: function (missionId, missionScore) {
    const team = ScoreManager.getCurrentTeam();
    if (!team) return;

    const totalScore = ScoreManager.getTotalScore();
    const allScores = ScoreManager.getScores();
    const completedCount = Object.keys(allScores).length;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'scoreSummaryOverlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.95);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.3s ease;
    `;

    // Create summary card
    const card = document.createElement('div');
    card.style.cssText = `
      background: rgba(0, 255, 65, 0.05);
      border: 2px solid #00ff41;
      border-radius: 8px;
      padding: 40px;
      max-width: 500px;
      width: 90%;
      box-shadow: 0 0 40px rgba(0, 255, 65, 0.5);
      animation: slideUp 0.5s ease;
    `;

    card.innerHTML = `
      <style>
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes celebrate {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .summary-title {
          font-family: 'Orbitron', monospace;
          font-size: 18px;
          color: #00ff41;
          text-align: center;
          margin-bottom: 20px;
          text-shadow: 0 0 15px #00ff41;
        }
        .team-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 20px;
          padding: 12px;
          background: rgba(0, 0, 0, 0.5);
          border-radius: 6px;
        }
        .team-icon {
          font-size: 36px;
        }
        .team-name {
          font-family: 'Heebo', sans-serif;
          font-size: 20px;
          font-weight: 700;
        }
        .score-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          margin-bottom: 6px;
          background: rgba(0, 255, 65, 0.05);
          border-radius: 4px;
          font-family: 'Orbitron', monospace;
          font-size: 13px;
        }
        .score-row.highlight {
          background: rgba(0, 255, 255, 0.15);
          border: 1px solid #00ffff;
          animation: celebrate 1s ease infinite;
        }
        .score-label {
          color: #00ff41;
        }
        .score-value {
          color: #ffd700;
          font-size: 16px;
          font-weight: 700;
        }
        .total-row {
          border-top: 2px solid #00ff41;
          padding-top: 15px;
          margin-top: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: 'Orbitron', monospace;
        }
        .total-label {
          font-size: 18px;
          color: #00ffff;
          font-weight: 700;
        }
        .total-value {
          font-size: 28px;
          color: #ffd700;
          font-weight: 900;
          text-shadow: 0 0 15px #ffd700;
        }
        .progress-text {
          text-align: center;
          font-family: 'Heebo', sans-serif;
          font-size: 12px;
          color: #00aa2a;
          margin-top: 12px;
          margin-bottom: 20px;
        }
        .close-btn {
          width: 100%;
          padding: 12px;
          background: transparent;
          border: 2px solid #00ff41;
          color: #00ff41;
          font-family: 'Orbitron', monospace;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.3s;
        }
        .close-btn:hover {
          background: rgba(0, 255, 65, 0.2);
          transform: translateY(-2px);
        }
      </style>
      
      <div class="summary-title">✨ סיכום משימה ✨</div>
      
      <div class="team-info">
        <div class="team-icon">${team.icon}</div>
        <div class="team-name" style="color: ${team.color}">${team.name}</div>
      </div>
      
      <div class="score-row highlight">
        <div class="score-label">משימה זו:</div>
        <div class="score-value">+${missionScore}</div>
      </div>
      
      <div class="total-row">
        <div class="total-label">סך הכל:</div>
        <div class="total-value">${totalScore}</div>
      </div>
      
      <div class="progress-text">
        ${completedCount}/5 משימות הושלמו
      </div>
      
      <button class="close-btn" onclick="document.getElementById('scoreSummaryOverlay').remove()">
        המשך →
      </button>
    `;

    overlay.appendChild(card);
    document.body.appendChild(overlay);
  }
};

function getMissionName(id) {
  const names = {
    mission1: 'משימה 1: שעון אטומי',
    mission2: 'משימה 2: מעבדת קפה',
    mission3: 'משימה 3: זום-סקי',
    mission4: 'משימה 4: חסימת לקוחות',
    mission5: 'משימה 5: Meeting Point'
  };
  return names[id] || id;
}
