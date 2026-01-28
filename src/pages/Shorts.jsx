import { useState, useMemo, useRef, useEffect } from 'react'
import {
  Box,
  Container,
  Typography,
  IconButton,
  LinearProgress,
} from '@mui/material'
import {
  NavigateBefore as PrevIcon,
  NavigateNext as NextIcon,
} from '@mui/icons-material'
import ShortCard from '../components/ShortCard'
import shorts from '../data/shorts'
import words from '../data/words'

function Shorts() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [activeShortIndex, setActiveShortIndex] = useState(0)
  const [showInfo, setShowInfo] = useState(true)
  const containerRef = useRef(null)

  // Get words that have shorts
  const wordsWithShorts = useMemo(() => {
    const wordIds = [...new Set(shorts.map(s => s.wordId))]
    return wordIds.map(id => words.find(w => w.id === id)).filter(Boolean)
  }, [])

  const currentWord = wordsWithShorts[currentWordIndex]

  // Get shorts for current word
  const currentWordShorts = useMemo(() => {
    if (!currentWord) return []
    return shorts.filter(s => s.wordId === currentWord.id)
  }, [currentWord])

  const getWordById = (wordId) => words.find(w => w.id === wordId)

  const handlePrevWord = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1)
      setActiveShortIndex(0)
      if (containerRef.current) {
        containerRef.current.scrollTop = 0
      }
    }
  }

  const handleNextWord = () => {
    if (currentWordIndex < wordsWithShorts.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1)
      setActiveShortIndex(0)
      if (containerRef.current) {
        containerRef.current.scrollTop = 0
      }
    }
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const itemHeight = container.clientHeight
      const newIndex = Math.round(scrollTop / itemHeight)
      setActiveShortIndex(newIndex)
    }

    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  // Reset scroll when word changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0
    }
    setActiveShortIndex(0)
  }, [currentWordIndex])

  const progress = ((currentWordIndex + 1) / wordsWithShorts.length) * 100

  return (
    <Container
      maxWidth="sm"
      disableGutters
      sx={{
        height: 'calc(100vh - 64px - 56px)',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#000',
      }}
    >
      {/* Word Navigation Bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          p: 1,
          backgroundColor: 'rgba(0,0,0,0.9)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <IconButton
          onClick={handlePrevWord}
          disabled={currentWordIndex === 0}
          sx={{ color: 'white', '&.Mui-disabled': { color: 'rgba(255,255,255,0.3)' } }}
        >
          <PrevIcon />
        </IconButton>

        <Box sx={{ flex: 1, textAlign: 'center' }}>
          <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
            {currentWord?.word}
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            {currentWordIndex + 1} / {wordsWithShorts.length} 단어 • {activeShortIndex + 1} / {currentWordShorts.length} 영상
          </Typography>
        </Box>

        <IconButton
          onClick={handleNextWord}
          disabled={currentWordIndex === wordsWithShorts.length - 1}
          sx={{ color: 'white', '&.Mui-disabled': { color: 'rgba(255,255,255,0.3)' } }}
        >
          <NextIcon />
        </IconButton>
      </Box>

      {/* Progress Bar */}
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 2,
          backgroundColor: 'rgba(255,255,255,0.1)',
          '& .MuiLinearProgress-bar': {
            backgroundColor: 'primary.main',
          },
        }}
      />

      {/* Shorts Feed */}
      <Box
        ref={containerRef}
        sx={{
          flex: 1,
          overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none',
        }}
      >
        {currentWordShorts.map((short, index) => (
          <Box
            key={short.id}
            sx={{
              height: '100%',
              scrollSnapAlign: 'start',
            }}
          >
            <ShortCard
              short={short}
              word={getWordById(short.wordId)}
              isActive={index === activeShortIndex}
              showInfo={showInfo}
              onToggleInfo={() => setShowInfo(!showInfo)}
            />
          </Box>
        ))}

        {/* Next Word Prompt */}
        {currentWordShorts.length > 0 && currentWordIndex < wordsWithShorts.length - 1 && (
          <Box
            sx={{
              height: '100%',
              scrollSnapAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              gap: 2,
            }}
          >
            <Typography variant="h6">
              "{currentWord?.word}" 학습 완료!
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              다음 단어로 넘어갈까요?
            </Typography>
            <IconButton
              onClick={handleNextWord}
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                width: 64,
                height: 64,
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
              }}
            >
              <NextIcon sx={{ fontSize: 32 }} />
            </IconButton>
            <Typography variant="caption" sx={{ opacity: 0.5 }}>
              다음: {wordsWithShorts[currentWordIndex + 1]?.word}
            </Typography>
          </Box>
        )}

        {currentWordShorts.length === 0 && (
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
            }}
          >
            <Typography>쇼츠가 없습니다</Typography>
          </Box>
        )}
      </Box>
    </Container>
  )
}

export default Shorts
