import { Request, Response, NextFunction } from 'express';
import { icecastService } from '../services/icecast.service';
import prisma from '../config/database';

export class MetadataController {
    /**
     * GET /api/metadata/current
     */
    async getCurrentMetadata(req: Request, res: Response, next: NextFunction) {
        try {
            const metadata = await icecastService.getCurrentMetadata();

            // Save to history
            await prisma.metadataHistory.create({
                data: {
                    artist: metadata.artist,
                    title: metadata.title,
                    album: metadata.album,
                    listeners: metadata.listeners,
                },
            });

            res.json({
                success: true,
                data: {
                    ...metadata,
                    timestamp: new Date().toISOString(),
                },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/metadata/history
     */
    async getMetadataHistory(req: Request, res: Response, next: NextFunction) {
        try {
            const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;

            const history = await prisma.metadataHistory.findMany({
                take: limit,
                orderBy: { playedAt: 'desc' },
            });

            res.json({
                success: true,
                data: { history },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/stream/status
     */
    async getStreamStatus(req: Request, res: Response, next: NextFunction) {
        try {
            const status = await icecastService.getStreamStatus();

            res.json({
                success: true,
                data: status,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/stream/url
     */
    async getStreamUrl(req: Request, res: Response, next: NextFunction) {
        try {
            const streamUrl = icecastService.getStreamUrl();

            res.json({
                success: true,
                data: { streamUrl },
            });
        } catch (error) {
            next(error);
        }
    }
}

export const metadataController = new MetadataController();
