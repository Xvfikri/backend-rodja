import { Router } from 'express';
import { metadataController } from '../controllers/metadata.controller';

const router = Router();

router.get('/status', metadataController.getStreamStatus.bind(metadataController));
router.get('/url', metadataController.getStreamUrl.bind(metadataController));

export default router;
