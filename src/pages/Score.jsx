import React from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizProvider";


export default function Score(){
  const { questions, score, startedAt, finishedAt, restart } = useQuiz()
  const nav = useNavigate()
  const total = questions.length || 1
  const pct = Math.round((score/total)*100)
  const time = finishedAt && startedAt ? Math.round((finishedAt - startedAt)/1000) : 0
  const correct = score, incorrect = total - score

  function review(){ nav('/results') }

  return (
    <div className="container">
      <div className="card">
        <div className="h1">🎉 You scored {score}/{total}</div>
        <div className="p">Great job! Keep going.</div>

        <div className="grid grid-2" style={{margin:"12px 0 20px"}}>
          <div className="badge green">✔ Correct: {correct}</div>
          <div className="badge red">✘ Incorrect: {incorrect}</div>
          <div className="badge">⏱ Time: {time}s</div>
          <div className="badge">🏆 Accuracy: {pct}%</div>
        </div>

        <div className="row" style={{gap:10}}>
          <button className="btn btn-primary" onClick={review}>Review Answers</button>
          <button className="btn btn-secondary" onClick={() => {restart(); nav('/quiz');}}>Restart Quiz</button>
        </div>
      </div>
    </div>
  )
}
