import { render } from "@testing-library/react"
import Header from "../Header"
import { ThemeProvider } from "styled-components"
import Theme from "../../Theme"




describe('header component', () => {

    it('should render header component', () => {

        render(
        <ThemeProvider theme={Theme}>
        <Header/>
        </ThemeProvider>
        )
    })
    
})