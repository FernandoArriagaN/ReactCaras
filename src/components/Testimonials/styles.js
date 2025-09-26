import styled,{keyframes}from 'styled-components';const scrollAnimation=keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
`;export const TestimonialsContainer=styled.section`
  width: 90%;
  text-align: center;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;export const SectionTitle=styled.h4`
  background: linear-gradient(213deg,  rgba(237, 30, 30, 0.9) 8.31%, rgba(0, 0, 0, 1) 88.22%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 3rem;
  font-weight: 700;
  font-style: italic;
  margin-bottom: 1rem;
  text-shadow: 0 4px 20px rgba(0,0,0,0.3);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;export const TestimonialsWrapper=styled.article`
  position: relative;
  overflow: hidden;
  height: 400px;
  mask: linear-gradient(
    90deg,
    transparent 0%,
    white 10%,
    white 90%,
    transparent 100%
  );
  -webkit-mask: linear-gradient(
    90deg,
    transparent 0%,
    white 10%,
    white 90%,
    transparent 100%
  );
  
  @media (max-width: 768px) {
    height: 350px;
  }
`;export const TestimonialsTrack=styled.div`
  display: flex;
  animation: ${scrollAnimation} 30s linear infinite;
  gap: 2rem;
  width: fit-content;
`;export const TestimonialCard=styled.div`
  margin-top: 3vw; 
  display: flex;
  flex-direction:column;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2.5rem;
  width: 380px;
  min-width: 380px;
  box-shadow: 
    0 20px 40px rgba(0,0,0,0.1),
    0 8px 25px rgba(0,0,0,0.1);
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(255,255,255,0.2);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
  }

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 
      0 30px 60px rgba(0,0,0,0.15),
      0 15px 35px rgba(0,0,0,0.1);
  }
  
  @media (max-width: 768px) {
    width: 320px;
    min-width: 320px;
    padding: 2rem;
  }
`;export const TestimonialText=styled.p`
  color: #374151;
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 2rem;
  font-weight: 400;
  text-align: left;
`;export const TestimonialAuthor=styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;export const AuthorAvatar=styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  aligth-items: center;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  overflow: hidden;
`;export const AuthorInfo=styled.div`
  text-align: left;
`;export const AuthorName=styled.h3`
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.25rem;
`;export const AuthorPosition=styled.p`
  color: #6b7280;
  font-size: 0.9rem;
`;export const AvatarContainer=styled.img `
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;

`