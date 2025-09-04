import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizProvider";
import Option from "../components/Option";
import ProgressBar from "../components/ProgressBar";


export default function Quiz(){
  const {
    questions, current, index, answers, selectOption,
    handleNext, handlePrev, progress, score,
    finishedAt, timeLeft
  } = useQuiz()

  const nav = useNavigate()

  useEffect(() => {
    if(finishedAt) nav('/score')
  }, [finishedAt, nav])

  if(!current){
    return (
      <div className="container"><div className="card">Loading questions…</div></div>
    )
  }

  const total = questions.length
  const selected = answers[current.id]

  return (
    <div className="container">
      <div className="card" role="group" aria-labelledby="q">
        <div className="row" style={{justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
          <div className="h2">Quiz App</div>
          <div className="row" style={{gap:16}}>
            <div className="badge">Question {index+1} / {total}</div>
            <div className="timer" aria-label="time left">{timeLeft}s</div>
          </div>
        </div>

        <ProgressBar value={Math.round(((index) / total) * 100)} />

        <div id="q" className="h1" style={{fontSize:26}}>{current.question}</div>

        <div className="options" role="radiogroup" aria-label="options">
          {current.options.map(opt => (
            <Option
              key={opt}
              label={opt}
              selected={selected === opt}
              onClick={() => selectOption(current.id, opt)}
            />
          ))}
        </div>

        <div className="meta">
          {/* <div className="badge">Score: {score}</div> */}
          <div className="row" style={{gap:8}}>
            <button className="btn btn-secondary" onClick={handlePrev} disabled={index===0}>Previous</button>
            <button
              className="btn btn-primary"
              onClick={() => handleNext(false)}
              disabled={!selected}
            >
              {index === total - 1 ? "Finish" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
