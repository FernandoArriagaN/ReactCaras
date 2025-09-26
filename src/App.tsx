import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SubscriptionForm from './components/SubscriptionForm';
import { ThemeProvider } from 'styled-components';
import Theme from './Theme';
import GlobalStyles from './Theme/GlobalStyles';
import ScrollSection from './components/ScrollStack';
import { TestimonialsSection } from './components/Testimonials';
import { Carrousel } from './components/Carrousel';





function App() {

  return (

    <ThemeProvider theme={Theme}>
    <GlobalStyles/>
      <main className="App">
          <Header/>
          <Carrousel/>
          <ScrollSection/>
          <SubscriptionForm/>
          <TestimonialsSection/>
          <Footer/>
      </main>
    </ThemeProvider>
  );
}




export default App;
