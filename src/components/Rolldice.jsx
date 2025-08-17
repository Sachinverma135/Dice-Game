
import styled from "styled-components";

const Rolldice = ({roleDice , currentDice}) => {
     

   
    return <>
          <DiceContainer>

            <div className="dice" onClick = {roleDice}>
                <img src={`/images/dice/dice_${currentDice}.png`} alt="dice1" />
            </div>
            <p>Click the dice to roll</p>
         </DiceContainer>

    </>
}
 
   

export default Rolldice;

const DiceContainer = styled.div`
margin-top : 48px;
display:flex;
flex-direction: column;
align-items:center;

.dice{
    cursor: pointer;
}

p{
    font-size: 24px;
}
`;