import { faker } from '@faker-js/faker';

// Helper to generate random number in range
const random = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);

// Mock Data Generators

export const generateUnionData = () => {
    return {
        totalSettlements: random(1000000, 5000000),
        totalRevenue: random(500000, 2000000),
        totalBets: random(50000, 150000),
        totalWins: random(20000, 80000),
        activeClubs: random(50, 200),
        activePlayers: random(1000, 5000),
        growth: {
            settlements: random(-10, 20),
            revenue: random(-5, 15),
        }
    };
};

export const generateClubData = (count = 20) => {
    return Array.from({ length: count }, (_, i) => ({
        id: `club-${i + 1}`,
        name: faker.company.name(),
        region: faker.location.state(),
        country: faker.location.country(),
        totalSettlement: random(10000, 500000),
        transactions: random(100, 5000),
        openingBalance: random(1000, 10000),
        closingBalance: random(1000, 10000),
        status: Math.random() > 0.1 ? 'Active' : 'Inactive',
        manager: faker.person.fullName(),
    }));
};

export const generateGameData = (count = 10) => {
    const games = ['Poker', 'Blackjack', 'Roulette', 'Slots', 'Baccarat', 'Craps', 'Keno', 'Bingo'];
    return games.map((game) => ({
        id: game.toLowerCase(),
        name: game,
        totalBets: random(10000, 100000),
        totalWins: random(5000, 50000),
        activePlayers: random(50, 500),
        conversionRate: random(1, 10) + Math.random(),
    }));
};

export const generateTrendData = (months = 12) => {
    const monthsList = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return monthsList.slice(0, months).map((month) => ({
        name: month,
        revenue: random(20000, 100000),
        settlements: random(50000, 200000),
    }));
};
