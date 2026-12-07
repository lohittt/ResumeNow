import express from "express";

import {
    createResume,
    updateResume,
    deleteResume,
    getResumesByUserId,
    getPublicResumeById
} from "../controllers/resumeController.js";

import protect from "../middlewares/authMiddleware.js";
import upload from "../config/multer.js";

const resumeRouter = express.Router();

resumeRouter.post('/create', protect, createResume);
resumeRouter.put('/update',upload.single('image'), protect, updateResume);
resumeRouter.delete('/delete/:resumeId', protect, deleteResume);
resumeRouter.get('/get/:resumeId', protect, getResumesByUserId);
resumeRouter.get('/get/public/:resumeId', getPublicResumeById);

export default resumeRouter;