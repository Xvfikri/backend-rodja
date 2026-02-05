import prisma from '../config/database';
import { News, Prisma } from '@prisma/client';

export interface NewsQueryParams {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
}

export interface PaginatedNews {
    news: News[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export class NewsService {
    /**
     * Get all news with pagination and filters
     */
    async getAllNews(params: NewsQueryParams): Promise<PaginatedNews> {
        const page = params.page || 1;
        const limit = params.limit || 10;
        const skip = (page - 1) * limit;

        const where: Prisma.NewsWhereInput = {};

        if (params.category) {
            where.category = params.category;
        }

        if (params.search) {
            where.OR = [
                { title: { contains: params.search, mode: 'insensitive' } },
                { content: { contains: params.search, mode: 'insensitive' } },
            ];
        }

        const [news, total] = await Promise.all([
            prisma.news.findMany({
                where,
                skip,
                take: limit,
                orderBy: { publishedAt: 'desc' },
            }),
            prisma.news.count({ where }),
        ]);

        return {
            news,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    /**
     * Get news by ID
     */
    async getNewsById(id: number): Promise<News | null> {
        return prisma.news.findUnique({
            where: { id },
        });
    }

    /**
     * Get news by slug
     */
    async getNewsBySlug(slug: string): Promise<News | null> {
        return prisma.news.findUnique({
            where: { slug },
        });
    }

    /**
     * Create news article
     */
    async createNews(data: Prisma.NewsCreateInput): Promise<News> {
        return prisma.news.create({
            data,
        });
    }

    /**
     * Update news article
     */
    async updateNews(id: number, data: Prisma.NewsUpdateInput): Promise<News> {
        return prisma.news.update({
            where: { id },
            data,
        });
    }

    /**
     * Delete news article
     */
    async deleteNews(id: number): Promise<News> {
        return prisma.news.delete({
            where: { id },
        });
    }
}

export const newsService = new NewsService();
