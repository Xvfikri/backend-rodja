import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { config } from './config/env';
import { logger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';
import routes from './routes';

const app: Application = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: config.corsOrigin,
    credentials: true,
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Compression middleware
app.use(compression());

// Logging middleware
app.use(logger);

// API routes
app.use(config.apiPrefix, routes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Radio Streaming API',
        version: '1.0.0',
        endpoints: {
            health: `${config.apiPrefix}/health`,
            news: `${config.apiPrefix}/news`,
            programs: `${config.apiPrefix}/programs`,
            rateCards: `${config.apiPrefix}/rate-cards`,
            metadata: `${config.apiPrefix}/metadata`,
            stream: `${config.apiPrefix}/stream`,
        },
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
    });
});

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
