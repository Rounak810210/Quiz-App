import React from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizProvider";


export default function Results(){
  const { questions, answers, restart } = useQuiz()
  const nav = useNavigate()

  return (
    <div className="container">
      <div className="card">
        <div className="h1">Results</div>
        <div className="p">Here’s how you did:</div>

        <div className="grid" style={{marginTop:12}}>
          {questions.map((q) => {
            const user = answers[q.id]
            const correct = q.correctAnswer
            const isCorrect = user === correct
            return (
              <div key={q.id} className={`option ${isCorrect?"correct":"incorrect"}`} style={{cursor:"default"}}>
                <div className="h2" style={{fontSize:16, marginBottom:6}}>{q.question}</div>
                <div className="row" style={{justifyContent:"space-between"}}>
                  <div className={`badge ${isCorrect?"green":"red"}`}>
                    Your answer: {user ?? "—"}
                  </div>
                  {!isCorrect && (
                    <div className="badge green">Correct: {correct}</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="row" style={{gap:10, marginTop:14}}>
          <button className="btn btn-primary" onClick={() => {restart(); nav('/quiz');}}>Restart Quiz</button>
          <button className="btn btn-ghost" onClick={() => nav('/')}>Go Home</button>
        </div>
      </div>
    </div>
  )
}
