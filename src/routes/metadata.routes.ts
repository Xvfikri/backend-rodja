import { Router } from 'express';
import { metadataController } from '../controllers/metadata.controller';

const router = Router();

router.get('/current', metadataController.getCurrentMetadata.bind(metadataController));
router.get('/history', metadataController.getMetadataHistory.bind(metadataController));

export default router;
