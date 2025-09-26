import React from 'react'
import StartGame from './components/StartGame';
import GamePlay from './components/GamePlay';


const App = () => {

  const [gameStarted, setGameStarted] = React.useState(false);

  const toggleGamePlay = () => {
    setGameStarted((prev) => !prev);
  }

  return (
    <div>

      {gameStarted ? <GamePlay /> : <StartGame
        toggle={toggleGamePlay}
      />}
    </div>
  )
}

export default App

