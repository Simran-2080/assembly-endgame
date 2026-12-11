# Assembly: Endgame 🎮

A fun word-guessing game built with React! Guess the hidden word before you run out of attempts and save the programming languages from elimination.

🔗 **Live Demo:** [Play Assembly: Endgame](https://assemby-endgame-pink.vercel.app/)

## About the Project

Assembly: Endgame is a word-guessing game where players try to find a hidden word by guessing one letter at a time.

With every incorrect guess, a programming language gets eliminated. The challenge is to guess the word before all the languages are gone!

## Features

- **Random Word Selection:** A new random word is selected for every game, with lengths ranging from 4 to 8 letters.
- **Automatic Letter Reveals:** A few letters are revealed at the beginning to help players get started.
- **Interactive Keyboard:** Guess letters using the on-screen keyboard.
- **Guess Tracking:** Correct and incorrect guesses are highlighted differently, and repeated guesses are prevented.
- **Language Elimination:** Programming languages are eliminated with each incorrect guess, accompanied by farewell messages.
- **Win and Lose Conditions:** Get the word right to win, or run out of attempts and the game ends.
- **Confetti Celebration:** A confetti animation appears when you win!
- **New Game:** Start a fresh round whenever the current game ends.
- **Responsive Design:** The layout adapts to different screen sizes.

## Technologies Used

- **React** – Building the user interface and managing game state.
- **JavaScript (ES6+)** – Game logic, event handling, and array methods.
- **CSS3** – Styling and responsive layout.
- **clsx** – Managing conditional CSS classes.
- **react-confetti** – Adding the winning celebration.
- **react-use** – Using `useWindowSize` to adapt the confetti animation to the screen.

## React & JavaScript Concepts Practised

While building this project, I practised:

- React `useState` and functional state updates.
- Conditional rendering and derived state.
- Rendering lists using `.map()`.
- Array methods like `.filter()`, `.every()`, and `.includes()`.
- Handling events and managing user interactions.
- Conditional styling with `clsx`.
- Accessibility using `aria-live`, `aria-label`, and semantic roles.

## Getting Started

To run this project locally:

**1. Clone the repository**

```bash
git clone https://github.com/Simran-2080/assembly-endgame.git
```

**2. Navigate to the project directory**

```bash
cd assembly-endgame
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL shown in your terminal to play the game.

## A Little About My Learning Journey

This project gave me an opportunity to practise React and JavaScript by building something interactive. From managing guesses and handling game conditions to adding accessibility and responsive styling, I got to explore how different concepts work together in a real project.

I'm continuing to learn, build, and improve with every project!

---

**Built with React by Simranjeet Kaur**

[GitHub Repository](https://github.com/Simran-2080/assembly-endgame) · [Live Demo](https://assemby-endgame-pink.vercel.app/)
