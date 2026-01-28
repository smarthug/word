function WordCard({ word }) {
  return (
    <div className="word-card">
      <h3 className="word">{word.word}</h3>
      <p className="pronunciation">{word.pronunciation}</p>
      <p className="meaning">{word.meaning}</p>
      <p className="example">{word.example}</p>
    </div>
  );
}

export default WordCard;
