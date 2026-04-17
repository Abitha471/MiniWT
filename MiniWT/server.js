import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// DB
mongoose.connect('mongodb://127.0.0.1:27017/academic-facility-locator')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));

// Schema
const QuestionSchema = new mongoose.Schema({
  questionText: String,
  userEmail: String,
  answerText: String,
  answeredBy: String
}, { timestamps: true });

const Question = mongoose.model('questions', QuestionSchema);

// LOGIN
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ success: false, message: "Enter all fields" });
  }

  if (password.length < 6) {
    return res.json({ success: false, message: "Password min 6 chars" });
  }

  res.json({ success: true, user: { email } });
});

// GET
app.get('/api/questions', async (req, res) => {
  const { email } = req.query;
  const filter = email ? { userEmail: email } : {};

  const questions = await Question.find(filter).sort({ createdAt: -1 });

  res.json({ success: true, questions });
});

// POST
app.post('/api/questions', async (req, res) => {
  const { questionText, userEmail } = req.body;

  const newQ = new Question({ questionText, userEmail });
  await newQ.save();

  res.json({ success: true });
});

// PUT
app.put('/api/questions/:id', async (req, res) => {
  const { answerText } = req.body;

  const updated = await Question.findByIdAndUpdate(
    req.params.id,
    { answerText, answeredBy: "Admin" },
    { new: true }
  );

  res.json({ success: true, question: updated });
});

app.listen(PORT, () => {
  console.log("Server running on 5000");
});