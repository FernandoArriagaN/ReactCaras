import LogoCaras from './img/LogoCarasBlanco.png';
import { HeaderContainer, HeaderSub, HeaderTitle, ImgHeader } from "./styles";

const Header = () => {
  return (
    <HeaderContainer aria-label="Encabezado principal de la página">
      <ImgHeader 
        src={LogoCaras} 
        alt="Logo de CARAS" 
        role="img" 
      />
      <HeaderTitle id="mainTitle">
        Suscríbete a nuestro Newsletter
      </HeaderTitle>
      <HeaderSub>
        Recibe las últimas noticias y tendencias en moda, estilo y celebridades.
      </HeaderSub>
    </HeaderContainer>
  );
};

export default Header;
