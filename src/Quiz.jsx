import React, { useEffect, useState } from "react";
import { getQuestions } from "./api";

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    getQuestions().then((res) => {
      setQuestions(res.data);
    });
  }, []);

  if (questions.length === 0) return <p>Loading questions...</p>;

  const currentQuestion = questions[currentIndex];

  const handleAnswer = () => {
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption("");
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 p-6"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-white bg-opacity-90 p-8 rounded-2xl shadow-2xl w-full max-w-xl">
        {!isFinished ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Q{currentIndex + 1}. {currentQuestion.questionText}
            </h2>

            <div className="flex flex-col space-y-4">
              {[currentQuestion.optionA, currentQuestion.optionB, currentQuestion.optionC, currentQuestion.optionD].map(
                (option, i) => (
                  <label
                    key={i}
                    className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 hover:bg-blue-100 ${
                      selectedOption === option ? "bg-blue-200 border-blue-500" : "bg-gray-100 border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentIndex}`}
                      value={option}
                      checked={selectedOption === option}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="mr-3"
                    />
                    {option}
                  </label>
                )
              )}
            </div>

            <button
              onClick={handleAnswer}
              disabled={!selectedOption}
              className="mt-6 w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              Next
            </button>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-green-700 mb-4">🎉 Quiz Finished!</h2>
            <p className="text-xl">
              Your Score: <span className="font-bold">{score}</span> / {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;
