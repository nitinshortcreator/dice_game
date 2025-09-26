import React from 'react'
import styled from 'styled-components';
import dice from '/assets/dice.png'
import Button from '../styled/Button';

const StartGame = ({ toggle }) => {
    return (
        <Container>
            <div>
                <img src={dice} alt="Dice" />
            </div>
            <div className='content'>
                <h1>Dice Game!</h1>
                <Button onClick={toggle}>Start Game</Button>
            </div>
        </Container>
    )
}

export default StartGame

const Container = styled.div`
  max-width: 1180px;
  display: flex;
  margin: 0 auto;
  height: 100vh;
  align-items: center;

  .content {
    h1 {
        font-size: 76px;
        white-space: nowrap;
    }
  }
`;


