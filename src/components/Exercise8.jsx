import { useState } from "react";

export default function Exercise8() {
  const [like, setLike] = useState({
    likes: 0,
    dislikes: 0,
  });

  const handleClick = (key, amount) => {
    setLike((prev) => ({
      ...prev,
      [key]: prev[key] + amount,
    }));
  };

  return (
    <>
      <div>
        <p>Likes: {like.likes}</p>
        <p>Dislikes: {like.dislikes}</p>
        <button onClick={() => handleClick("likes", 1)}>Like</button>
        <button onClick={() => handleClick("dislikes", 1)}>Dislike</button>
      </div>
    </>
  );
}
