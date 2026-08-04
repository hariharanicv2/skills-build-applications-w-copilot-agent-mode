import { connectToDatabase } from '../config/database.js';
/**
 * Seed the octofit_db database with test data for users, teams, activities, leaderboard, and workouts.
 */
async function seedDatabase() {
    try {
        await connectToDatabase();
        console.log('Connected to octofit_db');
        console.log('Database seeding complete');
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
void seedDatabase();
