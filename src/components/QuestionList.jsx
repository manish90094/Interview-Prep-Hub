import React, { useState } from "react";

export default function QuestionList({ questions, onDelete }) {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="q-list">
      <h3>Saved Questions</h3>
      {questions.length === 0 ? (
        <p className="empty">No questions yet</p>
      ) : (
        <ul>
          {questions.map(q => (
            <li key={q.id}>
              <div className="q-header">
                <span>{q.title}</span>
                <div>
                  <button
                    onClick={() =>
                      setExpandedId(expandedId === q.id ? null : q.id)
                    }
                  >
                    {expandedId === q.id ? "Hide" : "View"}
                  </button>
                  <button onClick={() => onDelete(q.id)}>✕</button>
                </div>
              </div>
              {expandedId === q.id && (
                <div className="q-answer">{q.answer}</div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
