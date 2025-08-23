import { 
    ContainerRedes, 
    ContainerRelease, 
    ContNavRedes, 
    FooterContainer, 
    IconFb, 
    IconIg, 
    IconX, 
    ReleaseLink 
} from "./styles";

import FbIcon from './img/FbIcon.png';
import IgIcon from './img/InstagramIcon.png';
import XIcon from './img/XIcon.png';

const Footer = () => {
    return (
        <FooterContainer>
            
            <ContainerRedes>
                <h2>Redes Sociales</h2>
                <ContNavRedes aria-label="Redes sociales de Caras México">
                    <a 
                        href="https://www.facebook.com/Revista.Caras/?locale=es_LA" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="Facebook Caras México"
                    >
                        <IconFb src={FbIcon} alt="Facebook" /> 
                    </a>
                    <a 
                        href="https://www.instagram.com/carasmexico"
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="Instagram Caras México"
                    >
                        <IconIg src={IgIcon} alt="Instagram" />
                    </a>
                    <a 
                        href="https://x.com/carasmexico"
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="Twitter/X Caras México"
                    >
                        <IconX src={XIcon} alt="Twitter/X" />
                    </a>
                </ContNavRedes>
            </ContainerRedes>

       
            <ContainerRelease>
                <h2>Contacto</h2>
                <p>Correo: <a href="mailto:contacto@caras.com">contacto@caras.com</a></p>
                <nav aria-label="Enlaces legales">
                    <ReleaseLink 
                        href="https://bases.editorialtelevisa.com.mx/caras/#aviso"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Términos y Condiciones
                    </ReleaseLink>
                </nav>
            </ContainerRelease>
        </FooterContainer>
    );
}

export default Footer;
