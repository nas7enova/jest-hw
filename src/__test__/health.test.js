import { calculateHealthState, getHealthStatus, sortPlayersByHealth } from '../health.js';

test("health level at: 100 should return healthy", () => {
    const result = calculateHealthState(100);
    expect(result).toBe("healthy");
});

test("health level at: 50 should return wounded", () => {
    const result = calculateHealthState(50);
    expect(result).toBe("wounded");
});

test("health level at: 10 should return critical", () => {
    const result = calculateHealthState(10);
    expect(result).toBe("critical");
});

const testCases = [
    ['мечник', 10, 'critical'],
    ['маг', 100, 'healthy'],
    ['лучник', 80, 'healthy'],
];

test.each(testCases)('player %s with health %i should return %s', (name, health, expected) => {
    const result = calculateHealthState(health);
    expect(result).toBe(expected);
});

test("getHealthStatus should sort players by health descending", () => {
    const result = getHealthStatus();
    expect(result).toEqual([
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
        { name: 'мечник', health: 10 },
    ]);
});

test("sortPlayersByHealth should sort array by health descending", () => {
    const players = [
        { name: 'мечник', health: 10 },
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
    ];
    const result = sortPlayersByHealth(players);
    expect(result).toEqual([
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
        { name: 'мечник', health: 10 },
    ]);
});