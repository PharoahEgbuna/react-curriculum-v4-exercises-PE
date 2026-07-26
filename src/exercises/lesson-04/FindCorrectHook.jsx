// TOPIC: Choose the correct tool: useRef vs useState
// TASK: Make sure it updates the text *without* triggering a re-render

import { useRef } from 'react';

export default function FindCorrectHook() {
  let clickCount = useRef(0);
  let buttonText = useRef('');

  function handleClick() {
    clickCount.current++;
    buttonText.current.textContent = clickCount.current + ' Clicks';
  }

  return (
    <div>
      <h2>useRef vs useState Decision</h2>
      <button ref={buttonText} onClick={handleClick}>
        0 Clicks
      </button>
    </div>
  );
}

//With the requirement being to find a solution that doesnt trigger a re-render, I knew to use useRef rather than useState.
//To resolve the bug in this component I made two calls to useRef. One to keep track of the number of clicks, and the other to manipulate the button's text.
//the buttontext variable is connected to the button tag, so that it can manipualte the buttont ext whenever the button is clicked.
//Whenever the button is clicked, the clickCount increments and the button's text changes to reflect the current number of clicks.
