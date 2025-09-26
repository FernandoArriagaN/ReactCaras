import styled from "styled-components";export const ScrollStackScroller=styled.section `
  position: relative;
  width: 100%;
  overflow-x: visible;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
  -webkit-transform: translateZ(0);
  transform: translateZ(0);
  will-change: scroll-position;
`
export const ScrollStackInner=styled.article `
  min-height: 100vh;
`
export const ScrollStackCardWrapper=styled.div `
  position: relative;
  justify-items: center;
`
export const ScrollStackCard=styled.div `
  display: flex;
  align-items: center;
  justify-content: space-between; 
  transform-origin: top center;
  will-change: transform, filter;
  backface-visibility: hidden;
  transform-style: preserve-3d;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.1);
  
  height: 20rem;
  width: 100%;
  margin: 30px 0;
  padding: 3rem;
  border-radius: 40px;
  box-sizing: border-box;
  margin-bottom: 30vw;
  -webkit-transform: translateZ(0);
  transform: translateZ(0);
  position: relative;
  transition: transform 0.5s ease-out, filter 0.5s ease-out;
`
export const ScrollStackEnd=styled.div `
  width: 100%;
  height: 1px;
`
export const ImgPromoContainer=styled.img `
  width: 25vw; 
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 67%, rgba(0, 0, 0, 0) 90%);
    -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 67%, rgba(0, 0, 0, 0) 90%);
`
export const TextContent=styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  text-align: center;
  font-size: 2vw;
  margin-left: 3vw;
`
export const TitleStackItem=styled.h3 `
  margin-bottom: 3vw;
  background: linear-gradient(213deg,  rgba(237, 30, 30, 0.9) 8.31%, rgba(0, 0, 0, 1) 88.22%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
`
export const TitleStackSection=styled.h2`
  width: 80%;
  margin: 0 auto;
  margin-top: 5vw;
  background: linear-gradient(213deg,  rgba(237, 30, 30, 0.9) 8.31%, rgba(0, 0, 0, 1) 88.22%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-align:center; 
  font-size: 3rem;
  font-weight: 700;
  font-style: italic;
  margin-bottom: 1rem;
  text-shadow: 0 4px 20px rgba(0,0,0,0.3);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`