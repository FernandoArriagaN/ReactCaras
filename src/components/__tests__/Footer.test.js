import { render } from "@testing-library/react"
import Footer from "../Footer"
import { ThemeProvider } from "styled-components"
import Theme from "../../Theme"


describe('footer component', () => {

    it('should render footer component', () => {
        render(
            <ThemeProvider theme={Theme}>
            <Footer/>
            </ThemeProvider>
        )
    })
})