import React, { createContext, useContext, useEffect, useState, useRef, useMemo } from "react";
import { fetchTrivia } from "../api/opentdb";



const QuizContext = createContext();

// rest of your provider code...



export const useQuiz = () => useContext(QuizContext);

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

export default function QuizProvider({ children }){
  const [user, setUser] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [startedAt, setStartedAt] = useState(null);
  const [finishedAt, setFinishedAt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const DURATION = 30;
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const timerRef = useRef(null);

  const current = questions[index];

  const progress = useMemo(() => {
    const total = questions.length || 1;
    return Math.round(((index) / total) * 100);
  }, [index, questions.length]);

  const score = useMemo(() => {
    let s = 0;
    for (const q of questions){
      if (answers[q.id] === q.correctAnswer) s++;
    }
    return s;
  }, [answers, questions]);

  function resetTimer(){
    clearInterval(timerRef.current);
    setTimeLeft(DURATION);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if(prev <= 1){
          clearInterval(timerRef.current);
          handleNext(true);
          return DURATION;
        }
        return prev - 1;
      });
    }, 1000);
  }

  function stopTimer(){ clearInterval(timerRef.current); }

  async function loadQuestions({ source = 'api', amount = 10 } = {}){
    setError(''); setLoading(true);
    try{
      let qs = [];
      if(source === 'api'){
        qs = await fetchTrivia({ amount });
      }else{
        const res = await fetch('/questions.json');
        qs = await res.json();
      }
      qs = qs.map(q => ({
        ...q,
        options: shuffle([q.correctAnswer, ...(q.incorrectAnswers||[])])
      }));
      setQuestions(qs);
      setIndex(0);
      setAnswers({});
      setStartedAt(Date.now());
      setFinishedAt(null);
      resetTimer();
    }catch(e){
      setError(e.message || 'Failed to load questions');
    }finally{
      setLoading(false);
    }
  }

  function selectOption(qid, option){
    setAnswers(prev => ({ ...prev, [qid]: option }));
  }

  function handleNext(fromTimer=false){
    if(!fromTimer && current && !answers[current.id]) return;
    if(index < questions.length - 1){
      setIndex(i => i + 1);
      resetTimer();
    }else{
      setFinishedAt(Date.now());
      stopTimer();
    }
  }

  function handlePrev(){
    if(index > 0){
      setIndex(i => i - 1);
      resetTimer();
    }
  }

  function restart(){
    setIndex(0); setAnswers({}); setStartedAt(Date.now()); setFinishedAt(null);
    resetTimer();
  }

  useEffect(() => () => stopTimer(), []);

  useEffect(() => {
    if(finishedAt && questions.length){
      const best = Number(localStorage.getItem('bestScore') || 0);
      if(score > best) localStorage.setItem('bestScore', String(score));
    }
  }, [finishedAt, questions.length, score]);

  const value = {
    user, setUser,
    questions, current, index,
    answers, selectOption,
    loadQuestions, loading, error,
    handleNext, handlePrev,
    progress,
    score, startedAt, finishedAt, restart,
    timeLeft, DURATION
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}
