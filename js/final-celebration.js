// Final Celebration Component
// Shows a special celebration when all 5 missions are completed

const FinalCelebration = {
  show() {
    console.log('[FinalCelebration] show() called');

    // Check if all missions completed
    const scores = ScoreManager.getAllScores();
    console.log('[FinalCelebration] Current scores:', scores);

    const completedMissions = Object.keys(scores).filter(key => key.startsWith('mission')).length;
    console.log('[FinalCelebration] Completed missions count:', completedMissions);

    if (completedMissions < 5) {
      console.log('[FinalCelebration] Not all missions completed yet, skipping celebration');
      return; // Not all missions completed yet
    }

    console.log('[FinalCelebration] All 5 missions completed! Showing celebration...');

    // Create celebration overlay
    const overlay = document.createElement('div');
    overlay.id = 'finalCelebrationOverlay';
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: radial-gradient(ellipse at center, rgba(0, 255, 65, 0.15) 0%, rgba(0, 0, 0, 0.95) 70%);
      z-index: 10000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
      overflow-y: auto;
      animation: fadeIn 1s ease;
    `;

    overlay.innerHTML = `
      <style>
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { transform: translateY(-50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 20px #00ff41, 0 0 40px #00ff41; }
          50% { text-shadow: 0 0 30px #00ff41, 0 0 60px #00ff41, 0 0 90px #00ff41; }
        }
        .celebration-title {
          font-family: 'Orbitron', monospace;
          font-size: clamp(24px, 6vw, 48px);
          font-weight: 900;
          color: #00ff41;
          text-align: center;
          margin-bottom: 20px;
          animation: slideDown 1s ease, glow 2s ease infinite;
          letter-spacing: 4px;
        }
        .celebration-subtitle {
          font-family: 'Heebo', sans-serif;
          font-size: clamp(16px, 3vw, 24px);
          color: #ffd700;
          text-align: center;
          margin-bottom: 30px;
          animation: slideDown 1.2s ease;
        }
        .celebration-message {
          max-width: 600px;
          background: rgba(0, 20, 0, 0.8);
          border: 2px solid #00ff41;
          border-radius: 8px;
          padding: 30px;
          margin: 20px 0;
          animation: scaleIn 1.4s ease;
        }
        .celebration-text {
          font-family: 'Heebo', sans-serif;
          font-size: clamp(14px, 2.5vw, 18px);
          color: #e0ffe0;
          line-height: 1.8;
          text-align: center;
          margin-bottom: 20px;
        }
        .final-score {
          font-family: 'Orbitron', monospace;
          font-size: clamp(20px, 4vw, 36px);
          color: #ffd700;
          text-align: center;
          margin: 20px 0;
          font-weight: 900;
          text-shadow: 0 0 20px #ffd700;
        }
        .sparkles {
          position: fixed;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: -1;
        }
        .sparkle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #ffd700;
          border-radius: 50%;
          animation: sparkle 2s ease infinite;
        }
        .celebration-button {
          font-family: 'Orbitron', monospace;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 3px;
          color: #0a0a0a;
          background: #00ff41;
          border: none;
          padding: 16px 48px;
          cursor: pointer;
          border-radius: 4px;
          box-shadow: 0 0 30px #00ff41;
          transition: all 0.3s;
          margin-top: 20px;
        }
        .celebration-button:hover {
          background: #00ff80;
          transform: translateY(-2px);
          box-shadow: 0 0 40px #00ff41;
        }
        .mission-list {
          display: grid;
          gap: 10px;
          margin: 20px 0;
        }
        .mission-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 20px;
          background: rgba(0, 255, 65, 0.05);
          border: 1px solid rgba(0, 255, 65, 0.2);
          border-radius: 4px;
          font-family: 'Share Tech Mono', monospace;
          color: #00ff41;
        }
        .mission-score {
          color: #ffd700;
          font-weight: 700;
        }
      </style>

      <div class="sparkles" id="sparkles"></div>

      <div class="celebration-title">
        🎉 משימה הושלמה! 🎉
      </div>

      <div class="celebration-subtitle">
        כל המשימות הושלמו בהצלחה!
      </div>

      <div class="celebration-message">
        <div class="celebration-text">
          <strong style="color: #00ff41; font-size: 1.2em;">מזל טוב צוות ${ScoreManager.getCurrentTeam().name}!</strong>
          <br><br>
          עזרתם ל-CO-SYSTEM OPERATOR (אבא) לשמור על יציבות<br>
          המרחב-זמן המשפחתי!
          <br><br>
          כל המשימות בוצעו בהצלחה:<br>
          ⏱ סנכרון שעונים<br>
          ☕ מיקום קפה מושלם<br>
          🌍 שיעור זום מוצלח<br>
          📱 התעלמות מטלפונים<br>
          🚗 נקודת מפגש מדויקת
        </div>

        <div class="mission-list" id="missionList"></div>

        <div class="final-score">
          סך הכל: <span id="totalScore"></span> נקודות
        </div>

        <div class="celebration-text" style="margin-top: 30px; font-style: italic; color: #00ffff;" id="dadMessage">
        </div>
      </div>

      <button class="celebration-button" onclick="document.getElementById('finalCelebrationOverlay').remove()">
        חזרה לתפריט הראשי →
      </button>
    `;

    // Add sparkles
    const sparklesContainer = overlay.querySelector('#sparkles');
    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.top = Math.random() * 100 + '%';
      sparkle.style.animationDelay = Math.random() * 2 + 's';
      sparklesContainer.appendChild(sparkle);
    }

    // Fill mission scores
    const missionList = overlay.querySelector('#missionList');
    const missionNames = {
      mission1: '⏱ סנכרון שעונים',
      mission2: '☕ מעבדת הדלק',
      mission3: '🌍 הלינק הבין-גלקטי',
      mission4: '📱 התעלמות מטלפון',
      mission5: '🚗 נקודת מפגש'
    };

    let total = 0;
    Object.keys(scores).filter(k => k.startsWith('mission')).forEach(missionId => {
      const score = scores[missionId];
      total += score;
      const item = document.createElement('div');
      item.className = 'mission-item';
      item.innerHTML = `
        <span>${missionNames[missionId]}</span>
        <span class="mission-score">${score} pts</span>
      `;
      missionList.appendChild(item);
    });

    overlay.querySelector('#totalScore').textContent = total;

    document.body.appendChild(overlay);

    // Play success sound if available
    try {
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFAlGn+DyvmwhBTGH0fPTgjMGHm7A7+OZRQ0PV');
      audio.volume = 0.3;
      audio.play().catch(() => { });
    } catch (e) { }
  }
};

// Make it globally available
if (typeof window !== 'undefined') {
  window.FinalCelebration = FinalCelebration;
}
