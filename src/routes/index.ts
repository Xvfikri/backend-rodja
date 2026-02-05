import { Router } from 'express';
import newsRoutes from './news.routes';
import programsRoutes from './programs.routes';
import rateCardRoutes from './rateCard.routes';
import metadataRoutes from './metadata.routes';
import streamRoutes from './stream.routes';
import healthRoutes from './health.routes';

const router = Router();

router.use('/news', newsRoutes);
router.use('/programs', programsRoutes);
router.use('/rate-cards', rateCardRoutes);
router.use('/metadata', metadataRoutes);
router.use('/stream', streamRoutes);
router.use('/health', healthRoutes);

export default router;
