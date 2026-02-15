// ═══════════════════════════════════════════════════════════
// SCORE MANAGER - Team-based score tracking system
// ═══════════════════════════════════════════════════════════

const ScoreManager = {

    // Get current team info
    getCurrentTeam() {
        const data = this._getData();
        return data.currentTeam || null;
    },

    // Set current team
    setCurrentTeam(name, color, icon) {
        const data = this._getData();
        data.currentTeam = { name, color, icon };

        // Initialize team if doesn't exist
        if (!data.teams[name]) {
            data.teams[name] = {
                color,
                icon,
                scores: {},
                total: 0,
                timestamp: new Date().toISOString()
            };
        }

        this._saveData(data);
    },

    // Save mission score for current team
    saveScore(missionId, score) {
        const data = this._getData();
        const team = data.currentTeam;

        if (!team) {
            console.error('No team selected');
            return false;
        }

        // Update team scores
        if (!data.teams[team.name]) {
            data.teams[team.name] = {
                color: team.color,
                icon: team.icon,
                scores: {},
                total: 0,
                timestamp: new Date().toISOString()
            };
        }

        data.teams[team.name].scores[missionId] = score;
        data.teams[team.name].total = this._calculateTotal(data.teams[team.name].scores);
        data.teams[team.name].timestamp = new Date().toISOString();

        this._saveData(data);
        return true;
    },

    // Get team's total score
    getTeamTotal(teamName = null) {
        const data = this._getData();
        const name = teamName || data.currentTeam?.name;

        if (!name || !data.teams[name]) return 0;
        return data.teams[name].total;
    },

    // Get team's individual mission scores
    getTeamScores(teamName = null) {
        const data = this._getData();
        const name = teamName || data.currentTeam?.name;

        if (!name || !data.teams[name]) return {};
        return data.teams[name].scores;
    },

    // Alias for getTeamScores (used by FinalCelebration)
    getAllScores() {
        return this.getTeamScores();
    },

    // Get all teams ranked by score
    getLeaderboard() {
        const data = this._getData();
        const teams = Object.entries(data.teams).map(([name, info]) => ({
            name,
            ...info
        }));

        return teams.sort((a, b) => b.total - a.total);
    },

    // Export all data as JSON
    exportScores() {
        const data = this._getData();
        return JSON.stringify(data, null, 2);
    },

    // Import and merge scores from JSON
    importScores(jsonString) {
        try {
            const importedData = JSON.parse(jsonString);
            const currentData = this._getData();

            // Merge teams
            for (const [teamName, teamData] of Object.entries(importedData.teams || {})) {
                if (!currentData.teams[teamName]) {
                    // New team - add it
                    currentData.teams[teamName] = teamData;
                } else {
                    // Existing team - merge scores (keep highest)
                    for (const [mission, score] of Object.entries(teamData.scores || {})) {
                        const currentScore = currentData.teams[teamName].scores[mission] || 0;
                        currentData.teams[teamName].scores[mission] = Math.max(currentScore, score);
                    }
                    // Recalculate total
                    currentData.teams[teamName].total = this._calculateTotal(currentData.teams[teamName].scores);
                }
            }

            this._saveData(currentData);
            return true;
        } catch (e) {
            console.error('Failed to import scores:', e);
            return false;
        }
    },

    // Clear all data (admin)
    clearAll() {
        if (confirm('⚠️ Delete all teams and scores? This cannot be undone!')) {
            localStorage.setItem('missionGame', JSON.stringify({
                currentTeam: null,
                teams: {}
            }));
            return true;
        }
        return false;
    },

    // ─── PRIVATE METHODS ───

    _getData() {
        const stored = localStorage.getItem('missionGame');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Failed to parse stored data');
            }
        }
        return { currentTeam: null, teams: {} };
    },

    _saveData(data) {
        localStorage.setItem('missionGame', JSON.stringify(data));
    },

    _calculateTotal(scores) {
        return Object.values(scores).reduce((sum, score) => sum + score, 0);
    }
};

// Make available globally
window.ScoreManager = ScoreManager;
