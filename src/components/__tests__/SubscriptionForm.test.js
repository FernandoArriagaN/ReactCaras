import { fireEvent, render, screen } from "@testing-library/react"
import SubscriptionForm from "../SubscriptionForm"
import { ThemeProvider } from "styled-components"
import Theme from "../../Theme"



describe('subscription component', () => {

    it('should render subscrition component', () => {

        render(
            <ThemeProvider theme={Theme}>
            <SubscriptionForm/>
            </ThemeProvider>
        )

        
    })

    
    it('should be test the email', () => {

        render(
             <ThemeProvider theme={Theme}>
            <SubscriptionForm/>
            </ThemeProvider>
        )

        const InputName = screen.getByTestId("name");
        const InputEmail = screen.getByTestId("email");
        const form = screen.getByTestId("form")

        fireEvent.change(InputName, {target:{value: "juan"}})
        fireEvent.change(InputEmail, {target: {value: "correo@hotmail.com"}})
        fireEvent.submit(form)


       expect(screen.getByText("Subscripción Exitosa")).toBeInTheDocument();
    })

    
    
})