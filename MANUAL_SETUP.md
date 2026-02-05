# Manual Setup Guide

This guide covers everything you need to set up manually to get your radio streaming website running.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js** (v18 or v20) installed
- [ ] **PostgreSQL** (v14+) installed and running
- [ ] **npm** or **pnpm** package manager
- [ ] **Git** (optional, for version control)
- [ ] **Icecast** (optional, for streaming - can be set up later)

---

## 1. PostgreSQL Database Setup

### Step 1.1: Install PostgreSQL

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

**Check if running:**
```bash
sudo systemctl status postgresql
```

### Step 1.2: Create Database and User

**Access PostgreSQL:**
```bash
sudo -u postgres psql
```

**Create database and user:**
```sql
-- Create user
CREATE USER radio_user WITH PASSWORD 'your_secure_password';

-- Grant CREATEDB permission (REQUIRED for Prisma migrations)
ALTER USER radio_user CREATEDB;

-- Create database
CREATE DATABASE radio_db;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE radio_db TO radio_user;

-- Grant schema privileges (PostgreSQL 15+)
\c radio_db
GRANT ALL ON SCHEMA public TO radio_user;

-- Exit
\q
```

### Step 1.3: Test Connection

```bash
psql -U radio_user -d radio_db -h localhost
# Enter password when prompted
# If successful, you'll see: radio_db=>
```

---

## 2. Backend Setup

### Step 2.1: Navigate to Backend Directory

```bash
cd /home/cyber/Documents/Rodja/radio-backend
```

### Step 2.2: Install Dependencies

```bash
npm install
```

**Expected output:**
- Should install ~50-60 packages
- May show some warnings (usually safe to ignore)
- Should complete without errors

### Step 2.3: Configure Environment Variables

**Create `.env` file:**
```bash
cp .env.example .env
```

**Edit `.env` file:**
```bash
nano .env
# or
code .env
```

**Required configuration:**
```env
# Server Configuration
NODE_ENV=development
PORT=4000
API_PREFIX=/api

# Database Configuration
# IMPORTANT: Replace with your actual credentials
DATABASE_URL=postgresql://radio_user:your_secure_password@localhost:5432/radio_db

# Icecast Configuration (optional for now)
ICECAST_URL=http://localhost:8000
ICECAST_ADMIN_USER=admin
ICECAST_ADMIN_PASSWORD=hackme
ICECAST_MOUNT_POINT=/stream

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Admin Credentials (for future use)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change_this_password
```

**⚠️ IMPORTANT:** Replace these values:
- `your_secure_password` - Your PostgreSQL password
- `radio_user` - Your PostgreSQL username (if different)
- `radio_db` - Your database name (if different)

### Step 2.4: Generate Prisma Client

```bash
npm run prisma:generate
```

**Expected output:**
```
✔ Generated Prisma Client
```

### Step 2.5: Run Database Migrations

```bash
npm run prisma:migrate
```

**When prompted:**
- Enter migration name: `initial_setup`

**Expected output:**
```
✔ Migration created successfully
✔ Applied migration
```

### Step 2.6: Seed Database with Sample Data

```bash
npm run prisma:seed
```

**Expected output:**
```
🌱 Starting database seed...
✅ Created 3 news articles
✅ Created 5 programs
✅ Created 5 rate cards
✅ Created 3 metadata history records
🎉 Database seeding completed successfully!
```

### Step 2.7: Start Backend Server

```bash
npm run dev
```

**Expected output:**
```
✅ Database connected successfully
🚀 Server running on port 4000
📡 API available at http://localhost:4000/api
🏥 Health check: http://localhost:4000/api/health
🎵 Environment: development
```

**Keep this terminal open!**

### Step 2.8: Test Backend API

**Open a new terminal and test:**
```bash
# Test health endpoint
curl http://localhost:4000/api/health

# Test news endpoint
curl http://localhost:4000/api/news

# Test programs endpoint
curl http://localhost:4000/api/programs
```

**Expected:** JSON responses with data

---

## 3. Frontend Setup

### Step 3.1: Navigate to Frontend Directory

**Open a NEW terminal:**
```bash
cd /home/cyber/Documents/Rodja/radio-frontend
```

### Step 3.2: Install Dependencies

**You already did this! But if needed:**
```bash
npm install
```

### Step 3.3: Configure Environment Variables

**Create `.env.local` file:**
```bash
cp .env.local.example .env.local
```

**Edit `.env.local` file:**
```bash
nano .env.local
# or
code .env.local
```

**Configuration:**
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_STREAM_URL=http://localhost:8000/stream
NEXT_PUBLIC_SITE_NAME=Radio Station
```

**Note:** These values should work as-is for local development.

### Step 3.4: Start Frontend Server

```bash
npm run dev
```

**Expected output:**
```
  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

**Keep this terminal open!**

### Step 3.5: Test Frontend

**Open browser:**
```
http://localhost:3000
```

**You should see:**
- ✅ Home page with hero section
- ✅ Navigation menu
- ✅ Footer

**Test other pages:**
- http://localhost:3000/news
- http://localhost:3000/programs
- http://localhost:3000/rate-card
- http://localhost:3000/listen

---

## 4. Icecast Setup (Optional - For Live Streaming)

### Step 4.1: Install Icecast

**Ubuntu/Debian:**
```bash
sudo apt install icecast2
```

**During installation:**
- Hostname: `localhost`
- Source password: `hackme` (change this!)
- Relay password: `hackme` (change this!)
- Admin password: `hackme` (change this!)

### Step 4.2: Configure Icecast

**Edit configuration:**
```bash
sudo nano /etc/icecast2/icecast.xml
```

**Key settings to verify:**
```xml
<hostname>localhost</hostname>
<listen-socket>
    <port>8000</port>
</listen-socket>

<authentication>
    <source-password>hackme</source-password>
    <admin-user>admin</admin-user>
    <admin-password>hackme</admin-password>
</authentication>

<mount>
    <mount-name>/stream</mount-name>
</mount>
```

**Enable Icecast:**
```bash
sudo nano /etc/default/icecast2
```

Change:
```
ENABLE=true
```

### Step 4.3: Start Icecast

```bash
sudo systemctl start icecast2
sudo systemctl enable icecast2
```

**Check status:**
```bash
sudo systemctl status icecast2
```

**Test in browser:**
```
http://localhost:8000
```

You should see the Icecast admin page.

### Step 4.4: Configure Source Client (Optional)

To actually stream audio, you need a source client like:
- **BUTT** (Broadcast Using This Tool) - GUI
- **Mixxx** - DJ software
- **Liquidsoap** - Automated streaming

**For testing, you can skip this for now.**

---

## 5. Verification Checklist

### Backend Verification

- [ ] PostgreSQL is running
- [ ] Database `radio_db` exists
- [ ] Backend dependencies installed
- [ ] `.env` file configured
- [ ] Prisma client generated
- [ ] Migrations applied
- [ ] Database seeded
- [ ] Backend server running on port 4000
- [ ] Health check responds: `curl http://localhost:4000/api/health`
- [ ] News API responds: `curl http://localhost:4000/api/news`

### Frontend Verification

- [ ] Frontend dependencies installed
- [ ] `.env.local` file configured
- [ ] Frontend server running on port 3000
- [ ] Home page loads in browser
- [ ] News page shows articles
- [ ] Programs page shows schedule
- [ ] Rate card page shows packages
- [ ] Listen page shows player (may show offline without Icecast)

### Optional: Icecast Verification

- [ ] Icecast installed
- [ ] Icecast configured
- [ ] Icecast running on port 8000
- [ ] Admin page accessible

---

## 6. Common Issues & Solutions

### Issue: PostgreSQL Connection Failed

**Error:** `Connection refused` or `authentication failed`

**Solutions:**
1. Check PostgreSQL is running:
   ```bash
   sudo systemctl status postgresql
   ```

2. Verify credentials in `.env`:
   ```bash
   cat .env | grep DATABASE_URL
   ```

3. Test connection manually:
   ```bash
   psql -U radio_user -d radio_db -h localhost
   ```

4. Check PostgreSQL logs:
   ```bash
   sudo tail -f /var/log/postgresql/postgresql-*.log
   ```

### Issue: Port Already in Use

**Error:** `Port 4000 is already in use`

**Solutions:**
1. Find process using port:
   ```bash
   sudo lsof -i :4000
   ```

2. Kill the process:
   ```bash
   kill -9 <PID>
   ```

3. Or change port in `.env`:
   ```env
   PORT=4001
   ```

### Issue: Prisma Migration Failed

**Error:** `Migration failed to apply`

**Solutions:**
1. Reset database (⚠️ deletes all data):
   ```bash
   npm run prisma:migrate reset
   ```

2. Or manually drop and recreate:
   ```sql
   DROP DATABASE radio_db;
   CREATE DATABASE radio_db;
   GRANT ALL PRIVILEGES ON DATABASE radio_db TO radio_user;
   ```

3. Then run migrations again:
   ```bash
   npm run prisma:migrate
   ```

### Issue: Frontend Can't Connect to Backend

**Error:** Network error or CORS error

**Solutions:**
1. Verify backend is running:
   ```bash
   curl http://localhost:4000/api/health
   ```

2. Check `.env.local` has correct API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000/api
   ```

3. Verify CORS in backend `.env`:
   ```env
   CORS_ORIGIN=http://localhost:3000
   ```

4. Restart both servers

### Issue: Icecast Metadata Not Working

**Error:** `Failed to fetch Icecast metadata`

**Solutions:**
1. This is normal if Icecast is not running
2. The app will work without Icecast
3. The "Listen" page will show "Offline" status
4. Install Icecast when you're ready for streaming

---

## 7. Development Workflow

### Daily Development

**Terminal 1 - Backend:**
```bash
cd /home/cyber/Documents/Rodja/radio-backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd /home/cyber/Documents/Rodja/radio-frontend
npm run dev
```

**Terminal 3 - Database (optional):**
```bash
cd /home/cyber/Documents/Rodja/radio-backend
npm run prisma:studio
```

### Making Database Changes

1. Edit `prisma/schema.prisma`
2. Create migration:
   ```bash
   npx prisma migrate dev --name your_change_name
   ```
3. Prisma client auto-regenerates

### Adding Sample Data

Edit `prisma/seed.ts` and run:
```bash
npm run prisma:seed
```

---

## 8. Production Deployment (Future)

When ready for production, you'll need to:

1. **Set up production database**
   - Use managed PostgreSQL (AWS RDS, DigitalOcean, etc.)
   - Update `DATABASE_URL` in production

2. **Deploy backend**
   - Use PM2, Docker, or platform like Railway/Render
   - Set `NODE_ENV=production`
   - Run `npm run build` first

3. **Deploy frontend**
   - Use Vercel, Netlify, or self-host
   - Set production environment variables
   - Run `npm run build`

4. **Set up Icecast**
   - Use dedicated streaming server
   - Configure SSL/HTTPS
   - Set up CDN for stream distribution

5. **Add authentication**
   - Implement JWT for admin endpoints
   - Add login/logout functionality
   - Protect POST/PUT/DELETE routes

---

## 9. Quick Reference

### Backend Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run prisma:generate  # Generate Prisma client
npm run prisma:migrate   # Run migrations
npm run prisma:seed      # Seed database
npm run prisma:studio    # Open database GUI
```

### Frontend Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
```

### Database Commands
```bash
# Connect to database
psql -U radio_user -d radio_db -h localhost

# Backup database
pg_dump -U radio_user radio_db > backup.sql

# Restore database
psql -U radio_user radio_db < backup.sql

# View tables
\dt

# Describe table
\d news
```

---

## 10. What You DON'T Need to Set Up Manually

The following are already configured in the code:

✅ **Backend:**
- Express server configuration
- API routes and endpoints
- Prisma schema and models
- Controllers and services
- Middleware (CORS, error handling, logging)
- Icecast integration

✅ **Frontend:**
- Next.js configuration
- All pages and components
- API client functions
- Custom hooks
- Tailwind CSS styling
- Routing

✅ **Database:**
- Schema definition
- Indexes
- Relations
- Seed data

---

## 11. Support & Resources

### Documentation Files
- Main README: `/home/cyber/Documents/Rodja/README.md`
- Backend README: `/home/cyber/Documents/Rodja/radio-backend/README.md`
- Frontend README: `/home/cyber/Documents/Rodja/radio-frontend/README.md`
- API Spec: `/home/cyber/Documents/Rodja/radio-backend/API_SPECIFICATION.md`
- Schema Docs: `/home/cyber/Documents/Rodja/radio-backend/SCHEMA_DOCUMENTATION.md`
- Architecture: In artifacts folder

### External Resources
- Prisma Docs: https://www.prisma.io/docs
- Next.js Docs: https://nextjs.org/docs
- Express Docs: https://expressjs.com
- Icecast Docs: https://icecast.org/docs

---

## Summary

**Minimum required setup:**
1. ✅ Install PostgreSQL
2. ✅ Create database and user
3. ✅ Install backend dependencies (`npm install`)
4. ✅ Configure backend `.env` file
5. ✅ Run Prisma migrations
6. ✅ Seed database
7. ✅ Configure frontend `.env.local` file
8. ✅ Start both servers

**Optional:**
- Icecast (for live streaming)
- Prisma Studio (database GUI)

**Time estimate:** 15-30 minutes for full setup

---

Good luck! 🚀
