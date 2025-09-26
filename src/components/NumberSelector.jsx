import styled from 'styled-components';

const NumberSelector = ({ error, setError, selectedNumber, setSelectedNumber }) => {
  const arrayNumbers = [1, 2, 3, 4, 5, 6, 7];

  const numberSelectorHandler = (value) => {
    setSelectedNumber(value);
    setError("");
  };

  return (
    <NumberSelectorContainer>
      <p className="error">{error}</p>
      <div className="flex">
        {arrayNumbers.map((value, i) => (
          <BoxWrapper key={i}>
            <Box
              isSelected={selectedNumber === value}
              onClick={() => numberSelectorHandler(value)}
            >
              {value}
            </Box>
            {value === 7 && <p className="lucky">7 is lucky for you</p>}
          </BoxWrapper>
        ))}
      </div>
      <p style={{ fontSize: '24px', fontWeight: '700' }}>Select number</p>
    </NumberSelectorContainer>
  );
};

export default NumberSelector;

const NumberSelectorContainer = styled.div`
  .flex {
    display: flex;
    gap: 24px;
    align-items: flex-start;
  }
  p {
    font-size: 24px;
    font-weight: 700;
  }
  .error {
    color: red;
  }
  .lucky {
    font-size: 24px;
    font-weight: 800;
    color: green;
    margin-top: 4px;
    text-align: center;
  }
`;

const BoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Box = styled.div`
  width: 72px;
  height: 51px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: 27px;
  font-weight: 700;
  background-color: ${(props) => (props.isSelected ? 'black' : 'white')};
  color: ${(props) => (props.isSelected ? 'white' : 'black')};
`;
