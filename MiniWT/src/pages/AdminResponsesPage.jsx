import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';

export default function AdminResponsesPage() {
  const [questions, setQuestions] = useState([]);
  const [answerTextById, setAnswerTextById] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // ---------------- FETCH QUESTIONS ----------------
  const fetchQuestions = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/questions');
      const data = await res.json();

      if (res.ok && data.success) {
        setQuestions(data.questions);
        setError('');
      } else {
        setError('Failed to load questions');
      }
    } catch (err) {
      console.log(err);
      setError('Server not reachable');
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchQuestions();
  }, []);

  // ---------------- SUBMIT ANSWER ----------------
  const handleAnswerSubmit = async (id) => {
    const answerText = answerTextById[id];

    console.log("Sending ID:", id);
    console.log("Answer:", answerText);

    if (!answerText || answerText.trim() === '') {
      setError('Answer cannot be empty');
      setSuccess('');
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/questions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          answerText: answerText.trim()
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setError('');
        setSuccess('Answer saved successfully ✅');

        setAnswerTextById((prev) => ({
          ...prev,
          [id]: ''
        }));

        fetchQuestions();
      } else {
        setError(data.message || 'Failed to save answer');
        setSuccess('');
      }

    } catch (err) {
      console.log(err);
      setError('Network error while saving answer');
      setSuccess('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-6xl mx-auto p-6">

        <h1 className="text-3xl font-bold mb-6">
          Admin Responses
        </h1>

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="bg-green-100 text-green-700 p-3 mb-4 rounded">
            {success}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">
            {error}
          </div>
        )}

        {/* QUESTIONS LIST */}
        {questions.length === 0 ? (
          <p>No questions found</p>
        ) : (
          questions.map((q) => (
            <div key={q._id} className="bg-white p-4 mb-4 shadow rounded">

              <p className="text-gray-500 text-sm">
                Submitted by: {q.userEmail}
              </p>

              <h2 className="font-bold text-lg mt-1">
                {q.questionText}
              </h2>

              {/* IF ANSWER EXISTS */}
              {q.answerText ? (
                <div className="mt-3">
                  <p className="text-green-600 font-medium">
                    Answer: {q.answerText}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Answered by: Admin
                  </p>
                </div>
              ) : (
                <div className="mt-3">

                  <textarea
                    className="w-full border p-2 rounded"
                    placeholder="Type your answer..."
                    value={answerTextById[q._id] || ''}
                    onChange={(e) =>
                      setAnswerTextById({
                        ...answerTextById,
                        [q._id]: e.target.value
                      })
                    }
                  />

                  <button
                    onClick={() => handleAnswerSubmit(q._id)}
                    className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Submit Answer
                  </button>

                </div>
              )}

            </div>
          ))
        )}

      </div>
    </div>
  );
}