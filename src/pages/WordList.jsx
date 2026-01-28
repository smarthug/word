import words from '../data/words';
import WordCard from '../components/WordCard';

function WordList() {
  return (
    <div className="word-list-page">
      <h1>단어 목록</h1>
      <p className="word-count">총 {words.length}개의 단어</p>

      <div className="word-grid">
        {words.map(word => (
          <WordCard key={word.id} word={word} />
        ))}
      </div>
    </div>
  );
}

export default WordList;
