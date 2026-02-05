import morgan from 'morgan';

export const logger = morgan('combined', {
    skip: (req, res) => {
        // Skip logging for health checks in production
        return process.env.NODE_ENV === 'production' && req.url === '/api/health';
    },
});
