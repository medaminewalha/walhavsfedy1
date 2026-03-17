// Player data structure
const players = {
    fedy: {
        days: 0,
        cigarettes: 0,
        health: 100,
        streak: 0,
        score: 0
    },
    walha: {
        days: 0,
        cigarettes: 0,
        health: 100,
        streak: 0,
        score: 0
    }
};

// Motivational quotes
const motivations = [
    "Every cigarette you don't smoke is a victory for your health!",
    "Your future self will thank you for staying strong today!",
    "One day at a time - you've got this!",
    "Breathing free feels amazing - keep going!",
    "Your health is worth more than any cigarette!",
    "You're stronger than your addiction!",
    "Each smoke-free day makes you healthier!",
    "Believe in yourself - you can do this!"
];

// Load data from browser storage when page opens
function loadData() {
    const saved = localStorage.getItem('quitSmokingData');
    if (saved) {
        const data = JSON.parse(saved);
        // Merge saved data with default structure to avoid errors
        players.fedy = { ...players.fedy, ...data.fedy };
        players.walha = { ...players.walha, ...data.walha };
    }
    updateDisplay();
}

// Save data to browser storage
function saveData() {
    localStorage.setItem('quitSmokingData', JSON.stringify(players));
}

// Calculate score based on rules
function calculateScore(playerKey) {
    const p = players[playerKey];
    // Rules: 
    // +100 points per day
    // -50 points per cigarette
    // +10 points per streak day
    // +2 points per health point
    p.score = (p.days * 100) - (p.cigarettes * 50) + (p.streak * 10) + (p.health * 2);
    
    // Score cannot be negative
    if (p.score < 0) p.score = 0;
    return p.score;
}

// Update the HTML elements with current data
function updateDisplay() {
    ['fedy', 'walha'].forEach(player => {
        const p = players[player];
        calculateScore(player);
        
        document.getElementById(`${player}Score`).textContent = p.score;
        document.getElementById(`${player}Days`).textContent = p.days;
        document.getElementById(`${player}Cigarettes`).textContent = p.cigarettes;
        document.getElementById(`${player}Health`).textContent = p.health;
        document.getElementById(`${player}Streak`).textContent = p.streak;
        
        // Update progress bar (fills up to 100 days)
        const progress = Math.min((p.days / 100) * 100, 100);
        document.getElementById(`${player}Progress`).style.width = `${progress}%`;
    });

    checkWinner();
    updateMotivation();
}

// Update motivation text
function updateMotivation() {
    const randomQuote = motivations[Math.floor(Math.random() * motivations.length)];
    document.getElementById('motivationText').textContent = randomQuote;
}

// Action: Add a smoke-free day
function addDay(player) {
    players[player].days++;
    players[player].streak++;
    players[player].health = Math.min(players[player].health + 5, 100); // Cap health at 100
    saveData();
    updateDisplay();
}

// Action: Record a cigarette (relapse)
function addCigarette(player) {
    if(confirm("Are you sure you want to record a cigarette? This will lower your score.")) {
        players[player].cigarettes++;
        players[player].streak = 0; // Reset streak
        players[player].health = Math.max(players[player].health - 10, 0); // Min health 0
        saveData();
        updateDisplay();
    }
}

// Action: Reset player progress
function resetPlayer(player) {
    if (confirm(`Are you sure you want to reset ${player.toUpperCase()}'s progress? This cannot be undone.`)) {
        players[player] = {
            days: 0,
            cigarettes: 0,
            health: 100,
            streak: 0,
            score: 0
        };
        saveData();
        updateDisplay();
    }
}

// Check who is winning
function checkWinner() {
    const banner = document.getElementById('winnerBanner');
    const winnerName = document.getElementById('winnerName');
    
    if (players.fedy.score > players.walha.score && players.fedy.score > 0) {
        banner.style.display = 'block';
        winnerName.textContent = 'Fedy';
        banner.style.background = '#ffd700'; // Gold
    } else if (players.walha.score > players.fedy.score && players.walha.score > 0) {
        banner.style.display = 'block';
        winnerName.textContent = 'Walha';
        banner.style.background = '#ffd700'; // Gold
    } else if (players.fedy.score === players.walha.score && players.fedy.score > 0) {
        banner.style.display = 'block';
        winnerName.textContent = "It's a Tie!";
        banner.style.background = '#c0c0c0'; // Silver
    } else {
        banner.style.display = 'none';
    }
}

// Initialize the app when script loads
document.addEventListener('DOMContentLoaded', loadData);