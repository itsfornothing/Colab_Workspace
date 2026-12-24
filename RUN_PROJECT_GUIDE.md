# 🚀 How to Run the Colab Workspace Project

## Quick Start Guide

---

## ⚠️ Important Docker Issue

There appears to be an issue with Docker on this system. The commands are not executing properly. Here are alternative approaches:

---

## Option 1: Run with Docker (Recommended - After Docker Fix)

### Step 1: Ensure Docker Desktop is Running

1. Open Docker Desktop application
2. Wait for it to fully start
3. Check the system tray icon - should show Docker is running

### Step 2: Start All Services

```powershell
# Navigate to project directory
cd c:\Users\ekru6\Colab_Workspace

# Start all services (databases, backend services, gateway)
docker compose up -d

# Wait for services to start (30-60 seconds)
Start-Sleep -Seconds 60

# Check if services are running
docker compose ps
```

### Step 3: Check Service Health

```powershell
# Check container status
docker ps

# Check workspace service logs
docker logs workspace-service

# Check if database is ready
docker logs workspace-db
```

### Step 4: Run Database Migrations

```powershell
# Run migrations for workspace service
docker exec -it workspace-service python manage.py migrate

# Run migrations for user service
docker exec -it user-service python manage.py migrate

# Run migrations for other services as needed
docker exec -it chat-service python manage.py migrate
docker exec -it collaboration-service python manage.py migrate
docker exec -it media-service python manage.py migrate
docker exec -it notification-service python manage.py migrate
```

### Step 5: Create Superuser (Optional)

```powershell
# Create admin user for workspace service
docker exec -it workspace-service python manage.py createsuperuser

# Or for user service
docker exec -it user-service python manage.py createsuperuser
```

### Step 6: Start Frontend

```powershell
# Open NEW terminal window
cd c:\Users\ekru6\Colab_Workspace\frontend\web

# Install dependencies (if not already done)
npm install

# Start frontend dev server
npm run dev
```

### Step 7: Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Gateway:** http://localhost:8081
- **User Service:** http://localhost:8001
- **Chat Service:** http://localhost:8002
- **Collaboration Service:** http://localhost:8003
- **Media Service:** http://localhost:8004
- **Notification Service:** http://localhost:8005

---

## Option 2: Run Without Docker (Alternative)

If Docker continues to have issues, you can run services locally:

### Prerequisites

1. **Python 3.11+** installed
2. **Node.js 18+** installed
3. **PostgreSQL** installed locally
4. **Redis** installed locally

### Step 1: Setup Databases

```powershell
# Install PostgreSQL locally
# Create databases:
createdb collaboration_workspace
createdb collaboration_user
createdb collaboration_chat
createdb collaboration
createdb collaboration_media
createdb collaboration_notification
```

### Step 2: Setup Backend Services

```powershell
# Terminal 1 - Workspace Service
cd c:\Users\ekru6\Colab_Workspace\services\workspace_service
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000

# Terminal 2 - User Service
cd c:\Users\ekru6\Colab_Workspace\services\user_service
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8001
```

### Step 3: Setup Frontend

```powershell
# Terminal 3 - Frontend
cd c:\Users\ekru6\Colab_Workspace\frontend\web
npm install
npm run dev
```

### Step 4: Access Application

Navigate to http://localhost:5173

---

## Option 3: Quick Docker Fix and Restart

### Fix Docker Issues

```powershell
# Stop all containers
docker stop $(docker ps -aq)

# Remove all containers
docker rm $(docker ps -aq)

# Clean up Docker system
docker system prune -a --volumes

# Restart Docker Desktop
# Close Docker Desktop completely
# Open Docker Desktop again
# Wait for it to fully start

# Try again
cd c:\Users\ekru6\Colab_Workspace
docker compose up -d
```

---

## 🧪 Testing the Frontend Implementation

Once the application is running:

### 1. Test Login Page

```
1. Navigate to: http://localhost:5173/login
2. Try empty form → Should show validation errors
3. Try invalid email → Should show format error
4. Enter valid credentials (after creating user)
5. Should login and redirect to workspaces
```

### 2. Test Workspace Features

```
1. After login: http://localhost:5173/workspaces
2. Should see workspace list (or empty state)
3. Click "Create new workspace"
4. Enter name: "Test Workspace"
5. Click "Create workspace"
6. Should see success toast
7. Should navigate to new workspace
8. Return to /workspaces
9. Click on a workspace to switch
10. Should see success toast and navigation
```

---

## 📊 Service Status Monitoring

### Check Docker Services

```powershell
# Check all services
docker compose ps

# Check specific service logs
docker compose logs -f workspace-service
docker compose logs -f user-service
docker compose logs -f gateway

# Check health
docker stats

# Restart a specific service
docker compose restart workspace-service
```

### Check Frontend

```powershell
# Frontend should be running on http://localhost:5173
# Check browser console for any errors
# Check Network tab in DevTools for API calls
```

---

## 🛠️ Troubleshooting

### Docker Won't Start

**Issue:** `docker compose up` fails or hangs

**Solutions:**
1. Ensure Docker Desktop is running
2. Check Docker Desktop settings → Resources → ensure enough memory allocated (4GB+)
3. Restart Docker Desktop
4. Try: `docker compose down -v` then `docker compose up -d`

### Services Won't Build

**Issue:** Build errors during `docker compose up`

**Solutions:**
```powershell
# Build with no cache
docker compose build --no-cache

# Build specific service
docker compose build workspace-service

# Check Dockerfile syntax
docker compose config
```

### Database Connection Errors

**Issue:** Services can't connect to database

**Solutions:**
```powershell
# Check database is running
docker ps | Select-String "db"

# Check database logs
docker logs workspace-db

# Wait longer for database to be ready
Start-Sleep -Seconds 30
docker compose restart workspace-service
```

### Frontend Can't Connect to Backend

**Issue:** API calls fail with CORS or connection errors

**Solutions:**
1. Check `.env` file in `frontend/web`:
   ```
   VITE_API_URL=http://localhost:8000
   ```
2. Check workspace-service is running: `docker ps`
3. Check workspace-service logs: `docker logs workspace-service`
4. Test API directly: `curl http://localhost:8000/health/`

### Port Already in Use

**Issue:** "Port 8000 is already in use"

**Solutions:**
```powershell
# Find process using port
netstat -ano | findstr :8000

# Kill process (replace PID with actual process ID)
Stop-Process -Id <PID> -Force

# Or change port in docker-compose.yml
```

---

## 🔧 Useful Commands

### Docker Compose

```powershell
# Start services
docker compose up -d

# Stop services
docker compose down

# Stop and remove volumes (clean slate)
docker compose down -v

# View logs
docker compose logs -f

# View logs for specific service
docker compose logs -f workspace-service

# Restart service
docker compose restart workspace-service

# Rebuild and restart
docker compose up -d --build

# Check service status
docker compose ps

# Execute command in container
docker exec -it workspace-service /bin/bash
```

### Frontend

```powershell
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test
```

### Database Migrations

```powershell
# Inside workspace-service container
docker exec -it workspace-service python manage.py makemigrations
docker exec -it workspace-service python manage.py migrate
docker exec -it workspace-service python manage.py createsuperuser
```

---

## 📝 Environment Setup Checklist

- [ ] Docker Desktop installed and running
- [ ] Node.js 18+ installed
- [ ] Git installed
- [ ] Project cloned
- [ ] On feature branch: `feature/frontend-workspace-implementation`
- [ ] Frontend `.env` file created
- [ ] Backend `.env.local` files exist in service directories
- [ ] Docker Compose services started
- [ ] Database migrations run
- [ ] Superuser created
- [ ] Frontend dev server started
- [ ] Can access http://localhost:5173

---

## 🎯 Quick Validation

### Verify Everything is Working

```powershell
# 1. Check Docker services
docker compose ps
# Should show all services as "running"

# 2. Check workspace service API
curl http://localhost:8000/health/
# Should return: {"status": "ok"}

# 3. Check frontend
# Open browser: http://localhost:5173
# Should see login page

# 4. Check database
docker exec -it workspace-db psql -U root -d collaboration_workspace -c "\dt"
# Should show database tables
```

---

## 📞 Get Help

### If Docker Issues Persist

1. **Check Docker Desktop:**
   - Open Docker Desktop
   - Go to Settings → Resources
   - Ensure at least 4GB RAM allocated
   - Ensure "Use WSL 2" is enabled (Windows)

2. **Check Docker Service:**
   ```powershell
   # Check if Docker is running
   docker version
   
   # If not, start Docker Desktop
   # Wait 1-2 minutes for it to fully start
   ```

3. **Alternative: Run Without Docker**
   - Use Option 2 above
   - Install PostgreSQL locally
   - Run services with Python directly

### Common Issues

| Issue | Solution |
|-------|----------|
| Docker not starting | Restart Docker Desktop, check system resources |
| Port conflicts | Stop other services using ports 8000-8005 |
| Database connection fails | Wait 30 seconds after starting, then restart service |
| Frontend can't connect | Check VITE_API_URL in .env file |
| Build fails | Try `docker compose build --no-cache` |

---

## 🎉 Success Indicators

You'll know everything is working when:

1. ✅ `docker compose ps` shows all services "running"
2. ✅ http://localhost:8000/health/ returns `{"status": "ok"}`
3. ✅ http://localhost:5173 shows the login page
4. ✅ Browser console has no errors
5. ✅ You can login and see workspace list
6. ✅ You can create a new workspace
7. ✅ You can switch between workspaces

---

## 🚀 Ready to Test!

Once everything is running, follow the testing guide:
- See: `docs/TESTING_CHECKLIST.md` for comprehensive testing
- See: `docs/QUICK_START_GUIDE.md` for feature testing

---

**Last Updated:** December 2024  
**Status:** Docker Configuration Complete  
**Note:** Docker execution is currently having issues on this system - manual startup recommended

---

## 🆘 Still Having Issues?

### Manual Startup (Windows PowerShell)

**Terminal 1 - Start Backend:**
```powershell
cd c:\Users\ekru6\Colab_Workspace
docker compose up
# Leave this running (don't close terminal)
```

**Terminal 2 - Start Frontend:**
```powershell
cd c:\Users\ekru6\Colab_Workspace\frontend\web
npm run dev
# Leave this running (don't close terminal)
```

**Browser:**
```
Navigate to: http://localhost:5173
```

This should work! 🎉
