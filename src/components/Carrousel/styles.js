import styled from "styled-components";
export const CarrouselContainer = styled.section `
position: relative; 
display: flex;
flex-direction: column;
align-items: center;
width: 100%;    
height: 31vw;
overflow: hidden;   
`
export const BackgroundImgContainer = styled.img  `
width: 100%;
height: 100%;
object-fit: cover;
object-position: top;
`
export const CallText = styled.p `
text-align: center;
  font-size: clamp(16px, 3vw, 32px); 
  color: #fff;
  font-weight: 800;
`

export const TextContainer = styled.article `
position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
width: 90%;          
max-width: 750px;    
border-radius: 25px;
background: linear-gradient(to bottom, #ff0303d8, #120000);
padding: 2vw;        /* padding relativo al ancho de pantalla */
text-align: center;


`