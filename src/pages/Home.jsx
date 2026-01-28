import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <h1>영어 단어 암기</h1>
      <p className="subtitle">효과적인 단어 학습을 시작하세요</p>

      <div className="home-buttons">
        <Link to="/words" className="btn btn-secondary">
          단어 목록 보기
        </Link>
        <Link to="/study/flashcard" className="btn btn-primary">
          플래시카드 학습
        </Link>
        <Link to="/study/quiz" className="btn btn-primary">
          퀴즈 학습
        </Link>
      </div>

      <div className="features">
        <div className="feature">
          <h3>플래시카드</h3>
          <p>카드를 뒤집어 단어와 뜻을 확인하세요</p>
        </div>
        <div className="feature">
          <h3>퀴즈</h3>
          <p>4지선다 문제로 실력을 테스트하세요</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
