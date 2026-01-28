import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import words from '../data/words';

function Flashcard() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownWords, setKnownWords] = useState([]);
  const [unknownWords, setUnknownWords] = useState([]);

  const currentWord = words[currentIndex];
  const isLastCard = currentIndex === words.length - 1;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKnow = () => {
    setKnownWords([...knownWords, currentWord]);
    goToNext();
  };

  const handleDontKnow = () => {
    setUnknownWords([...unknownWords, currentWord]);
    goToNext();
  };

  const goToNext = () => {
    if (isLastCard) {
      navigate('/result', {
        state: {
          mode: 'flashcard',
          known: [...knownWords, currentWord],
          unknown: unknownWords,
          total: words.length
        }
      });
    } else {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  return (
    <div className="flashcard-page">
      <h1>플래시카드 학습</h1>
      <p className="progress">{currentIndex + 1} / {words.length}</p>

      <div
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <span className="word">{currentWord.word}</span>
            <span className="pronunciation">{currentWord.pronunciation}</span>
            <span className="hint">클릭하여 뒤집기</span>
          </div>
          <div className="flashcard-back">
            <span className="meaning">{currentWord.meaning}</span>
            <span className="example">{currentWord.example}</span>
          </div>
        </div>
      </div>

      <div className="flashcard-buttons">
        <button className="btn btn-danger" onClick={handleDontKnow}>
          모르겠어요
        </button>
        <button className="btn btn-success" onClick={handleKnow}>
          알고 있어요
        </button>
      </div>
    </div>
  );
}

export default Flashcard;
