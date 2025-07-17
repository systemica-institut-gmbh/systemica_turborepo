# Complete Docker Setup - All Apps + Separate MongoDB Instances

This setup provides a complete Docker environment for all apps (frontend and backend) with separate MongoDB instances in the Turborepo.

## Quick Start

### Start All Services

```bash
# Start all apps and databases
docker-compose up -d

# Or use the script
chmod +x scripts/start-dbs.sh
./scripts/start-dbs.sh
```

### Access Your Apps

- **DIA Frontend**: http://localhost:3000
- **DIA Backend**: http://localhost:4000
- **SV Frontend**: http://localhost:3001
- **SV Backend**: http://localhost:4001
- **Docs Frontend**: http://localhost:3002
- **Docs Backend**: http://localhost:4002

## Architecture

### Apps Running in Docker

| App  | Frontend Port | Backend Port | Database | Container Names                           |
| ---- | ------------- | ------------ | -------- | ----------------------------------------- |
| DIA  | 3000          | 4000         | dia_app  | dia-frontend, dia-backend, dia-mongodb    |
| SV   | 3001          | 4001         | sv_app   | sv-frontend, sv-backend, sv-mongodb       |
| Docs | 3002          | 4002         | docs_app | docs-frontend, docs-backend, docs-mongodb |

### MongoDB Instances

| App  | Port  | Database | Connection URL (Inside Docker)          |
| ---- | ----- | -------- | --------------------------------------- |
| DIA  | 27017 | dia_app  | `mongodb://dia-mongodb:27017/dia_app`   |
| SV   | 27018 | sv_app   | `mongodb://sv-mongodb:27017/sv_app`     |
| Docs | 27019 | docs_app | `mongodb://docs-mongodb:27017/docs_app` |

## Environment Configuration

### Backend Environment Variables (Set in docker-compose.yml)

#### DIA Backend

```yaml
environment:
  - NODE_ENV=development
  - DB_URL_DEVELOPMENT=mongodb://dia-mongodb:27017/dia_app
  - PORT=4000
```

#### SV Backend

```yaml
environment:
  - NODE_ENV=development
  - DB_URL_DEVELOPMENT=mongodb://sv-mongodb:27017/sv_app
  - PORT=4001
```

#### Docs Backend

```yaml
environment:
  - NODE_ENV=development
  - DB_URL_DEVELOPMENT=mongodb://docs-mongodb:27017/docs_app
  - PORT=4002
```

### Frontend Environment Variables

#### DIA Frontend

```yaml
environment:
  - NODE_ENV=development
  - NEXT_PUBLIC_API_HOST=dia-backend:4000
```

#### SV Frontend

```yaml
environment:
  - NODE_ENV=development
  - NEXT_PUBLIC_API_HOST=sv-backend:4001
```

#### Docs Frontend

```yaml
environment:
  - NODE_ENV=development
  - NEXT_PUBLIC_API_HOST=docs-backend:4002
```

## Docker Configuration

### Key Features

- **All apps run in Docker containers**
- **Separate MongoDB instances** for each app
- **Internal Docker networking** (apps can use `mongodb:27017`)
- **Volume mounting** for development (hot reload)
- **Port mapping** to access from host machine

### Network Architecture

```
Host Machine
├── localhost:3000 → dia-frontend:3000
├── localhost:3001 → sv-frontend:3000
├── localhost:3002 → docs-frontend:3000
├── localhost:4000 → dia-backend:4000
├── localhost:4001 → sv-backend:4001
├── localhost:4002 → docs-backend:4002
└── localhost:27017-27019 → MongoDB instances
```

## Commands

### Development

```bash
# Start all services
docker-compose up -d

# View logs for specific service
docker-compose logs -f dia-backend
docker-compose logs -f dia-frontend

# Stop all services
docker-compose down

# Rebuild and start
docker-compose up -d --build
```

### Individual Services

```bash
# Start only databases
docker-compose up -d dia-mongodb sv-mongodb docs-mongodb

# Start only DIA app
docker-compose up -d dia-backend dia-frontend dia-mongodb

# Start only SV app
docker-compose up -d sv-backend sv-frontend sv-mongodb
```

## Benefits

✅ **Complete containerization** - All apps in Docker  
✅ **Separate MongoDB instances** for each app  
✅ **Internal networking** - Apps can use `mongodb:27017`  
✅ **Development-friendly** - Hot reload with volume mounting  
✅ **Production-ready** - Same setup for production  
✅ **Easy scaling** - Each app can scale independently  
✅ **Consistent environment** - Same setup across all developers  
✅ **Isolated databases** - Complete data separation

## Notes

- All apps run inside Docker containers
- MongoDB instances are completely separate
- Apps use internal Docker hostnames (`dia-mongodb`, `sv-mongodb`, etc.)
- Frontend apps connect to backend via Docker network
- Volume mounting enables hot reload during development
- `driver: local` ensures persistent data storage
- Environment variables are set in docker-compose.yml
