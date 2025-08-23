import styled from "styled-components";
import Card1Img from "./img/promo1.jpg";
import Card2Img from "./img/promo2.jpg";
import Card3Img from "./img/promo3.jpg";
import Card4Img from "./img/promo4.jpg";

const Beeneficios = styled.section`
  text-align: center;
  margin-bottom: 100px;
`;

const TitleSubscription = styled.h2`
  font-size: 50px;
`;

const Galery = styled.section`
  margin: 0 auto;
  display: flex;
  width: 95%;
  height: 350px;
  border-radius: 15px;
  overflow: hidden;
  box-sizing: border-box;
  flex-direction: row;
  gap: 15px; /* espacio entre las cards */
`;

const BaseCard = styled.div`
  flex: 1;
  height: 100%;
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.4s ease, flex 0.4s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const Card1 = styled(BaseCard)`
  background-image: url(${Card1Img});
`;

const Card2 = styled(BaseCard)`
  background-image: url(${Card2Img});
`;

const Card3 = styled(BaseCard)`
  background-image: url(${Card3Img});
`;

const Card4 = styled(BaseCard)`
  background-image: url(${Card4Img});
`;

export {
  Beeneficios,
  TitleSubscription,
  Galery,
  Card1,
  Card2,
  Card3,
  Card4,
};
