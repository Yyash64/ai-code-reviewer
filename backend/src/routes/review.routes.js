import express from 'express';
import * as reviewController from '../controllers/review.controller.js';

const router = express.Router();

router.post('/get-review', reviewController.getReview);

export default router;