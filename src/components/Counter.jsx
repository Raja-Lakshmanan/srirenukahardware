import { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';

export default function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  // Extract numeric digits and text suffixes (e.g., '10' and 'k+' from '10k+')
  const numMatch = value.match(/\d+/);
  const suffixMatch = value.match(/[^\d]+/);
  
  const numericValue = numMatch ? parseInt(numMatch[0], 10) : 0;
  const suffix = suffixMatch ? suffixMatch[0] : '';

  useEffect(() => {
    if (inView) {
      const controls = animate(0, numericValue, {
        duration: 2.0,
        ease: 'easeOut',
        onUpdate: (latest) => setCount(Math.round(latest))
      });
      return () => controls.stop();
    }
  }, [inView, numericValue]);

  return <span ref={ref}>{count}{suffix}</span>;
}
