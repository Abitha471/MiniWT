import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';

export default function QAPage() {
  const navigate = useNavigate();

  const [questionText, setQuestionText] = useState('');
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const userEmail = localStorage.getItem('userEmail');

  // ---------------- CHECK LOGIN ----------------
  useEffect(() => {
    if (!userEmail) {
      navigate('/');
      return;
    }

    fetchQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------------- FETCH QUESTIONS ----------------
  const fetchQuestions = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/questions?email=${encodeURIComponent(userEmail)}`
      );

      const data = await res.json();

      if (res.ok && data.success) {
        setQuestions(data.questions);
        setError('');
      } else {
        setError(data.message || 'Failed to load questions');
      }
    } catch (err) {
      console.log(err);
      setError('Network error while loading questions');
    }
  };

  // ---------------- SUBMIT QUESTION ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!questionText.trim()) {
      setError('Please enter a question');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('http://localhost:5000/api/questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          questionText: questionText.trim(),
          userEmail
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess('Question submitted successfully ✅');
        setQuestionText('');
        fetchQuestions();
      } else {
        setError(data.message || 'Failed to submit question');
      }
    } catch (err) {
      console.log(err);
      setError('Network error while submitting question');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-5xl mx-auto p-6">

        <h1 className="text-2xl font-bold mb-4">
          Ask a Question
        </h1>

        <form onSubmit={handleSubmit} className="mb-6 space-y-4">

          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            className="w-full border p-3 rounded"
            placeholder="Enter your question..."
          />

          <button
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>

          {success && <p className="text-green-600">{success}</p>}
          {error && <p className="text-red-600">{error}</p>}
        </form>

        <div>
          {questions.length === 0 ? (
            <p className="text-gray-500">No questions yet</p>
          ) : (
            questions.map((q) => (
              <div key={q._id} className="border p-4 mb-4 bg-white rounded">

                <p className="text-sm text-gray-500">
                  {q.userEmail}
                </p>

                <h3 className="font-bold text-lg">
                  {q.questionText}
                </h3>

                {q.answerText ? (
                  <div className="mt-2">
                    <p className="text-green-600">
                      Answer: {q.answerText}
                    </p>
                    <p className="text-sm text-gray-500">
                      Answered by: {q.answeredBy || 'Admin'}
                    </p>
                  </div>
                ) : (
                  <p className="text-orange-500 mt-2">
                    Pending
                  </p>
                )}

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}