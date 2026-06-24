const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@db:5432/gym_schedule';
const pool = new Pool({ connectionString });

const retryDelayMs = 1500;
const maxAttempts = 10;

async function init() {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS schedules (
          id TEXT PRIMARY KEY,
          date DATE NOT NULL,
          start_time TIME NOT NULL,
          end_time TIME NOT NULL,
          title TEXT NOT NULL,
          notes TEXT DEFAULT '',
          muscle_group VARCHAR(50),
          exercise_type VARCHAR(50),
          intensity VARCHAR(20),
          estimated_calories INTEGER,
          completed BOOLEAN DEFAULT false,
          actual_calories INTEGER,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      return;
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error;
      }
      console.warn(`Database connection attempt ${attempt} failed. Retrying in ${retryDelayMs}ms...`);
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
    }
  }
}

module.exports = {
  query: (text, params) => pool.query(text, params),
  init,
};
