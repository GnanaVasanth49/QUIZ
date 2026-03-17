import React, { useEffect, useState, FormEvent } from 'react';
import axios from 'axios';

interface Question {
  category: string;
  difficulty: string;
  question: string;
  choices: string[];
  answer: string;
  explanation: string;
}

interface Quiz {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  questions: Question[];
}

interface UserAnswers {
  [key: string]: string;
}

interface QuizProps {
  quizId: string;
}

const Quiz: React.FC<QuizProps> = ({ quizId }) => {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});

  useEffect(() => {
    // Fetch the quiz from the backend
    const fetchQuiz = async () => {
      try {
        const response = await axios.get(`http://localhost:3060/api/quiz/${quizId}`);
        setQuiz(response.data);
      } catch (err) {
        setError('Error fetching quiz');
        console.error(err);
      }
    };

    fetchQuiz();
  }, [quizId]);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setUserAnswers({
      ...userAnswers,
      [questionId]: answer,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('User Answers:', userAnswers);
    // Here you can send the user answers to the backend for validation if needed
  };

  if (error) {
    return <div>{error}</div>;
  }

  if (!quiz) {
    return <div>Loading...</div>;
  }

  return (
    <div className="quiz-container">
      <h2>{quiz.name}</h2>
      <h3>Category: {quiz.category}</h3>
      <h4>Difficulty: {quiz.difficulty}</h4>
      <form onSubmit={handleSubmit}>
        {quiz.questions.map((question, index) => (
          <div key={index} className="question">
            <h5>{question.question}</h5>
            <div className="options">
              {question.choices.map((choice, i) => (
                <div key={i} className="option">
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={choice}
                    onChange={() => handleAnswerChange(question.question, choice)}
                    checked={userAnswers[question.question] === choice}
                  />
                  <label>{choice}</label>
                </div>
              ))}
            </div>
          </div>
        ))}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Quiz;
