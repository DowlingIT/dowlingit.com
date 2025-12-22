# Database Configuration Guide

This project supports both local PostgreSQL (for development) and managed PostgreSQL services (for production).

## Local Development (Docker)

Use individual connection parameters in your `.env.local`:

```bash
DB_HOST=dit_postgresql  # or localhost if running postgres locally
DB_PORT=5432
POSTGRES_DB=dowlingit
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
```

The code will automatically use these parameters to connect.

## Managed PostgreSQL Services

For production deployments with managed services (Vercel Postgres, AWS RDS, Supabase, etc.), use a connection URL:

### Vercel Postgres
When you provision Vercel Postgres, it automatically sets `POSTGRES_URL`. Just deploy - no manual configuration needed!

### AWS RDS
```bash
POSTGRES_URL=postgresql://user:password@your-rds-endpoint.region.rds.amazonaws.com:5432/database
DB_SSL=true
```

### Supabase
```bash
DATABASE_URL=postgresql://postgres:password@db.project-ref.supabase.co:5432/postgres
DB_SSL=true
```

### Other Services
Any PostgreSQL provider that gives you a connection string works:
```bash
POSTGRES_URL=postgresql://user:password@host:port/database
```

## How It Works

The `getSequelize()` function in `/src/lib/database.ts`:
1. First checks for `POSTGRES_URL` or `DATABASE_URL` (managed services)
2. Falls back to individual parameters (local development)
3. Automatically enables SSL for managed services when `DB_SSL=true`

## Switching Between Environments

### Local → Vercel Postgres
1. Deploy to Vercel
2. Provision Vercel Postgres from dashboard
3. Vercel automatically sets `POSTGRES_URL`
4. Done! No code changes needed.

### Local → AWS RDS
1. Create RDS instance
2. Set environment variable:
   ```bash
   POSTGRES_URL=postgresql://...
   DB_SSL=true
   ```
3. Deploy

### Production → Local
Just use your local `.env.local` with individual parameters. The connection URL takes precedence, so make sure it's not set locally.
