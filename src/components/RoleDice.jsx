import styled from "styled-components";

const RoleDice = ({ currentDice, rollDice, selectedNumber }) => {
  console.log("selectedNumber in RoleDice:", selectedNumber); // Debugging line

  return (
    <DiceContainer>
      <div className="dice" onClick={rollDice}>
        {selectedNumber === 7 ? (
          <img src={`/assets/dice_7.png`} alt="Dice 7" />
        ) : (
          <img src={`/assets/dice_${currentDice}.png`} alt={`Dice ${currentDice}`} />
        )}
      </div>
      <p className={"message"}>
        {selectedNumber === 7
          ? "jab teko pata h dice me 6 hi side hoti h toh 7 kyu select kiya 🤣 ganda masti toh dekho thala ke bache ki"
          : "Click on dice to roll"}
      </p>
    </DiceContainer>
  );
};

export default RoleDice;

const DiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;

  p {
    font-size: 20px;
    text-align: center;
    margin-top: 10px;
  }

  .dice {
    cursor: pointer;
  }

  .dice img {
    width: 150px;
    height: auto;
  }
  .message{
    font-size: 26px;
    font-weight: 600;
  }
`;
