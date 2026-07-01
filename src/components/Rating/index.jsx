import { useState } from "react";
import "./index.css";

const ratingList = [
  
  "https://commons.wikimedia.org/wiki/Special:FilePath/2%20stars.svg",
  "https://commons.wikimedia.org/wiki/Special:FilePath/3%20stars.svg",
  "https://commons.wikimedia.org/wiki/Special:FilePath/4%20stars.svg",
  "https://commons.wikimedia.org/wiki/Special:FilePath/5%20stars.svg",
];

function Rating() {
  const [ratingValue, setRatingValue] = useState(0);

  return (
    <div className="rating">
      <h2 className="rating-title">Rating</h2>

      <img
        className="rating-img"
        src={ratingList[ratingValue]}
        alt="rating"
      />

      <div className="rating-buttons">
        <button onClick={() => setRatingValue(0)}>Плохо</button>
        <button onClick={() => setRatingValue(1)}>Приемлемо</button>
        <button onClick={() => setRatingValue(2)}>Хорошо</button>
        <button onClick={() => setRatingValue(3)}>Отлично</button>
      </div>
    </div>
  );
}

export default Rating;