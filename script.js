const questions = [
  {
    category: "Space", 
    question: "What year did Apollo 11 land on the moon?", 
    choices: ["1967", "1968", "1969"], 
    answer: "1969"
  },
  {
    category: "Presidents", 
    question: "Who signed the Civil Rights Act of 1968 into law?", 
    choices: ["John F. Kennedy", "Lyndon B. Johnson", "Richard Nixon"], 
    answer: "Lyndon B. Johnson"
  },
  {
    category: "Aviation", 
    question: "What year did humans break the sound barrier?", 
    choices: ["1947", "1956", "1963"], 
    answer: "1947"
  },
  {
    category: "Science", 
    question: "Which of the following planets are known as a gas giant?", 
    choices: ["Jupiter", "Mercury", "Pluto"], 
    answer: "Jupiter"
  },
  {
    category: "JavaScript", 
    question: "Which method removes the last element from an array?", 
    choices: ["shift()", "pop()", "slice()"], 
    answer: "pop()"
  },
]

function getRandomQuestion(questions) {
  const randomQuestion = Math.floor(Math.random() * questions.length);
  return questions[randomQuestion];
}

function getRandomComputerChoice(choices) {
  const randomChoices = Math.floor(Math.random() * choices.length);
  return choices[randomChoices];
}

function getResults(question, computerChoice) {
  if (computerChoice === question.answer) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`
  }
}

const selectedQuestion = getRandomQuestion(questions);
const computerChoice = getRandomComputerChoice(selectedQuestion.choices);

console.log(selectedQuestion.question);
console.log("Computer chose:", computerChoice);
console.log(getResults(selectedQuestion, computerChoice));