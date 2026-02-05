import dotenv from 'dotenv';

dotenv.config();

export const config = {
    port: parseInt(process.env.PORT || '4000', 10),
    nodeEnv: process.env.NODE_ENV || 'development',
    apiPrefix: process.env.API_PREFIX || '/api',
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    icecast: {
        url: process.env.ICECAST_URL || 'http://localhost:8000',
        adminUser: process.env.ICECAST_ADMIN_USER || 'admin',
        adminPassword: process.env.ICECAST_ADMIN_PASSWORD || '',
        mountPoint: process.env.ICECAST_MOUNT_POINT || '/stream',
    },
    useDummyData: process.env.USE_DUMMY_DATA === 'true',
};
