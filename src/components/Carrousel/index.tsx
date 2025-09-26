import { useEffect, useState } from "react";
import { BackgroundImgContainer, CallText, CarrouselContainer, TextContainer } from "./styles"
import PortadaCaras1 from './img/portadaCaras1.png';
import PortadaCaras2 from './img/portadaCaras2.jpg';
import PortadaCaras3 from './img/portadaCaras3.jpg';
import PortadaCaras4 from './img/portadaCaras4.jpg';
import PortadaCaras5 from './img/portadaCaras5.jpg';
export const Carrousel = () => {
    // Array con todas las imágenes
    const carrouselImgs = [
    PortadaCaras1,
    PortadaCaras2,
    PortadaCaras3,
    PortadaCaras4,
    PortadaCaras5,
    ]
    const [seleccion, setSeleccion] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setSeleccion(prevSeleccion => {
                if (prevSeleccion === carrouselImgs.length - 1) {
                    return 0;
                } else {
                    return prevSeleccion + 1;
                }
            });
        }, 3000); 

        return () => clearInterval(interval);
    }, [carrouselImgs.length]);
    return (
        <CarrouselContainer>
            <BackgroundImgContainer loading="lazy" src={carrouselImgs[seleccion]} alt="Imagenes de Notas principales de carrousel " />
            <TextContainer>
                <CallText>Suscríbete y descubre todo lo que pasa detrás de las portadas</CallText>
            </TextContainer>
        </CarrouselContainer>
    )
}