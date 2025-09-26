import styled from "styled-components";
const HeaderContainer = styled.header`
    font-family: ${props => props.theme.fonts.PrimaryText};
    text-align: center;
    padding: 20px;
    background: linear-gradient(0deg,  rgba(237, 30, 30, 0.9) 8.31%, rgba(0, 0, 0, 1) 88.22%);
    color: ${props => props.theme.colors.button};
    display: flex;
    flex-direction: column;
    @media (max-width: 768px) {
    align-items: center;
  }
`;
const ImgHeader = styled.img`
    width: 250px;
`;
const HeaderTitle = styled.h1`
    font-size: 3.5em;
    margin: 0 auto;
    font-weight: bold;
    color: #fff;
`;
const HeaderSub = styled.p`
    font-family: ${props => props.theme.fonts.SecondaryText};
    font-size: 1.2em;
    margin: 5px 0;
    color: #fff;
`;
export {
    HeaderContainer,
    ImgHeader,
    HeaderTitle,
    HeaderSub
};
