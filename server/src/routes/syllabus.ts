import express, { Response } from 'express';
import { PDFParse } from 'pdf-parse';
import authMiddleware, { AuthRequest } from '../middleware/auth';
import upload from '../config/multer';
import Syllabus from '../models/Syllabus';

const router = express.Router();

// Upload syllabus PDF
router.post(
  '/upload',
  authMiddleware,
  upload.single('pdf'),
  async (req: AuthRequest, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const { title } = req.body;
      if (!title) {
        return res.status(400).json({ message: 'Title is required' });
      }

      // Extract text from PDF buffer
      const parsed = await new PDFParse({ data: req.file.buffer }).getText();
      const rawText = parsed.text.trim();

      if (!rawText) {
        return res.status(400).json({ message: 'Could not extract text from PDF' });
      }

      const syllabus = await Syllabus.create({
        userId: req.userId,
        title,
        rawText,
        fileName: req.file.originalname,
      });

      res.status(201).json({
        message: 'Syllabus uploaded successfully',
        syllabus: {
          _id: syllabus._id,
          id: syllabus._id,
          title: syllabus.title,
          fileName: syllabus.fileName,
          preview: rawText.slice(0, 300) + '...', // first 300 chars
        },
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Get all syllabuses for logged in user
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const syllabuses = await Syllabus.find({ userId: req.userId }).select('-rawText');
    res.json(syllabuses);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;