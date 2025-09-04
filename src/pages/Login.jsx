import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizProvider";


export default function Login(){
  const [email, setEmail] = useState('')
  const [useApi, setUseApi] = useState(true)
  const nav = useNavigate()
  const { setUser, loadQuestions, loading, error } = useQuiz()

  async function onSubmit(e){
    e.preventDefault()
    if(!email) return alert('Please enter email')
    setUser({ email })
    await loadQuestions({ source: useApi ? 'api' : 'local', amount: 10 })
    nav('/quiz')
  }

  return (
    <div className="container">
      <form className="card" onSubmit={onSubmit}>
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:40, marginBottom:8}}>Log in</div>
        </div>

        <div style={{marginTop:8}} className="grid">
          <input className="input" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <div className="row" style={{justifyContent:'space-between'}}>
            <label className="row" style={{gap:8}}>
              <input type="radio" checked={useApi} onChange={()=>setUseApi(true)} /> Open Trivia DB API
            </label>
            <label className="row" style={{gap:8}}>
              <input type="radio" checked={!useApi} onChange={()=>setUseApi(false)} /> Local JSON
            </label>
          </div>
          {error && <div className="badge red">Error: {error}</div>}
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Loading...' : 'Log in & Start Quiz'}</button>
        </div>
      </form>
    </div>
  )
}
