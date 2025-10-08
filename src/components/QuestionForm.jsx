import React, { useState } from "react";

export default function QuestionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [answer, setAnswer] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !answer.trim()) return;
    onAdd({ title: title.trim(), answer: answer.trim() });
    setTitle("");
    setAnswer("");
  }

  return (
    <form className="q-form" onSubmit={handleSubmit}>
      <input
        placeholder="Enter question"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter answer"
        value={answer}
        onChange={e => setAnswer(e.target.value)}
      ></textarea>

      <button type="submit">Add Q&A</button>
    </form>
  );
}
