import ScrollStack, { ScrollStackItem } from './script.min'
import promo1 from './img/pink.png';
import promo2 from './img/red.png';
import promo3 from './img/purple.png';
import promo4 from './img/gray.png';
import { ImgPromoContainer, TextContent, TitleStackItem, TitleStackSection } from './styles';
const ScrollSection = () => {
  return (

    <>
    <TitleStackSection>Porque suscribirte es más que recibir noticias: <br/>es vivir la experiencia CARAS</TitleStackSection>
    
    <ScrollStack useWindowScroll={true} onStackComplete={() => {}}>
    <ScrollStackItem bgImage="linear-gradient(150deg, rgba(225, 153, 170, 1) 40%, rgba(255, 192, 203, 0.253) 100%)">
        <TextContent>
        <TitleStackItem>Acceso Exclusivo</TitleStackItem>
        <p>“¡¡Enterate de Noticias <br/>
        de celebridades y <br/>
        tendencias antes que nadie!!”.</p>
        </TextContent>
      <ImgPromoContainer loading='lazy' alt='Suscriptora CARAS accediendo a noticias exclusivas de celebridades' src={promo1} />
  
    </ScrollStackItem>
    <ScrollStackItem  bgImage="linear-gradient(150deg, rgba(145, 6, 150, 0.7) 40%, rgba(255, 76, 186, 0.25) 100%)">
      <TextContent>
        <TitleStackItem>Experiencias Unicas</TitleStackItem>
        <p>“¡¡Acceso a Eventos y  <br/>
        promociones exclusivas!!”
        </p>
      </TextContent>
        <ImgPromoContainer loading='lazy' alt='Suscriptora CARAS accediendo a Experiencias Unicas' src={promo2} />
      
    </ScrollStackItem>
    <ScrollStackItem bgImage="linear-gradient(150deg, rgba(7, 238, 255, 0.7) 40%, rgba(3, 73, 100, 0.25) 100%)">
       <TextContent>
        <TitleStackItem>Inspiración y Estilo</TitleStackItem>
        <p>“Consejos de moda, belleza e<br/>
        historias impactantes”</p>
      </TextContent>
      <ImgPromoContainer loading='lazy' alt='Suscriptora CARAS accediendo a noticias de estilo e imagen' src={promo3} />
  
    </ScrollStackItem>
    <ScrollStackItem bgImage="linear-gradient(150deg, rgba(97, 97, 97, 0.7) 40%, rgba(255, 255, 255, 0.25) 100%)">
      <TextContent>
        <TitleStackItem>Reportajes</TitleStackItem>
        <p>“¡¡Análisis de actualidad <br/>
          e historias impactantes!!”
        </p>
      </TextContent>  
    <ImgPromoContainer loading='lazy' alt='Suscriptora CARAS opteniendo los mejores Reportajes' src={promo4} />
  
    </ScrollStackItem>
    </ScrollStack>
    </>
  );
};

export default ScrollSection;
