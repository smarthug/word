import { useLocation, Link } from 'react-router-dom';

function Result() {
  const location = useLocation();
  const { mode, total } = location.state || {};

  const isFlashcard = mode === 'flashcard';
  const known = location.state?.known || [];
  const unknown = location.state?.unknown || [];
  const correct = location.state?.correct || [];
  const wrong = location.state?.wrong || [];

  const score = isFlashcard
    ? Math.round((known.length / total) * 100)
    : Math.round((correct.length / total) * 100);

  const reviewWords = isFlashcard ? unknown : wrong;

  return (
    <div className="result-page">
      <h1>학습 결과</h1>

      <div className="result-card">
        <div className="score-circle">
          <span className="score">{score}%</span>
        </div>

        <div className="result-stats">
          {isFlashcard ? (
            <>
              <p className="stat">
                <span className="label">알고 있는 단어:</span>
                <span className="value success">{known.length}개</span>
              </p>
              <p className="stat">
                <span className="label">모르는 단어:</span>
                <span className="value danger">{unknown.length}개</span>
              </p>
            </>
          ) : (
            <>
              <p className="stat">
                <span className="label">정답:</span>
                <span className="value success">{correct.length}개</span>
              </p>
              <p className="stat">
                <span className="label">오답:</span>
                <span className="value danger">{wrong.length}개</span>
              </p>
            </>
          )}
          <p className="stat">
            <span className="label">총 단어:</span>
            <span className="value">{total}개</span>
          </p>
        </div>
      </div>

      {reviewWords.length > 0 && (
        <div className="review-section">
          <h2>복습이 필요한 단어</h2>
          <div className="review-words">
            {reviewWords.map(word => (
              <div key={word.id} className="review-word">
                <span className="word">{word.word}</span>
                <span className="pronunciation">{word.pronunciation}</span>
                <span className="meaning">{word.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="result-buttons">
        <Link to="/" className="btn btn-secondary">
          홈으로
        </Link>
        <Link
          to={isFlashcard ? '/study/flashcard' : '/study/quiz'}
          className="btn btn-primary"
        >
          다시 학습하기
        </Link>
      </div>
    </div>
  );
}

export default Result;
