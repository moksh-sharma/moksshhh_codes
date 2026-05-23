import { useEffect, useState } from "react";
import "./styles/Typewriter.css";

const WORDS = ["Data Analysis", "Web Development"];

const Typewriter = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (text.length < word.length) {
        timeout = setTimeout(() => setText(word.slice(0, text.length + 1)), 90);
      } else {
        timeout = setTimeout(() => setDeleting(true), 1500);
      }
    } else if (text.length > 0) {
      timeout = setTimeout(() => setText(word.slice(0, text.length - 1)), 45);
    } else {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % WORDS.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex]);

  return (
    <span className="typewriter">
      <span className="typewriter-text">{text}</span>
      <span className="typewriter-caret" aria-hidden />
    </span>
  );
};

export default Typewriter;
