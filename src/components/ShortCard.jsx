import { useState, useRef, useEffect } from 'react'
import { Box, Typography, IconButton } from '@mui/material'
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  MenuBook as DictionaryIcon,
} from '@mui/icons-material'

function ShortCard({ short, word, isActive }) {
  const [showInfo, setShowInfo] = useState(true)
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play()
      } else {
        videoRef.current.pause()
        videoRef.current.currentTime = 0
      }
    }
  }, [isActive])

  return (
    <Box
      sx={{
        height: '100%',
        width: '100%',
        backgroundColor: '#000',
        position: 'relative',
      }}
    >
      {/* Video Player */}
      <video
        ref={videoRef}
        src={short.videoSrc}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
        loop
        muted
        playsInline
        onClick={(e) => {
          if (e.target.paused) {
            e.target.play()
          } else {
            e.target.pause()
          }
        }}
      />

      {/* Word Info - Top */}
      {showInfo && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(rgba(0,0,0,0.7), transparent)',
            padding: '16px',
            color: 'white',
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            {word?.word}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {word?.pronunciation}
          </Typography>
          <Typography variant="body1" sx={{ mt: 0.5 }}>
            {word?.meaning}
          </Typography>
        </Box>
      )}

      {/* Right Side Actions */}
      <Box
        sx={{
          position: 'absolute',
          right: 12,
          bottom: '50%',
          transform: 'translateY(50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <IconButton
          onClick={() => setShowInfo(!showInfo)}
          sx={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.3)',
            },
          }}
        >
          {showInfo ? <VisibilityIcon /> : <VisibilityOffIcon />}
        </IconButton>

        <IconButton
          component="a"
          href={`https://en.dict.naver.com/#/search?query=${word?.word}`}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.3)',
            },
          }}
        >
          <DictionaryIcon />
        </IconButton>
      </Box>

      {/* Bottom Title */}
      {/* <Box
        sx={{
          position: 'absolute',
          bottom: 16,
          left: 16,
          right: 60,
          color: 'white',
        }}
      >
        <Typography variant="caption" sx={{ opacity: 0.8 }}>
          {short.title}
        </Typography>
      </Box> */}
    </Box>
  )
}

export default ShortCard
