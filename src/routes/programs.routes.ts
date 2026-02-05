import { Router } from 'express';
import { programController } from '../controllers/programs.controller';

const router = Router();

router.get('/', programController.getAllPrograms.bind(programController));
router.get('/schedule', programController.getWeeklySchedule.bind(programController));
router.get('/:id', programController.getProgramById.bind(programController));
router.post('/', programController.createProgram.bind(programController));
router.put('/:id', programController.updateProgram.bind(programController));
router.delete('/:id', programController.deleteProgram.bind(programController));

export default router;
