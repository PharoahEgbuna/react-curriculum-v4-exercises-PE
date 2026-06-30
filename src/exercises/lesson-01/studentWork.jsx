//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  //add variables here
  let name = 'Pharoah Egbuna';
  let age = 27;
  let hobbies = ['Reading', 'Traveling', 'Coding'];

  return (
    <div>
      {/* add JSX here */}
      <h1>
        Hello, my name is {name}! I turned {age} this year.
      </h1>
      <p>
        I have been teaching myself coding for the past couple years. I&apos;m
        excited to see how I grow over the course of this semester! I&apos;m
        making a personal goal to stay one week ahead of the course to the best
        of my ability. My top three hobbies are:{' '}
      </p>
      <ul>
        <li>
          <p>{hobbies[0]}</p>
        </li>
        <li>
          <p>{hobbies[1]}</p>
        </li>
        <li>
          <p>{hobbies[2]}</p>
        </li>
      </ul>
    </div>
  );
}
