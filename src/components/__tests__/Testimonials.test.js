import { render } from "@testing-library/react"
import Testimonials from "../Testimonials"
import { ThemeProvider } from "styled-components"
import Theme from "../../Theme"



describe('testimonials component', () => {
    
    
    
    it('should render testimonail component', () =>{
       
       
        render(
            <ThemeProvider theme={Theme}>
            <Testimonials/>
            </ThemeProvider>
        )
    })
})