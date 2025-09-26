import styled from "styled-components";

const Button = styled.button`

  padding: 10px 18px;
  background: black;
  border-radius: 5px;
  color: white;
  border: none;
  cursor: pointer;
    border: 1px solid transparent;
    transition: 0.5s background ease-in;



  &:hover {
    background: white;  
    border: 1px solid black;
    color: black;
    transition: 0.3s background ease-in;
  }
`;

export default Button;