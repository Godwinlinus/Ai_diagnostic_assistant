import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import AiAssistant from './Pages/AiAssistant'
import Alerts from './Pages/Alerts'
import Cases from './Pages/Cases'
import Library from './Pages/Library'
import Profile from './Pages/Profile'
import Settings from './Pages/Settings'
import Ward from './Pages/Ward'
import FloatingNodeStatus from './components/LandingPage/Footer/FloatingNodeStatus'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/ai-assistant" element={<AiAssistant />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/library" element={<Library />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/ward" element={<Ward />} />
      </Routes>
      <FloatingNodeStatus />
    </>
  )
}

export default App
