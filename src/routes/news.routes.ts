import { Router } from 'express';
import { newsController } from '../controllers/news.controller';

const router = Router();

router.get('/', newsController.getAllNews.bind(newsController));
router.get('/slug/:slug', newsController.getNewsBySlug.bind(newsController));
router.get('/:id', newsController.getNewsById.bind(newsController));
router.post('/', newsController.createNews.bind(newsController));
router.put('/:id', newsController.updateNews.bind(newsController));
router.delete('/:id', newsController.deleteNews.bind(newsController));

export default router;
