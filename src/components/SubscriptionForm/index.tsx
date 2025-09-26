import React, { useState } from "react";
import { ButtonForm, ContainerForm, FormSection, ContSub, BgGradient, ImgContainer, InputEmail, InputName, SubscriptionContainer, TitleForm, LabelName, LabelEmail,  SpanName, SpanEmail, SuccessMessage  } from "./styles";


type FormState = {
  name?: string;
  email?: string;
};

const SubscriptionForm = () => {
  const [formData, setFormData] = useState<FormState>({ name: '', email: '' });
  const [error, setError] = useState<FormState>({});
  const [successMessage, setSuccessMessage] = useState<string>('');

  const validEmail = (email: string): boolean => {
    const check = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return check.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formErrors: FormState = {};
    setSuccessMessage('');

    if (!formData.name?.trim()) {
      formErrors.name = 'El nombre es obligatorio';
    }

    if (!formData.email?.trim()) {
      formErrors.email = 'El correo es obligatorio';
    } else if (!validEmail(formData.email)) {
      formErrors.email = 'Correo no válido';
    }

    if (Object.keys(formErrors).length > 0) {
      setError(formErrors);
      setTimeout(() => setError({}), 3000);
    } else {
      setError({});
      setSuccessMessage('Subscripción Exitosa');
      setTimeout(() => setSuccessMessage(''), 4000);
      setFormData({ name: '', email: '' });
    }
  };

  return (
    <ContSub aria-label="Formulario de suscripción">
      <SubscriptionContainer as="article">
        <BgGradient/>
        <FormSection>
          <TitleForm>Recibe lo mejor directo en tu correo</TitleForm>
          <ContainerForm 
            id="subscriptionForm" 
            onSubmit={handleSubmit} 
            role="form"
            aria-labelledby="formTitle"
          >
            <LabelName htmlFor="name">Nombre:</LabelName>
            <InputName
              id="name"
              type="text"
              name="name"
              value={formData.name}
              aria-required="true"
              aria-describedby="nameError"
              onChange={handleChange}
            />
            {error.name && (
              <SpanName 
                id="nameError" 
                role="alert" 
                aria-live="assertive"
              >
                {error.name}
              </SpanName>
            )}

            <LabelEmail htmlFor="email">Correo Electrónico:</LabelEmail>
            <InputEmail
              id="email"
              type="email"
              name="email"
              value={formData.email}
              aria-required="true"
              aria-describedby="emailError"
              onChange={handleChange}
            />
            {error.email && (
              <SpanEmail 
                id="emailError" 
                role="alert" 
                aria-live="assertive"
              >
                {error.email}
              </SpanEmail>
            )}

            <ButtonForm type="submit">Suscribirse</ButtonForm>

            <SuccessMessage 
              id="successMessage" 
              role="status" 
              aria-live="polite"
            >
              {successMessage}
            </SuccessMessage>
          </ContainerForm>
        </FormSection>
        <ImgContainer  aria-hidden="true"/>
      </SubscriptionContainer>
    </ContSub>
  );
};

export default SubscriptionForm;
