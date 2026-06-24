const express = require('express');
const db = require('../db');
const router = express.Router();

const createId = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

router.get('/', async (req, res) => {
  try {
    const { muscle_group, exercise_type, completed, search } = req.query;
    let query = 'SELECT id, date, start_time AS start, end_time AS end, title, notes, muscle_group, exercise_type, intensity, estimated_calories, completed, actual_calories FROM schedules WHERE 1=1';
    const params = [];

    if (muscle_group) {
      query += ' AND muscle_group = $' + (params.length + 1);
      params.push(muscle_group);
    }
    if (exercise_type) {
      query += ' AND exercise_type = $' + (params.length + 1);
      params.push(exercise_type);
    }
    if (completed !== undefined) {
      query += ' AND completed = $' + (params.length + 1);
      params.push(completed === 'true');
    }
    if (search) {
      query += ' AND (title ILIKE $' + (params.length + 1) + ' OR notes ILIKE $' + (params.length + 1) + ')';
      params.push('%' + search + '%');
    }

    query += ' ORDER BY date ASC, start_time ASC';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch schedules' });
  }
});

router.post('/', async (req, res) => {
  const { date, start, end, title, notes, muscle_group, exercise_type, intensity, estimated_calories } = req.body;
  if (!date || !start || !end || !title) {
    return res.status(400).json({ error: 'date, start, end, title are required' });
  }

  const newSchedule = {
    id: createId(),
    date,
    start,
    end,
    title,
    notes: notes || '',
    muscle_group: muscle_group || null,
    exercise_type: exercise_type || null,
    intensity: intensity || 'Medium',
    estimated_calories: estimated_calories || null,
  };

  try {
    const result = await db.query(
      'INSERT INTO schedules(id, date, start_time, end_time, title, notes, muscle_group, exercise_type, intensity, estimated_calories) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *',
      [newSchedule.id, newSchedule.date, newSchedule.start, newSchedule.end, newSchedule.title, newSchedule.notes, newSchedule.muscle_group, newSchedule.exercise_type, newSchedule.intensity, newSchedule.estimated_calories]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Unable to create schedule' });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { date, start, end, title, notes, muscle_group, exercise_type, intensity, estimated_calories, completed, actual_calories } = req.body;

  try {
    const result = await db.query(
      'UPDATE schedules SET date = $1, start_time = $2, end_time = $3, title = $4, notes = $5, muscle_group = $6, exercise_type = $7, intensity = $8, estimated_calories = $9, completed = $10, actual_calories = $11 WHERE id = $12 RETURNING *',
      [date, start, end, title, notes || '', muscle_group || null, exercise_type || null, intensity || 'Medium', estimated_calories || null, completed || false, actual_calories || null, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Unable to update schedule' });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.query('DELETE FROM schedules WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Schedule not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Unable to delete schedule' });
  }
});

module.exports = router;
