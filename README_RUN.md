# 🚀 How to Run the Colab Workspace Project

## Quick Start - 3 Simple Ways

---

## 🎯 Method 1: One-Click Startup (Easiest)

### Just Double-Click!

1. **Navigate to project folder:**
   ```
   c:\Users\ekru6\Colab_Workspace\
   ```

2. **Double-click:**
   ```
   start-project.ps1
   ```

3. **That's it!** The script will:
   - ✅ Check all prerequisites
   - ✅ Start Docker services
   - ✅ Start frontend server
   - ✅ Open in your browser

4. **Access the app:**
   ```
   http://localhost:5173
   ```

### To Stop:

1. **Double-click:**
   ```
   stop-project.ps1
   ```

---

## 🛠️ Method 2: Manual PowerShell Commands

### Step-by-Step:

```powershell
# 1. Navigate to project
cd c:\Users\ekru6\Colab_Workspace

# 2. Start Docker services
docker compose up -d

# 3. Wait for services to start
Start-Sleep -Seconds 30

# 4. Check if running
docker compose ps

# 5. In a NEW terminal, start frontend
cd c:\Users\ekru6\Colab_Workspace\frontend\web
npm run dev
```

### Access Points:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000

### To Stop:
```powershell
# Stop Docker services
docker compose down

# Stop frontend: Press Ctrl+C in terminal
```

---

## 🖥️ Method 3: Use Two Terminals

### Terminal 1 (Backend):
```powershell
cd c:\Users\ekru6\Colab_Workspace
docker compose up
# Leave this running
```

### Terminal 2 (Frontend):
```powershell
cd c:\Users\ekru6\Colab_Workspace\frontend\web
npm run dev
# Leave this running
```

### Browser:
```
Navigate to: http://localhost:5173
```

---

## ✅ Quick Validation

After starting, verify everything works:

### 1. Check Docker Services
```powershell
docker compose ps
```
**Expected:** All services show as "running"

### 2. Check Backend API
```powershell
curl http://localhost:8000/health/
```
**Expected:** `{"status": "ok"}`

### 3. Check Frontend
- Open browser: http://localhost:5173
- **Expected:** Login page appears
- **Expected:** No console errors

### 4. Test Features
1. ✅ Login page loads
2. ✅ Can create workspace
3. ✅ Can switch workspaces
4. ✅ Toast notifications appear

---

## 📋 Prerequisites Checklist

Before running, ensure you have:

- [x] **Docker Desktop** - Download from [docker.com](https://www.docker.com/products/docker-desktop)
- [x] **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
- [x] **Git** - Should be installed
- [x] **PowerShell** - Already available on Windows

### Verify Installation:
```powershell
docker --version          # Should show version 20+
node --version            # Should show v18+
npm --version             # Should show version 9+
git --version             # Should show version 2+
```

---

## 🎮 What Happens When You Run

### Docker Services Started:
| Service | Port | Description |
|---------|------|-------------|
| **workspace-service** | 8000 | Main workspace API |
| **user-service** | 8001 | User authentication |
| **chat-service** | 8002 | Chat functionality |
| **collaboration-service** | 8003 | Real-time collaboration |
| **media-service** | 8004 | Media handling |
| **notification-service** | 8005 | Notifications |
| **gateway** | 8081 | API Gateway |
| **postgres** | 5432 | Databases (6x) |
| **redis** | 6379 | Cache & messaging |
| **elasticsearch** | 9200 | Search |

### Frontend Started:
| Service | Port | Description |
|---------|------|-------------|
| **React App** | 5173 | Frontend application |

---

## 🧪 Testing Your Implementation

Once running, test the features:

### Quick Test (5 minutes)
1. **Go to:** http://localhost:5173/login
2. **Try:** Empty form → See validation
3. **Try:** Create account (if needed)
4. **Login:** Enter credentials → See success toast
5. **Create:** New workspace → See success
6. **Switch:** Click workspace → See navigation

### Full Test
Follow the comprehensive guide:
```
docs\TESTING_CHECKLIST.md
```

---

## 🛠️ Troubleshooting

### Issue: Docker won't start

**Solution 1:** Restart Docker Desktop
```powershell
# Close Docker Desktop completely
# Wait 10 seconds
# Open Docker Desktop
# Wait for it to show "running"
```

**Solution 2:** Check Resources
```
Docker Desktop → Settings → Resources
- Memory: At least 4GB
- CPU: At least 2 cores
```

**Solution 3:** Clean Docker
```powershell
docker compose down -v
docker system prune -a
docker compose up -d
```

### Issue: Port already in use

**Find what's using the port:**
```powershell
# Check port 8000
netstat -ano | findstr :8000

# Stop the process
Stop-Process -Id <PID> -Force
```

### Issue: Frontend won't start

**Solution:**
```powershell
# Reinstall dependencies
cd frontend\web
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

### Issue: Can't connect to backend

**Check:**
1. Is Docker running? `docker compose ps`
2. Is backend service running? `docker logs workspace-service`
3. Is .env file correct?
   ```
   frontend\web\.env should contain:
   VITE_API_URL=http://localhost:8000
   ```

### Issue: Database connection errors

**Solution:**
```powershell
# Wait longer for database to start
docker compose down
docker compose up -d
Start-Sleep -Seconds 60

# Then restart services
docker compose restart workspace-service
```

---

## 📊 Service Status Commands

### Check Everything
```powershell
# See all running containers
docker compose ps

# See all container logs
docker compose logs

# See specific service logs
docker compose logs -f workspace-service

# See container resource usage
docker stats
```

### Restart Services
```powershell
# Restart all services
docker compose restart

# Restart specific service
docker compose restart workspace-service

# Rebuild and restart
docker compose up -d --build
```

---

## 🔧 Useful Commands

### Docker Compose
```powershell
# Start services
docker compose up -d

# Stop services
docker compose down

# View logs (follow)
docker compose logs -f

# View logs (specific service)
docker compose logs workspace-service

# Restart service
docker compose restart workspace-service

# Check status
docker compose ps

# Clean everything
docker compose down -v
```

### Frontend
```powershell
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview build
npm run preview
```

### Database
```powershell
# Access database
docker exec -it workspace-db psql -U root -d collaboration_workspace

# Run migrations
docker exec -it workspace-service python manage.py migrate

# Create superuser
docker exec -it workspace-service python manage.py createsuperuser
```

---

## 📸 Screenshots of Success

You'll know it's working when you see:

### 1. Terminal Output
```
✓ workspace-service   running   0.0.0.0:8000->8000/tcp
✓ user-service        running   0.0.0.0:8001->8000/tcp
✓ workspace-db        running   5432/tcp
✓ redis               running   0.0.0.0:6379->6379/tcp
```

### 2. Browser
- Login page at http://localhost:5173
- No console errors
- Beautiful UI

### 3. API Response
```bash
curl http://localhost:8000/health/
# Returns: {"status": "ok"}
```

---

## 🎯 Next Steps After Running

1. **Create Test User:**
   ```powershell
   docker exec -it user-service python manage.py createsuperuser
   ```

2. **Login to App:**
   - Go to http://localhost:5173
   - Enter credentials
   - See workspace list

3. **Test Features:**
   - Create workspace ✅
   - Switch workspace ✅
   - See loading states ✅
   - See success toasts ✅

4. **Follow Testing Guide:**
   - See `docs\TESTING_CHECKLIST.md`
   - Execute all 48 test cases
   - Capture screenshots

---

## 💡 Tips

### Speed Up Startup
```powershell
# Keep Docker Desktop always running
# Don't close it between sessions

# Frontend dependencies persist
# No need to npm install every time

# Docker images are cached
# First build is slow, subsequent builds are fast
```

### Development Workflow
```powershell
# 1. Start once
.\start-project.ps1

# 2. Code changes in VSCode
# Frontend: Auto-reloads
# Backend: May need restart

# 3. Stop at end of day
.\stop-project.ps1
```

### Hot Reload
- **Frontend:** Changes auto-reload (Vite)
- **Backend:** Restart service: `docker compose restart workspace-service`

---

## 🚀 Production Deployment

For production deployment:

1. **Build Frontend:**
   ```powershell
   cd frontend\web
   npm run build
   ```

2. **Configure Environment:**
   - Update `VITE_API_URL` to production URL
   - Set Django `DEBUG=False`
   - Configure proper secrets

3. **Use Production Docker Compose:**
   ```powershell
   docker compose -f docker-compose.prod.yml up -d
   ```

---

## 📞 Get Help

### If Something Goes Wrong

1. **Check the logs:**
   ```powershell
   docker compose logs -f workspace-service
   ```

2. **Restart everything:**
   ```powershell
   docker compose down -v
   docker compose up -d
   ```

3. **Check documentation:**
   - `docs\FRONTEND_IMPLEMENTATION.md` - Implementation details
   - `docs\QUICK_START_GUIDE.md` - Quick start
   - `RUN_PROJECT_GUIDE.md` - Detailed run guide

4. **Common issues:**
   - See troubleshooting section above
   - Check GitHub issues
   - Ask team members

---

## ✅ Success Checklist

Your project is running successfully when:

- [x] Docker Desktop is running
- [x] `docker compose ps` shows all services "running"
- [x] http://localhost:8000/health/ returns `{"status": "ok"}`
- [x] http://localhost:5173 shows login page
- [x] Browser console has no errors
- [x] You can login
- [x] You can create workspace
- [x] You can switch workspace
- [x] Toast notifications work

---

## 🎉 You're Ready!

**Everything is set up and ready to go!**

Just run:
```powershell
.\start-project.ps1
```

And start testing your implementation! 🚀

---

**Happy Testing!** 🎊

---

_Last Updated: December 2024_  
_Author: Ekram Tofik_  
_Status: Ready for Use_
