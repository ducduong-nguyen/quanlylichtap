# Gym Schedule Manager 💪

Advanced gym workout planning app with comprehensive scheduling, tracking, and statistics features. Built with React, Node.js, Express, and PostgreSQL - fully Dockerized.

## ✨ Features

### Core Functionality
- ✅ Create, edit, and delete workout sessions
- 📅 Schedule workouts with specific dates and times
- 📝 Add detailed notes and exercises for each session
- 🔄 Persistent data storage with PostgreSQL
- 📱 Responsive dark-themed UI

### Advanced Tracking
- 💪 **Muscle Group Selection** - Track targeted muscles (Chest, Back, Legs, Shoulders, Arms, Core, Cardio, Flexibility)
- 🏋️ **Exercise Types** - Categorize workouts (Strength, Cardio, Flexibility, Mobility, HIIT, Stretching)
- 🔥 **Intensity Levels** - Set workout intensity (Low, Medium, High)
- 🔥 **Estimated Calories** - Log estimated calories burned per session
- ✓ **Completion Tracking** - Mark workouts as completed

### Smart Features
- 🔍 **Search & Filter** - Find workouts by title, notes, muscle group, or exercise type
- 📊 **Statistics Dashboard** - View workout statistics and breakdowns
- 💾 **Export Data** - Download workout schedules as JSON
- 📈 **Completion Status** - Track completed vs pending workouts
- 🎯 **Muscle Group Stats** - See which muscles you're training most

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Port 3000 (frontend) and 5000 (backend) available

### Run Application
```bash
cd d:\quanlylichtap
docker compose up --build
```

Open `http://localhost:3000` in your browser.

## 📋 Project Structure

```
quanlylichtap/
├── frontend/              # React SPA
│   ├── src/
│   │   ├── App.js        # Main app component with all features
│   │   ├── styles.css    # Modern dark theme CSS
│   │   └── index.js      # Entry point
│   ├── package.json
│   └── Dockerfile
├── backend/               # Express API
│   ├── index.js          # Server setup
│   ├── db.js             # PostgreSQL connection
│   ├── routes/
│   │   └── schedules.js  # CRUD endpoints with filtering
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml     # Services orchestration
└── README.md             # This file
```

## 🔌 API Reference

### Get Schedules
```http
GET /api/schedules
```
Query parameters:
- `muscle_group`: Filter by muscle group
- `exercise_type`: Filter by exercise type  
- `completed`: true/false - filter by completion status
- `search`: Search in title and notes

**Example:**
```
GET /api/schedules?muscle_group=Chest&intensity=High&search=bench
```

### Create Schedule
```http
POST /api/schedules
Content-Type: application/json

{
  "date": "2026-06-24",
  "start": "07:00",
  "end": "08:00",
  "title": "Chest Day",
  "notes": "Bench press, incline press, cable flies",
  "muscle_group": "Chest",
  "exercise_type": "Strength",
  "intensity": "High",
  "estimated_calories": 300
}
```

### Update Schedule
```http
PUT /api/schedules/:id
Content-Type: application/json

{ ... same fields as create ... }
```

### Delete Schedule
```http
DELETE /api/schedules/:id
```

## 🗄️ Database Schema

**PostgreSQL Table:** `schedules`

| Column | Type | Description |
|--------|------|-------------|
| id | TEXT PRIMARY KEY | Unique identifier |
| date | DATE | Workout date |
| start_time | TIME | Session start time |
| end_time | TIME | Session end time |
| title | TEXT | Workout name |
| notes | TEXT | Exercise details and notes |
| muscle_group | VARCHAR(50) | Target muscle group |
| exercise_type | VARCHAR(50) | Type of exercise |
| intensity | VARCHAR(20) | Intensity level (Low/Medium/High) |
| estimated_calories | INTEGER | Calories estimate |
| completed | BOOLEAN | Completion status |
| actual_calories | INTEGER | Actual calories (optional) |
| created_at | TIMESTAMP | Creation timestamp |

**Database Config (Development):**
- Host: `db` (container) or `localhost:5432`
- User: `postgres`
- Password: `postgres`
- Database: `gym_schedule`

## 🛠️ Technologies

| Category | Tech |
|----------|------|
| **Frontend** | React 18.2, Axios, CSS Grid, Modern Dark UI |
| **Backend** | Node.js, Express 4.18, Morgan |
| **Database** | PostgreSQL 15-alpine |
| **Infrastructure** | Docker, Docker Compose |

## 💻 Development

### Local Development (Without Docker)

**Backend:**
```bash
cd backend
npm install
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/gym_schedule npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

### Environment Variables

**Backend (.env or docker-compose):**
- `NODE_ENV` - development/production
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 5000)

**Frontend (.env or docker-compose):**
- `REACT_APP_API_URL` - API base URL (default: /api)
- `CHOKIDAR_USEPOLLING` - Enable file polling for Docker (true)

## 📊 UI Features

### Main Views
- **Schedule Tab** - Workout form and list with real-time updates
- **Stats Tab** - Dashboard with completion rate, calories, and muscle breakdown

### Smart UI Elements
- Badge system for quick status visualization
- Color-coded intensity indicators (green/yellow/red)
- Duration calculation in hours
- Completed workout opacity effect
- Export functionality for data backup

## 🔄 Workflow Example

1. **Create Workout:**
   - Fill form with date, time, title, muscle group, intensity, and calories
   - Save to database

2. **Track Progress:**
   - View all scheduled workouts in the list
   - See badges for muscle groups and intensity

3. **Complete Workout:**
   - Click ✓ button to mark as complete
   - Completed workouts show with reduced opacity

4. **Analyze:**
   - Switch to Stats tab
   - See completion rate and muscle group breakdown

5. **Export:**
   - Click Export button to download JSON backup
   - Useful for records or migration

## 📈 Statistics Available

- **Total Sessions** - Count of all scheduled workouts
- **Completed** - Number of completed vs total sessions
- **Total Calories** - Sum of estimated calories across all workouts
- **Top Muscle Group** - Most frequently trained muscle group

## 🐳 Docker Commands

```bash
# Start services
docker compose up -d --build

# Stop services
docker compose down

# Remove volumes (reset database)
docker compose down -v

# View logs
docker compose logs -f

# Execute backend shell
docker compose exec backend sh

# Execute database shell
docker compose exec db psql -U postgres -d gym_schedule
```

## 🎨 Customization

### Add New Muscle Groups
Edit `frontend/src/App.js`:
```javascript
const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio', 'Flexibility', 'Your Group Here'];
```

### Modify Colors
Edit `frontend/src/styles.css` CSS variables:
```css
:root {
  --accent: #38bdf8;        /* Primary accent color */
  --danger: #fb7185;        /* Danger/delete color */
  --bg: #0f172a;           /* Background */
}
```

## 🚀 Production Deployment

For production deployment:

1. **Build production images:**
   ```bash
   docker compose -f docker-compose.yml build
   ```

2. **Use environment files:**
   - Create `.env.production`
   - Set secure DATABASE_URL
   - Change POSTGRES_PASSWORD

3. **Use reverse proxy:**
   - Place Nginx in front
   - Enable HTTPS

4. **Database backup:**
   - Regular PostgreSQL backups
   - Export JSON regularly

## 📝 Notes

- Data is stored persistently in PostgreSQL
- Database volume survives container restarts
- All timestamps use server timezone
- Export downloads to browser's download folder
- Filters apply in real-time

## 🐛 Troubleshooting

**Backend connection failed:**
- Ensure database service started
- Check `docker compose logs db`

**Frontend can't reach backend:**
- Verify proxy setting in `package.json`
- Check network connectivity
- Inspect browser console for CORS errors

**Database reset:**
- Run `docker compose down -v` to remove volumes
- Restart with `docker compose up --build`

## 📄 License

MIT License - Feel free to use and modify

---

**Start your gym journey with Gym Schedule Manager today! 💪**

