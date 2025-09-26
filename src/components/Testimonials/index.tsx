import {
  TestimonialsContainer,
  SectionTitle,
  TestimonialsWrapper,
  TestimonialsTrack,
  TestimonialCard,
  TestimonialText,
  TestimonialAuthor,
  AuthorAvatar,
  AuthorInfo,
  AuthorName,
  AuthorPosition,
  AvatarContainer,
} from './styles';

import valeriaMontes from "./img/valeriaMontes.jpg";
import isabelaVargas from "./img/isabelaVargas.jpg";
import mateoRuiz from "./img/mateoRuiz.jpg";
import sofia from "./img/sofia.jpg";

const testimonials = [
  {
    text: "CARAS México es mi guía para el glamour. Cada edición captura la esencia de la moda mexicana con un toque global. ¡Sus reseñas de Fashion Week me inspiran a arriesgarme y brillar en cada evento!",
    name: "Valeria Montes",
    position: "Influencer y Actriz",
    avatar: valeriaMontes
  },
  {
    text: "Leer CARAS es como asistir a una gala exclusiva. Su forma de retratar el lujo y la elegancia mexicana me motiva a elevar mi estilo. ¡Es la biblia del buen gusto en México!",
    name: " Isabella Vargas",
    position: "Presentadora",
    avatar: isabelaVargas
  },
  {
    text: "CARAS México me mantiene conectado con las tendencias que importan. Desde NYFW hasta diseñadores locales, su visión celebra el talento mexicano como nadie. ¡Siempre es mi primera lectura en el avión!",
    name: "Mateo Ruiz",
    position: "Musico",
    avatar: mateoRuiz
  },
  {
    text: "Como amante de la belleza sostenible, CARAS México es mi referencia. Sus artículos sobre marcas eco-friendly y looks vibrantes me ayudan a crear contenido auténtico. ¡Es pura inspiración!",
    name: "Sofia Herrera",
    position: " Beauty Influencer",
    avatar: sofia
  }
];

export const TestimonialsSection = () => {
  return (
    <>
      <TestimonialsContainer>
        <SectionTitle>Suscriptores reales, experiencias reales</SectionTitle> 
        <TestimonialsWrapper>
          <TestimonialsTrack>
            {/* Primera serie */}
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={`first-${index}`}>
                <TestimonialText>{testimonial.text}</TestimonialText>
                <TestimonialAuthor>
                  <AuthorAvatar> <AvatarContainer loading='lazy' src={testimonial.avatar} alt="Imagen del susbcriptor de la reseña" /></AuthorAvatar>
                  <AuthorInfo>
                    <AuthorName>{testimonial.name}</AuthorName>
                    <AuthorPosition>{testimonial.position}</AuthorPosition>
                  </AuthorInfo>
                </TestimonialAuthor>
              </TestimonialCard>
            ))}
            
            {/* Segunda serie para scroll infinito */}
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={`second-${index}`}>
                <TestimonialText>{testimonial.text}</TestimonialText>
                <TestimonialAuthor>
                  <AuthorAvatar> <AvatarContainer src={testimonial.avatar} alt="Imagen del susbcriptor de la reseña" /></AuthorAvatar>
                  <AuthorInfo>
                    <AuthorName>{testimonial.name}</AuthorName>
                    <AuthorPosition>{testimonial.position}</AuthorPosition>
                  </AuthorInfo>
                </TestimonialAuthor>
              </TestimonialCard>
            ))}
          </TestimonialsTrack>
        </TestimonialsWrapper>
      </TestimonialsContainer>
    </>
  );
};


