import express from 'express';
const router = express.Router();

// Dummy quiz data (for initial testing)
const dummyQuizzes = [
  {
    id: 1,
    topic: "JavaScript",
    questions: [
      {
        question: "What is closure in JavaScript?",
        options: ["A loop", "A variable", "A function", "Scope chain"],
        answer: "Scope chain"
      }
    ]
  }
];

// GET route (for fetching quizzes)
router.get('/quizzes', (req, res) => {
  res.json(dummyQuizzes); // You can later replace this with real data
});

// POST route (for generating quiz – assuming you already have this logic)
router.post('/quiz/generate', async (req, res) => {
  // existing quiz generation logic goes here
  res.json({ message: "Quiz generated (mock)" }); // Replace with actual logic
});

export default router;
