import express, { Response } from 'express';
import authMiddleware, { AuthRequest } from '../middleware/auth';
import Syllabus from '../models/Syllabus';
import StudyPlan from '../models/Studyplan';
import openai from '../config/openai';

const router = express.Router();

// Generate study plan from syllabus
router.post('/generate', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { syllabusId, totalDays } = req.body;

    if (!syllabusId || !totalDays) {
      return res.status(400).json({ message: 'syllabusId and totalDays are required' });
    }

    // Get syllabus
    const syllabus = await Syllabus.findOne({
      _id: syllabusId,
      userId: req.userId,
    });

    if (!syllabus) {
      return res.status(404).json({ message: 'Syllabus not found' });
    }

    // Build the prompt
    const prompt = `
You are an expert study planner. Based on the syllabus below, create a ${totalDays}-day study plan.

Syllabus:
"""
${syllabus.rawText.slice(0, 3000)}
"""

Return ONLY a valid JSON object in this exact format, no extra text:
{
  "title": "Study Plan for <subject>",
  "plan": [
    {
      "day": 1,
      "topic": "Topic name",
      "tasks": ["Task 1", "Task 2", "Task 3"],
      "duration": "1.5 hours"
    }
  ]
}

Rules:
- Distribute topics evenly across ${totalDays} days
- Each day has 2-4 specific tasks
- Keep tasks actionable and clear
- duration should be realistic (1-3 hours)
`;

    // Call OpenAI
    const response = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    const raw = response.choices[0].message.content || '';

    // Parse JSON response
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return res.status(500).json({ message: 'AI returned invalid response, try again' });
    }

    // Save to DB
    const studyPlan = await StudyPlan.create({
      userId: req.userId,
      syllabusId: syllabus._id,
      title: parsed.title,
      totalDays,
      plan: parsed.plan,
    });

    res.status(201).json(studyPlan);
  } catch (err:any) {
    console.log(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all study plans for user
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const plans = await StudyPlan.find({ userId: req.userId })
      .populate('syllabusId', 'title fileName')
      .select('-plan');
    res.json(plans);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single study plan with full schedule
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const plan = await StudyPlan.findOne({
      _id: req.params.id,
      userId: req.userId,
    }).populate('syllabusId', 'title fileName');

    if (!plan) return res.status(404).json({ message: 'Plan not found' });

    res.json(plan);
  } catch (err:any) {
    console.log(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;