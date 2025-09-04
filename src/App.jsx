import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Quiz from './pages/Quiz'
import Score from './pages/Score'
import Results from './pages/Results'

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/quiz" element={<Quiz/>} />
      <Route path="/score" element={<Score/>} />
      <Route path="/results" element={<Results/>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
