import React, { useState } from 'react'
import styled from 'styled-components'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import RoleDice from './RoleDice'
import Button from '../styled/Button'
import Rules from './Rules'

const GamePlay = () => {
    const [score, setScore] = useState(0);
    const [selectedNumber, setSelectedNumber] = useState();
    const [currentDice, setCurrentDice] = useState(1);
    const [error, setError] = useState("");
    const [showRules, setShowRules] = useState(false);

    const generateRandomNumber = (min, max) => {
        return Math.floor(Math.random() * (max - min)) + min;
    };

    const rollDice = () => {
        if (!selectedNumber) {
            setError("Please select a number before rolling the dice.");
            return;
        }
        setError("");

        const randomNumber = generateRandomNumber(1, 7);
        setCurrentDice(randomNumber);


        if (selectedNumber === randomNumber) {
            setScore(prev => prev + randomNumber);
        } else {
            setScore(prev => prev - 2);
            setSelectedNumber(undefined);
        }
    };

    return (
        <Main>
            <div className="top_section">
                <TotalScore score={score} />
                <NumberSelector error={error} setError={setError} selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber} />
            </div>
            <RoleDice currentDice={currentDice} rollDice={rollDice} selectedNumber={selectedNumber} />

<div className="btn">
  <Button onClick={() => setScore(0)}>Reset</Button>
  <Button onClick={() => setShowRules(prev => !prev)}>
    {showRules ? "Hide Rules" : "Show Rules"}
  </Button>
</div>
{showRules && <Rules />}

        </Main>
    )
}

const Main = styled.div`
.top_section{
    display: flex;
    justify-content: space-around;
    align-items: center;
    background-color: #f5f5f5;
}

.btn{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
}
`;

export default GamePlay
