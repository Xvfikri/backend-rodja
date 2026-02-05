import prisma from '../config/database';
import { RateCard, Prisma } from '@prisma/client';

export class RateCardService {
    /**
     * Get all rate cards
     */
    async getAllRateCards(): Promise<RateCard[]> {
        return prisma.rateCard.findMany({
            where: { isActive: true },
            orderBy: [{ timeSlot: 'asc' }, { price: 'asc' }],
        });
    }

    /**
     * Get rate card by ID
     */
    async getRateCardById(id: number): Promise<RateCard | null> {
        return prisma.rateCard.findUnique({
            where: { id },
        });
    }

    /**
     * Get rate cards by time slot
     */
    async getRateCardsByTimeSlot(timeSlot: string): Promise<RateCard[]> {
        return prisma.rateCard.findMany({
            where: {
                timeSlot,
                isActive: true,
            },
            orderBy: { price: 'asc' },
        });
    }

    /**
     * Create rate card
     */
    async createRateCard(data: Prisma.RateCardCreateInput): Promise<RateCard> {
        return prisma.rateCard.create({
            data,
        });
    }

    /**
     * Update rate card
     */
    async updateRateCard(id: number, data: Prisma.RateCardUpdateInput): Promise<RateCard> {
        return prisma.rateCard.update({
            where: { id },
            data,
        });
    }

    /**
     * Delete rate card
     */
    async deleteRateCard(id: number): Promise<RateCard> {
        return prisma.rateCard.delete({
            where: { id },
        });
    }
}

export const rateCardService = new RateCardService();
