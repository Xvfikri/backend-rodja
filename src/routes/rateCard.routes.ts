import { Router } from 'express';
import { rateCardController } from '../controllers/rateCard.controller';

const router = Router();

router.get('/', rateCardController.getAllRateCards.bind(rateCardController));
router.get('/:id', rateCardController.getRateCardById.bind(rateCardController));
router.post('/', rateCardController.createRateCard.bind(rateCardController));
router.put('/:id', rateCardController.updateRateCard.bind(rateCardController));
router.delete('/:id', rateCardController.deleteRateCard.bind(rateCardController));

export default router;
