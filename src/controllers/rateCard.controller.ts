import { Request, Response, NextFunction } from 'express';
import { rateCardService } from '../services/rateCard.service';

export class RateCardController {
    /**
     * GET /api/rate-cards
     */
    async getAllRateCards(req: Request, res: Response, next: NextFunction) {
        try {
            const rateCards = await rateCardService.getAllRateCards();

            res.json({
                success: true,
                data: { rateCards },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/rate-cards/:id
     */
    async getRateCardById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            const rateCard = await rateCardService.getRateCardById(id);

            if (!rateCard) {
                return res.status(404).json({
                    success: false,
                    error: 'Rate card not found',
                });
            }

            res.json({
                success: true,
                data: rateCard,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/rate-cards
     */
    async createRateCard(req: Request, res: Response, next: NextFunction) {
        try {
            const rateCard = await rateCardService.createRateCard(req.body);

            res.status(201).json({
                success: true,
                data: rateCard,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /api/rate-cards/:id
     */
    async updateRateCard(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            const rateCard = await rateCardService.updateRateCard(id, req.body);

            res.json({
                success: true,
                data: rateCard,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * DELETE /api/rate-cards/:id
     */
    async deleteRateCard(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            await rateCardService.deleteRateCard(id);

            res.json({
                success: true,
                message: 'Rate card deleted successfully',
            });
        } catch (error) {
            next(error);
        }
    }
}

export const rateCardController = new RateCardController();
