import { Sequelize } from 'sequelize';

// Singleton instance
let sequelize: Sequelize | null = null;

/**
 * Get or create Sequelize instance (singleton pattern)
 * Supports both local PostgreSQL and managed services (Vercel, AWS RDS, etc.)
 */
export function getSequelize(): Sequelize {
  if (!sequelize) {
    // Check for connection URL first (used by managed services like Vercel Postgres, AWS RDS)
    const connectionUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL;
    
    if (connectionUrl) {
      // Use connection URL (for managed PostgreSQL services)
      sequelize = new Sequelize(connectionUrl, {
        dialect: 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
          max: 10,
          min: 0,
          acquire: 30000,
          idle: 10000,
        },
        define: {
          timestamps: true, // Adds createdAt and updatedAt
          underscored: true, // Use snake_case for column names
        },
        dialectOptions: {
          ssl: process.env.DB_SSL === 'true' ? {
            require: true,
            rejectUnauthorized: false, // For managed services with self-signed certs
          } : undefined,
        },
      });
      console.log('✅ Database connection established (managed service)');
    } else {
      // Use individual connection parameters (for local development)
      const dbHost = process.env.DB_HOST || 'localhost';
      const dbPort = parseInt(process.env.DB_PORT || '5432', 10);
      const dbName = process.env.POSTGRES_DB || 'dowlingit';
      const dbUser = process.env.POSTGRES_USER || 'postgres';
      const dbPassword = process.env.POSTGRES_PASSWORD || 'postgres';

      sequelize = new Sequelize(dbName, dbUser, dbPassword, {
        host: dbHost,
        port: dbPort,
        dialect: 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
          max: 10,
          min: 0,
          acquire: 30000,
          idle: 10000,
        },
        define: {
          timestamps: true,
          underscored: true,
        },
      });
      console.log('✅ Database connection established (local)');
    }
  }

  return sequelize;
}

export async function testConnection(): Promise<boolean> {
  try {
    const db = getSequelize();
    await db.authenticate();
    console.log('✅ Database connection authenticated successfully');
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    return false;
  }
}

export async function syncDatabase(options?: { force?: boolean; alter?: boolean }): Promise<void> {
  try {
    const db = getSequelize();
    await db.sync(options);
    console.log('✅ Database synchronized');
  } catch (error) {
    console.error('❌ Database sync failed:', error);
    throw error;
  }
}

export async function closeConnection(): Promise<void> {
  if (sequelize) {
    await sequelize.close();
    sequelize = null;
    console.log('✅ Database connection closed');
  }
}

export default getSequelize;
