import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 5000,
});

const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio', 'Flexibility'];
const exerciseTypes = ['Strength', 'Cardio', 'Flexibility', 'Mobility', 'HIIT', 'Stretching'];
const intensityLevels = ['Low', 'Medium', 'High'];

const initialForm = {
  date: '',
  start: '',
  end: '',
  title: '',
  notes: '',
  muscle_group: '',
  exercise_type: '',
  intensity: 'Medium',
  estimated_calories: '',
};

const ScheduleCard = ({ item, onEdit, onToggleComplete, onDelete }) => {
  const duration = Math.round((parseInt(item.end.split(':')[0]) * 60 + parseInt(item.end.split(':')[1]) - parseInt(item.start.split(':')[0]) * 60 - parseInt(item.start.split(':')[1])) / 60 * 10) / 10 || 0;
  
  return (
    <div className={`card ${item.completed ? 'completed' : ''}`}>
      <div className="card-header">
        <div>
          <h3>{item.title}</h3>
          <div className="card-meta">
            <span className="date">{item.date}</span>
            {item.muscle_group && <span className="badge badge-primary">{item.muscle_group}</span>}
            {item.intensity && <span className={`badge badge-intensity-${item.intensity.toLowerCase()}`}>{item.intensity}</span>}
          </div>
        </div>
        <div className="actions">
          <button className="ghost" onClick={() => onToggleComplete(item)} title={item.completed ? 'Mark incomplete' : 'Mark complete'}>
            {item.completed ? '✓' : '○'}
          </button>
          <button className="ghost" onClick={() => onEdit(item)}>
            Edit
          </button>
          <button className="danger" onClick={() => onDelete(item.id)}>
            Delete
          </button>
        </div>
      </div>
      <div className="card-body">
        <p>{item.notes || 'No notes'}</p>
        <div className="card-info">
          <div className="info-row">
            <span className="time-row">{item.start} - {item.end} ({duration}h)</span>
            {item.exercise_type && <span>{item.exercise_type}</span>}
            {item.estimated_calories && <span>~{item.estimated_calories} cal</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatsPanel = ({ schedules }) => {
  const completed = schedules.filter((s) => s.completed).length;
  const totalCalories = schedules.reduce((sum, s) => sum + (s.estimated_calories || 0), 0);
  const muscleGroupBreakdown = {};
  
  schedules.forEach((s) => {
    if (s.muscle_group) {
      muscleGroupBreakdown[s.muscle_group] = (muscleGroupBreakdown[s.muscle_group] || 0) + 1;
    }
  });

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">Completed</div>
        <div className="stat-value">{completed}/{schedules.length}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Total Calories</div>
        <div className="stat-value">{totalCalories}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Sessions</div>
        <div className="stat-value">{schedules.length}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Top Muscle</div>
        <div className="stat-value">{Object.keys(muscleGroupBreakdown).sort((a, b) => muscleGroupBreakdown[b] - muscleGroupBreakdown[a])[0] || 'N/A'}</div>
      </div>
    </div>
  );
};

function App() {
  const [schedules, setSchedules] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('schedule');
  const [filters, setFilters] = useState({
    muscle_group: '',
    exercise_type: '',
    completed: '',
    search: '',
  });

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.muscle_group) params.append('muscle_group', filters.muscle_group);
      if (filters.exercise_type) params.append('exercise_type', filters.exercise_type);
      if (filters.completed) params.append('completed', filters.completed === 'completed');
      if (filters.search) params.append('search', filters.search);

      const response = await api.get(`/schedules?${params.toString()}`);
      setSchedules(response.data);
    } catch (err) {
      setError('Unable to load schedules.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, [filters]);

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setError('');
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.date || !form.start || !form.end || !form.title) {
      setError('Date, start time, end time and title are required.');
      return;
    }

    try {
      setLoading(true);
      if (editingId) {
        const response = await api.put(`/schedules/${editingId}`, form);
        setSchedules((prev) => prev.map((item) => (item.id === editingId ? response.data : item)));
      } else {
        const response = await api.post('/schedules', form);
        setSchedules((prev) => [response.data, ...prev]);
      }
      resetForm();
      setError('');
    } catch (err) {
      setError('Unable to save schedule.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setForm({
      date: item.date,
      start: item.start,
      end: item.end,
      title: item.title,
      notes: item.notes || '',
      muscle_group: item.muscle_group || '',
      exercise_type: item.exercise_type || '',
      intensity: item.intensity || 'Medium',
      estimated_calories: item.estimated_calories || '',
    });
    setEditingId(item.id);
    setError('');
  };

  const handleToggleComplete = async (item) => {
    try {
      setLoading(true);
      const response = await api.put(`/schedules/${item.id}`, {
        ...item,
        completed: !item.completed,
      });
      setSchedules((prev) => prev.map((s) => (s.id === item.id ? response.data : s)));
    } catch (err) {
      setError('Unable to update schedule.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await api.delete(`/schedules/${id}`);
      setSchedules((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError('Unable to delete schedule.');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(schedules, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `gym-schedule-${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const sortedSchedules = useMemo(
    () => [...schedules].sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start)),
    [schedules]
  );

  return (
    <div className="page-shell">
      <header className="hero-bar">
        <div>
          <p>Gym Schedule Manager</p>
          <h1>Plan your next workout</h1>
        </div>
        <div className="tab-nav">
          <button className={`tab-btn ${activeTab === 'schedule' ? 'active' : ''}`} onClick={() => setActiveTab('schedule')}>
            Schedule
          </button>
          <button className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => setActiveTab('stats')}>
            Stats
          </button>
        </div>
      </header>

      <main className="content-grid">
        {activeTab === 'schedule' && (
          <>
            <section className="panel form-panel">
              <div className="panel-header">
                <h2>{editingId ? 'Edit workout' : 'New workout'}</h2>
              </div>

              <form className="form-stack" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    Date
                    <input type="date" value={form.date} onChange={handleChange('date')} required />
                  </label>
                  <label>
                    Start time
                    <input type="time" value={form.start} onChange={handleChange('start')} required />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    End time
                    <input type="time" value={form.end} onChange={handleChange('end')} required />
                  </label>
                  <label>
                    Intensity
                    <select value={form.intensity} onChange={handleChange('intensity')}>
                      {intensityLevels.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label>
                  Session title
                  <input type="text" value={form.title} onChange={handleChange('title')} placeholder="Chest day, HIIT, Mobility" required />
                </label>

                <div className="form-row">
                  <label>
                    Muscle Group
                    <select value={form.muscle_group} onChange={handleChange('muscle_group')}>
                      <option value="">Select muscle group</option>
                      {muscleGroups.map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Exercise Type
                    <select value={form.exercise_type} onChange={handleChange('exercise_type')}>
                      <option value="">Select exercise type</option>
                      {exerciseTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label>
                  Estimated Calories
                  <input type="number" value={form.estimated_calories} onChange={handleChange('estimated_calories')} placeholder="e.g., 300" />
                </label>

                <label>
                  Notes
                  <textarea value={form.notes} onChange={handleChange('notes')} rows={3} placeholder="Bench press, mobility drills, water breaks" />
                </label>

                {error && <div className="toast error">{error}</div>}
                <div className="actions-row">
                  <button type="submit" className="primary" disabled={loading}>
                    {editingId ? 'Update workout' : 'Save workout'}
                  </button>
                  {editingId && (
                    <button type="button" className="ghost" onClick={resetForm}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="panel list-panel">
              <div className="panel-header">
                <div>
                  <h2>Scheduled workouts</h2>
                  <p className="meta">{sortedSchedules.length} sessions planned</p>
                </div>
                <button className="ghost" onClick={handleExport}>
                  Export
                </button>
              </div>

              <div className="filter-stack">
                <input
                  type="text"
                  placeholder="Search workouts..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="filter-input"
                />
                <select value={filters.muscle_group} onChange={(e) => setFilters({ ...filters, muscle_group: e.target.value })} className="filter-select">
                  <option value="">All muscle groups</option>
                  {muscleGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
                <select value={filters.exercise_type} onChange={(e) => setFilters({ ...filters, exercise_type: e.target.value })} className="filter-select">
                  <option value="">All exercise types</option>
                  {exerciseTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <select value={filters.completed} onChange={(e) => setFilters({ ...filters, completed: e.target.value })} className="filter-select">
                  <option value="">All status</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
              </div>

              {loading && <div className="toast notice">Loading...</div>}
              {!loading && sortedSchedules.length === 0 && <div className="empty-state">No workouts found. Add your first session.</div>}

              <div className="schedule-grid">
                {sortedSchedules.map((item) => (
                  <ScheduleCard key={item.id} item={item} onEdit={handleEdit} onToggleComplete={handleToggleComplete} onDelete={handleDelete} />
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'stats' && (
          <section className="panel stats-panel">
            <div className="panel-header">
              <h2>Workout Statistics</h2>
            </div>
            <StatsPanel schedules={schedules} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
