import { useState } from 'react'
import './App.css'

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Kana from "./pages/Kana";
import Vocabulary from "./pages/Vocabulary";
import Grammar from "./pages/Grammar";
import About from "./pages/About";

import KanaStudy from "./components/KanaStudy";
import KanaQuiz from "./components/KanaQuiz";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kana" element={<Kana />} />
        <Route path="/kana/practice" element={<KanaStudy />} />        <Route path="/kana/quiz" element={<KanaQuiz />} />
        <Route path="/vocabulary" element={<Vocabulary />} />
        <Route path="/grammar" element={<Grammar />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
