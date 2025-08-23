import styled from "styled-components";

const FooterContainer = styled.footer`
    display: flex;
    background-color: ${props => props.theme.colors.PrimaryColor};
    color: ${props => props.theme.colors.BtColor};
    text-align: center;
    padding: 20px;
    flex-direction: row;
    justify-content: space-around;
    flex-wrap: wrap;
    align-items: stretch;
    min-height: 170px;
`;

const ContainerRedes = styled.section`
    display: flex;
    width: 200px;
    margin-bottom: 20px;
    flex-direction: column;
    justify-content: space-around;
`;

const ContNavRedes = styled.nav`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
`;

const IconFb = styled.img`
    width: 50px;
    cursor: pointer;
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.3);
    }
`;

const IconIg = styled.img`
    width: 36px;
    cursor: pointer;
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.3);
    }
`;

const IconX = styled.img`
    width: 50px;
    cursor: pointer;
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.3);
    }
`;

const ContainerRelease = styled.section`
    display: flex;
    flex-direction: column;
    justify-content: space-around;
`;

const ReleaseLink = styled.a`
    text-decoration: none;
    color: ${props => props.theme.colors.BtColor};
    cursor: pointer;
    font-weight: 800;

    &:hover {
        text-decoration: underline;
    }
`;

export {
    FooterContainer,
    ContainerRedes,
    ContNavRedes,
    IconFb,
    IconIg,
    IconX,
    ContainerRelease,
    ReleaseLink,
};
