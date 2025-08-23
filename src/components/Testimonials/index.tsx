import {  ContainerTestimonials, ImgTestimonial, TestimonialPerson, TestimonialSection, TextTestimonial, TitleCont } from "./styles";

import Testimonial1 from './img/testimonial 1.jpg';
import Testimonial2 from './img/testimonial 2.jpg';

const Testimonials = () => {
    return (
        <TestimonialSection>
            <TitleCont>Lo que dicen nuestros suscriptores</TitleCont>

            <ContainerTestimonials>
                <TestimonialPerson>
                    <ImgTestimonial src={Testimonial1} alt="Foto de Suscriptor A"/>
                    <TextTestimonial>
                        "¡El mejor contenido sobre celebridades y estilo! 
                        Me encanta recibir noticias frescas cada semana."
                    </TextTestimonial>
                    <cite>- Suscriptor A</cite>
                </TestimonialPerson>

                <TestimonialPerson>
                    <ImgTestimonial src={Testimonial2} alt="Foto de Suscriptor B"/>
                    <TextTestimonial>
                        "Es genial estar siempre actualizado con las últimas tendencias. 
                        Totalmente recomendado."
                    </TextTestimonial>
                    <cite>- Suscriptor B</cite>
                </TestimonialPerson>
            </ContainerTestimonials>
        </TestimonialSection>
    )
}

export default Testimonials;
