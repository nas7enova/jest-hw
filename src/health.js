const state = {
    player1: {
        name: 'мечник',
        health: 10,
    },
    player2: {
        name: 'маг',
        health: 100,
    },
    player3: {
        name: 'лучник',
        health: 80,
    },
};

function calculateHealthState(health) {
    if (health > 50) {
        return "healthy";
    }
    if (health > 20) {
        return "wounded";
    }
    return "critical";
}

function getHealthStatus() {
    const players = Object.values(state);
    return players.sort((a, b) => b.health - a.health);
}

function sortPlayersByHealth(players) {
    return [...players].sort((a, b) => b.health - a.health);
}

export { calculateHealthState, getHealthStatus, sortPlayersByHealth };