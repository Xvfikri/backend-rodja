import { Request, Response, NextFunction } from 'express';
import { programService } from '../services/programs.service';

export class ProgramController {
    /**
     * GET /api/programs
     */
    async getAllPrograms(req: Request, res: Response, next: NextFunction) {
        try {
            const programs = await programService.getAllPrograms();

            res.json({
                success: true,
                data: programs,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/programs/schedule
     */
    async getWeeklySchedule(req: Request, res: Response, next: NextFunction) {
        try {
            const schedule = await programService.getWeeklySchedule();

            res.json({
                success: true,
                data: { schedule },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/programs/:id
     */
    async getProgramById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            const program = await programService.getProgramById(id);

            if (!program) {
                return res.status(404).json({
                    success: false,
                    error: 'Program not found',
                });
            }

            res.json({
                success: true,
                data: program,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/programs
     */
    async createProgram(req: Request, res: Response, next: NextFunction) {
        try {
            const program = await programService.createProgram(req.body);

            res.status(201).json({
                success: true,
                data: program,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /api/programs/:id
     */
    async updateProgram(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            const program = await programService.updateProgram(id, req.body);

            res.json({
                success: true,
                data: program,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * DELETE /api/programs/:id
     */
    async deleteProgram(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            await programService.deleteProgram(id);

            res.json({
                success: true,
                message: 'Program deleted successfully',
            });
        } catch (error) {
            next(error);
        }
    }
}

export const programController = new ProgramController();
