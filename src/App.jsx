import { languages } from "./languages"
import { useState } from "react"
import { clsx } from "clsx"
import { getFareWellText, getRandomWord } from "./utils"
import  ReactConfetti from "react-confetti"
import { useWindowSize } from 'react-use'

export default function App() {

  //States
  const [currentWord, setCurrentWord] = useState(() => getRandomWord())
  const [guessLetters, setGuessLetters] = useState([])

   //Derived States
  const wrongGuessCount = guessLetters.filter(letter => !currentWord.includes(letter)).length;
  const isLost = wrongGuessCount >= languages.length - 1
  const isWon = currentWord.split("").every(letter => guessLetters.includes(letter))
  const gameOver = isLost || isWon
  const lastGuessLetter = guessLetters[guessLetters.length - 1]
  const wrongGuess = lastGuessLetter && !currentWord.includes(lastGuessLetter)
  const wordSize = currentWord.length
  const numGuessesLeft = (languages.length - 1) - wrongGuessCount
  
  //Constant values to use
  const { width, height } = useWindowSize()
  const alphabets = "abcdefghijklmnopqrstuvwxyz"

  //Pre displayed letter
  function displayLetter(index){
    if(wordSize === 4){
        if(index === 1) {
          keyboardHandler(currentWord[index])
          return true;
        }
    } else if(wordSize === 5){
      if(index === 3){
        keyboardHandler(currentWord[index])
        return true;
      }
    }else if(wordSize === 6){
      if(index === 1 || index === 4) {
        keyboardHandler(currentWord[index])
        return true; 
      }
       
    }else if(wordSize === 7 || wordSize === 8){
      if(index === 2 || index === 5) {
        keyboardHandler(currentWord[index])
        return true;
      }
    }
  }

  //keyboard Handler: add clicked letter to guessLetters array
  function keyboardHandler(letter) {
    if(!guessLetters.includes(letter)){
      setGuessLetters(prevGuessLetters => [...prevGuessLetters, letter])
    } 
  }

  //Keyboard 
  const keyboard = alphabets.split("").map(letter => {
    const isGuessed = guessLetters.includes(letter)
    const isCorrect = currentWord.includes(letter)
    const className = clsx({
      correct: isGuessed && isCorrect,
      Wrong: isGuessed && !isCorrect
    })

    return <button 
    aria-disabled={guessLetters.includes(letter)}
    aria-label={`Letter ${letter}`}
    disabled = {gameOver} 
    className={className} 
    key={letter} 
    onClick={() => keyboardHandler(letter)}>{letter.toUpperCase()}</button>
  })

  const wordElements = currentWord.split("").map((letter, index) => {
    const letterDisplay = displayLetter(index) || isLost || guessLetters.includes(letter)
    const className = clsx(!displayLetter(index) && isLost && !guessLetters.includes(letter) && "notGuessedLetter")
    return <span className={className} key={index}>{letterDisplay ? letter.toUpperCase() : ""}</span>
  })


  const languageList = languages.map((lang, index) => {

    const isLost = index < wrongGuessCount
    const style = { backgroundColor: lang.backgroundColor, color: lang.color }
    const className = clsx(isLost && "lost")
    return <span className={className} key={lang.name} style={style} >{lang.name}</span>
  })

  function currentStatus() {
    if (!gameOver && wrongGuess){
      const language = languages[wrongGuessCount - 1].name
      return <h2 className="farewell-msg">{getFareWellText(language)}</h2>
    }
    else if (gameOver && isWon) {
      return <>
        <h2>You win!</h2>
        <p>Well done! 🎉</p>
      </>
    }
    else if (gameOver && isLost) {
     return <>
        <h2>Game over!</h2>
        <p>You lose! Better start learning Assembly 😭</p>
      </>
    }
    
    return null

  }

  const statusClassName = clsx("statusSection", {
    isLost : isLost,
    isWon : isWon,
    wrongGuess : !gameOver && wrongGuess
  }
  )

  //Reset game
  function resetGame(){
    setCurrentWord(getRandomWord())
    setGuessLetters([])
  }

return (
  <main>
    {isWon && <ReactConfetti
        recycle={false}
        numberOfPieces={1000}
        width={width}
        height={height}
     />}
    <header>
      <h2>Assembly: Endgame</h2>
      <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
    </header>

    <section   aria-live="polite"
                role="status"
                className={statusClassName}>
          {currentStatus()}
    </section>

    <section className="languageList">
      {languageList}
    </section>

    <section className="currentWord">
      {wordElements}
    </section>

     {/* Combined visually-hidden aria-live region for status updates */}
     <section
                className="sr-only"
                aria-live="polite"
                role="status"
            >
                <p>
                    {currentWord.includes(lastGuessLetter) ?
                        `Correct! The letter ${lastGuessLetter} is in the word.` :
                        `Sorry, the letter ${lastGuessLetter} is not in the word.`
                    }
                    You have {numGuessesLeft} attempts left.
                </p>
                <p>Current word: {currentWord.split("").map(letter =>
                    guessLetters.includes(letter) ? letter + "." : "blank.")
                    .join(" ")}</p>

            </section>

    <section className="keyboard">
      {keyboard}
    </section>

    {gameOver && <button className="newGameBtn" onClick={resetGame}>New Game</button>}

  </main>
)

}