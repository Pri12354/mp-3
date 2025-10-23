import styled from 'styled-components';

const StyledHeader = styled.header`
    background-color: #615D6C;
    font-size: calc(2px + 2vw);
    font-family: Georgia, serif;
    color: aliceblue;
    padding-left: 2vw;
    text-align: left;

    @media screen and (max-width: 1000px) {
        text-align: center;
    }
`;
export default function Header(){
    return(
        //copy header tags everything inside from mp1
        <StyledHeader>
            <h1>Prisha Sharma</h1>
            <p>My Online Resume</p>
        </StyledHeader>
    );
}
