import styled from 'styled-components';
import {Link} from "react-router";

const StyledFooter = styled.footer`
    background-color: #615D6C;
    font-size: calc(2px + 2vw);
    font-family: Georgia, serif;
    color: aliceblue;
    padding: 1vw;
    text-align: center;

    a {
        color: aliceblue;
    }
`;

export default function Footer() {
    return (
        <StyledFooter>
            <p>
                All rights reserved by Prisha Sharma:{" "}
                <Link to="/credits">Credits</Link> &#169;
            </p>
        </StyledFooter>
    );
}
