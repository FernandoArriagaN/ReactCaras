import { render } from "@testing-library/react"
import FeatureSection from "../FeaturedSection"


describe('featured section', () => {
    it('should render featured component', () => {
        render(
            <FeatureSection/>
        )
    })
})