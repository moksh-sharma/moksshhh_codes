"use client";

import { useEffect, useState, useRef } from "react";

const WORDS = ["Data Analysis", "Web Development"];
const TYPE_SPEED = 100;
const DELETE_SPEED = 75;
const PAUSE_AFTER_WORD = 1000;

export default function Typewriter() {
  const [visibleText, setVisibleText] = useState("");
  const wordIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);

  useEffect(() => {
    function type() {
      const currentWord = WORDS[wordIndexRef.current];
      const isDeleting = isDeletingRef.current;
      const charIndex = charIndexRef.current;

      const nextVisible = isDeleting
        ? currentWord.substring(0, charIndex - 1)
        : currentWord.substring(0, charIndex + 1);

      setVisibleText(nextVisible);

      if (!isDeleting && nextVisible === currentWord) {
        isDeletingRef.current = true;
        setTimeout(type, PAUSE_AFTER_WORD);
        return;
      }
      if (isDeleting && nextVisible === "") {
        isDeletingRef.current = false;
        wordIndexRef.current = (wordIndexRef.current + 1) % WORDS.length;
        charIndexRef.current = 0;
        setTimeout(type, TYPE_SPEED);
        return;
      }

      if (isDeleting) {
        charIndexRef.current = charIndex - 1;
        setTimeout(type, DELETE_SPEED);
      } else {
        charIndexRef.current = charIndex + 1;
        setTimeout(type, TYPE_SPEED);
      }
    }

    const t = setTimeout(type, TYPE_SPEED);
    return () => clearTimeout(t);
  }, []);

  return (
    <span className="typewriter-cursor" id="typewriter-text" suppressHydrationWarning>
      {visibleText}
    </span>
  );
}
