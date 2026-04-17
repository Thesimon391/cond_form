import React from "react"
import LoginPage from "./pages/LoginPage"
import DashboardPage from "./pages/DashboardPage"
import { Route,Routes } from "react-router-dom"

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={ <LoginPage />} />
        <Route path="/Dasboard" element={ <DashboardPage />}/>
      </Routes>
    </>
  )
}
