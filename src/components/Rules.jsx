import React from 'react'
import styled from 'styled-components';

const Rules = () => {
  return (

    <div>
    <RulesContainer>

      <h2>Game Rules</h2>
      <ul>
        <li>Select a number between 1 and 6.</li>
        <li>Roll the dice by clicking the "Roll Dice" button.</li>
        <li>If the rolled number matches your selected number, you gain points.</li>
        <li>If not, you lose points and must select a new number.</li>
      </ul>
    </RulesContainer>
    </div>
   
  )
}

export default Rules

const RulesContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  margin-top: 10px;
  padding: 20px;
  border: 10px solid #FBF1F1;
  border-radius: 8px;
  background-color: #FBF1F1;

  h2 {
    text-align: center;
    font-size: 20px;
  }

  ul {
    list-style-type: none;
    padding: 0;

    li {
      margin: 10px 0;
      font-size: 18px;
    }
  }
`;