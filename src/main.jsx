import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import './index.css'
import App from './App.jsx'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#9c27b0',
    },
  },
  typography: {
    fontFamily: '"Pretendard", "Roboto", "Helvetica", "Arial", sans-serif',
  },
})
import Home from './pages/Home.jsx'
import WordList from './pages/WordList.jsx'
import Flashcard from './pages/Flashcard.jsx'
import Quiz from './pages/Quiz.jsx'
import Result from './pages/Result.jsx'
import Shorts from './pages/Shorts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Home />} />
            <Route path="shorts" element={<Shorts />} />
            <Route path="words" element={<WordList />} />
            <Route path="study/flashcard" element={<Flashcard />} />
            <Route path="study/quiz" element={<Quiz />} />
            <Route path="result" element={<Result />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
