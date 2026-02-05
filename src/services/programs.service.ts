import prisma from '../config/database';
import { Program, Prisma } from '@prisma/client';

export interface ProgramSchedule {
    [dayOfWeek: string]: Program[];
}

export class ProgramService {
    /**
     * Get all programs
     */
    async getAllPrograms(): Promise<Program[]> {
        return prisma.program.findMany({
            where: { isActive: true },
            orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
        });
    }

    /**
     * Get weekly schedule grouped by day
     */
    async getWeeklySchedule(): Promise<ProgramSchedule> {
        const programs = await this.getAllPrograms();

        const schedule: ProgramSchedule = {
            monday: [],
            tuesday: [],
            wednesday: [],
            thursday: [],
            friday: [],
            saturday: [],
            sunday: [],
        };

        programs.forEach((program) => {
            const day = program.dayOfWeek.toLowerCase();
            if (schedule[day]) {
                schedule[day].push(program);
            }
        });

        return schedule;
    }

    /**
     * Get program by ID
     */
    async getProgramById(id: number): Promise<Program | null> {
        return prisma.program.findUnique({
            where: { id },
        });
    }

    /**
     * Create program
     */
    async createProgram(data: Prisma.ProgramCreateInput): Promise<Program> {
        return prisma.program.create({
            data,
        });
    }

    /**
     * Update program
     */
    async updateProgram(id: number, data: Prisma.ProgramUpdateInput): Promise<Program> {
        return prisma.program.update({
            where: { id },
            data,
        });
    }

    /**
     * Delete program
     */
    async deleteProgram(id: number): Promise<Program> {
        return prisma.program.delete({
            where: { id },
        });
    }
}

export const programService = new ProgramService();
