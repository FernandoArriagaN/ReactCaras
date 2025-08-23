import styled from "styled-components";

const TestimonialSection = styled.section`
    margin: 50px;
`;

const ContainerTestimonials = styled.div`
    display: flex;
    justify-content: space-evenly;
    flex-wrap: wrap;
    gap: 20px;
`;

const TitleCont = styled.h2`
    font-family: ${props => props.theme.fonts.SecondaryText};
    text-align: center;
    font-size: 30px;
    margin-bottom: 50px;
`;

const TextTestimonial = styled.p`
    text-align: center;
    font-size: 18px;
    margin-bottom: 20px;
    line-height: 1.4;
`;

const TestimonialPerson = styled.article`
    background-color: ${props => props.theme.colors.button};
    padding: 20px;
    text-align: center;
    width: 300px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
`;

const ImgTestimonial = styled.img`
    width: 120px;
    height: 120px;
    border-radius: 50%;
    margin-bottom: 30px;
    object-fit: cover;
`;

export {
    TestimonialSection,
    ContainerTestimonials,
    TitleCont,
    TextTestimonial,
    TestimonialPerson,
    ImgTestimonial
};
