//Do not change this component
//Update Parent and Child component so that the button increments the counter in Parent.

import Parent from './Parent';

export default function BugChildParentCommunication() {
  return <Parent />;
}

//The solution to this component is to make the parent and child communicate with each other.
// This is achieved by passing a callback function from the parent component, to the child component.
// The callback function increments the parent component's state whenever the child's button is clicked.
