// TOPIC: StrictMode Effects and Cleanup
// TASK: Notice how the count increments incorrectly based on the `setInterval` logic. Fix the useEffect so that the counter increments correctly.

import { useEffect, useState } from 'react';

export default function BugStrictMode() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((c) => c + 1);
      console.log('incrementing');
    }, 1000);

    return () => {
      console.log('cleaning up');
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div>
      <h2>StrictMode Timer Bug</h2>
      <p>Count: {count}</p>
    </div>
  );
}

// Write your explanation of how StrictMode helps us catch this bug
// The nature of StrictMode causes useEffect to run twice.
// Due to the lack of clean-up function, there was a looping increment to count, causing an increment of 2 instead of 1.
// The solution was to include a clean-up function to clear the interval when the component unmounts.
