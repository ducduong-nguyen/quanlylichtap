const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const db = require('./db');
const schedulesRouter = require('./routes/schedules');

const app = express();
const port = process.env.PORT || 5000;

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.use('/api/schedules', schedulesRouter);

app.get('/', (req, res) => res.send({ status: 'ok', service: 'gym-schedule-backend' }));

async function startServer() {
  await db.init();
  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
