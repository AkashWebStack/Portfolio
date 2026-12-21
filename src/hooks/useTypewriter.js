import { useEffect, useState } from 'react';

export default function useTypewriter(fullText, intervalMs = 20) {
  const [text, setText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(fullText);
      setIsComplete(true);
      return undefined;
    }
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setText(fullText.slice(0, index));
      if (index >= fullText.length) {
        window.clearInterval(timer);
        setIsComplete(true);
      }
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [fullText, intervalMs]);

  return { text, isComplete };
}
