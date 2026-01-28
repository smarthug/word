import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import words from '../data/words';

function Quiz() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState([]);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  const currentWord = words[currentIndex];
  const isLastQuestion = currentIndex === words.length - 1;

  useEffect(() => {
    generateOptions();
  }, [currentIndex]);

  const generateOptions = () => {
    const correctAnswer = currentWord.meaning;
    const otherMeanings = words
      .filter(w => w.id !== currentWord.id)
      .map(w => w.meaning)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const allOptions = [correctAnswer, ...otherMeanings]
      .sort(() => Math.random() - 0.5);

    setOptions(allOptions);
    setSelected(null);
    setShowResult(false);
  };

  const handleSelect = (option) => {
    if (showResult) return;

    setSelected(option);
    setShowResult(true);

    const isCorrect = option === currentWord.meaning;
    if (isCorrect) {
      setCorrectAnswers([...correctAnswers, currentWord]);
    } else {
      setWrongAnswers([...wrongAnswers, currentWord]);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      navigate('/result', {
        state: {
          mode: 'quiz',
          correct: correctAnswers,
          wrong: wrongAnswers,
          total: words.length
        }
      });
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const getOptionClass = (option) => {
    if (!showResult) return '';
    if (option === currentWord.meaning) return 'correct';
    if (option === selected && option !== currentWord.meaning) return 'wrong';
    return '';
  };

  return (
    <div className="quiz-page">
      <h1>퀴즈 학습</h1>
      <p className="progress">{currentIndex + 1} / {words.length}</p>

      <div className="quiz-card">
        <div className="quiz-word">
          <span className="word">{currentWord.word}</span>
          <span className="pronunciation">{currentWord.pronunciation}</span>
        </div>

        <p className="quiz-question">이 단어의 뜻은?</p>

        <div className="quiz-options">
          {options.map((option, index) => (
            <button
              key={index}
              className={`quiz-option ${getOptionClass(option)} ${selected === option ? 'selected' : ''}`}
              onClick={() => handleSelect(option)}
              disabled={showResult}
            >
              {option}
            </button>
          ))}
        </div>

        {showResult && (
          <div className="quiz-feedback">
            {selected === currentWord.meaning ? (
              <p className="feedback-correct">정답입니다!</p>
            ) : (
              <p className="feedback-wrong">
                오답입니다. 정답: {currentWord.meaning}
              </p>
            )}
            <p className="example">예문: {currentWord.example}</p>
            <button className="btn btn-primary" onClick={handleNext}>
              {isLastQuestion ? '결과 보기' : '다음 문제'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;
