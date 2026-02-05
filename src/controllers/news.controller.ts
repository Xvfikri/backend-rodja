import { Request, Response, NextFunction } from 'express';
import { newsService } from '../services/news.service';

export class NewsController {
    /**
     * GET /api/news
     */
    async getAllNews(req: Request, res: Response, next: NextFunction) {
        try {
            const { page, limit, category, search } = req.query;

            const result = await newsService.getAllNews({
                page: page ? parseInt(page as string) : undefined,
                limit: limit ? parseInt(limit as string) : undefined,
                category: category as string,
                search: search as string,
            });

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/news/:id
     */
    async getNewsById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            const news = await newsService.getNewsById(id);

            if (!news) {
                return res.status(404).json({
                    success: false,
                    error: 'News not found',
                });
            }

            res.json({
                success: true,
                data: news,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/news/slug/:slug
     */
    async getNewsBySlug(req: Request, res: Response, next: NextFunction) {
        try {
            const { slug } = req.params;
            const news = await newsService.getNewsBySlug(slug);

            if (!news) {
                return res.status(404).json({
                    success: false,
                    error: 'News not found',
                });
            }

            res.json({
                success: true,
                data: news,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/news
     */
    async createNews(req: Request, res: Response, next: NextFunction) {
        try {
            const news = await newsService.createNews(req.body);

            res.status(201).json({
                success: true,
                data: news,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /api/news/:id
     */
    async updateNews(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            const news = await newsService.updateNews(id, req.body);

            res.json({
                success: true,
                data: news,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * DELETE /api/news/:id
     */
    async deleteNews(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            await newsService.deleteNews(id);

            res.json({
                success: true,
                message: 'News deleted successfully',
            });
        } catch (error) {
            next(error);
        }
    }
}

export const newsController = new NewsController();
