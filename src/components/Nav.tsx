import {Link} from "react-router";
import styled from 'styled-components';

const StyledNav = styled.nav`
    background-color: #6F8AB7;
    width: 30%;

    @media screen and (max-width: 1000px) {
        width: 100%;
    }
`;

const NavList = styled.ul`
    padding-left: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0 auto;
    

    @media screen and (max-width: 1000px) {
        flex-direction: row;
        justify-content: space-evenly;
    }

    a {
        text-decoration: none;
        font-size: calc(2px + 2vw);
        font-family: Georgia, serif;
        color: navy;
    }
    @media screen and (max-width: 1000px) {
        font-size: calc(8px + 1vw); /* smaller font on mobile */
    }
`;


const NavItem = styled.li`
    margin: 3.5vh;
    background-color: #ACEDFF;
    border: 3px solid #89BBFE;
    padding: 1vw 1vh;

    @media screen and (max-width: 1000px) {
        margin: 0 auto;
        flex: 1;
    }
`;



export default function Nav() {
    return(
        <StyledNav>
            <NavList>
                <NavItem><Link to={`/`}>Home</Link></NavItem>
                <NavItem><Link to={`/education`}>Education</Link></NavItem>
                <NavItem><Link to={`/employment`}>Employment</Link></NavItem>
                <NavItem><Link to={`/achievements`}>Achievements</Link></NavItem>
                <NavItem><Link to={`/projects`}>Projects</Link></NavItem>
                <NavItem><Link to={`/skills`}>Skills</Link></NavItem>
                <NavItem><Link to={`/activities`}>Activities</Link></NavItem>
            </NavList>
        </StyledNav>
    )
}