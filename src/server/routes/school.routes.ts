import { Router } from 'express';
import * as schoolController from '../controllers/school.controller';

const router = Router();

router.get('/majors', schoolController.getMajors);
router.get('/extracurriculars', schoolController.getExtracurriculars);
router.get('/stats', schoolController.getStats);
router.get('/news', schoolController.getNews);

export default router;
