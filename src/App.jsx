import React, { useState, useEffect } from "react";
import QuestionForm from "./components/QuestionForm.jsx";
import QuestionList from "./components/QuestionList.jsx";

const STORAGE_KEY = "iph_questions_v1";

export default function App() {
  const [questions, setQuestions] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  }, [questions]);

  function addQuestion(q) {
    setQuestions(prev => [{ ...q, id: Date.now() }, ...prev]);
  }

  function deleteQuestion(id) {
    setQuestions(prev => prev.filter(q => q.id !== id));
  }

  const filtered = questions.filter(q =>
    q.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>Interview Prep Hub</h1>
        <p>Save and search questions for your next interview</p>
      </header>

      <main>
        <div className="search-bar">
          <input
            placeholder="Search questions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <QuestionForm onAdd={addQuestion} />
        <QuestionList questions={filtered} onDelete={deleteQuestion} />
      </main>

      <footer>Built with React + Vite</footer>
    </div>
  );
}
