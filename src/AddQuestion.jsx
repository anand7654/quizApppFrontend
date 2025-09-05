import React, { useState } from "react";

function AddQuestion() {
  const [question, setQuestion] = useState({
    questionText: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: ""
  });

  const handleChange = (e) => {
    setQuestion({ ...question, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(question)
      });

      const data = await response.json();
      console.log("Saved Question:", data);
      alert("Question added successfully!");
    } catch (err) {
      console.error(err);
      alert("Error adding question");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="questionText" placeholder="Question" onChange={handleChange} required />
      <input name="optionA" placeholder="Option A" onChange={handleChange} required />
      <input name="optionB" placeholder="Option B" onChange={handleChange} required />
      <input name="optionC" placeholder="Option C" onChange={handleChange} required />
      <input name="optionD" placeholder="Option D" onChange={handleChange} required />
      <input name="correctAnswer" placeholder="Correct Answer" onChange={handleChange} required />
      <button type="submit">Add Question</button>
    </form>
  );
}

export default AddQuestion;
