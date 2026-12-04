# Quick Quiz

A lightweight JavaScript console quiz that selects a question and a possible answer at random, then reports whether the computer's choice is correct.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Security](#security)
- [How to Contribute?](#how-to-contribute)
- [What's Next?](#whats-next)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Author](#author)

## About

Quick Quiz is a small, self-contained JavaScript program. Each run selects one question from a built-in list, randomly chooses one of that question's choices, and prints the question, the computer's choice, and the result to the console.

## Features

- Five built-in questions across space, history, aviation, science, and JavaScript.
- Random question and answer-choice selection.
- Reports whether the selected choice matches the correct answer.
- No dependencies or build step required.

## Tech Stack

- JavaScript
- Node.js (for running the script from a terminal)

## Architecture

The quiz data is stored in the `questions` array in `script.js`. `getRandomQuestion` selects a question, `getRandomComputerChoice` selects one of its choices, and `getResults` compares that choice with the answer. The script runs these functions and writes the question, choice, and result to the console.

## Project Structure

```text
quickQuiz/
├── README.md
└── script.js
```

## Getting Started

### Prerequisites

- Node.js installed and available as `node` in your terminal.

### Run the quiz

From the project directory, run:

```bash
node script.js
```

The output contains the randomly selected question, the computer's choice, and whether that choice is correct. Run the command again for another random selection.

## Configuration

There is no external configuration. To change the quiz, edit the `questions` array in `script.js`. Each question has a `category`, `question`, `choices` array, and correct `answer`.

## Security

This project has no network access, user input, or external dependencies. Review any changes to the question data and JavaScript source before running the script.

## How to Contribute?

Contributions are welcome. You can add or improve questions in `script.js`, or suggest enhancements by opening an issue or pull request in the repository where this project is hosted.

## What's Next?

Possible enhancements include accepting answers from a player, tracking a score, and adding more questions or categories.

## License

No license is currently specified. Add a license to the repository before redistributing this project.

## Acknowledgements

Thanks to the creators and maintainers of JavaScript and Node.js.

## Author

Jack Sawyer
