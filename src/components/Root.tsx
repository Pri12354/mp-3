import Nav from "./Nav.tsx";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import {Route, Routes} from "react-router";
import Home from "./main/Home.tsx";
import Employment from "./main/employment.tsx";
import Education from "./main/education.tsx";
import Achievements from "./main/achievements.tsx";
import Skills from "./main/skills.tsx";
import Projects from "./main/projects.tsx";
import Activities from "./main/activities.tsx";
import styled, {createGlobalStyle} from "styled-components";

const GlobalStyles = createGlobalStyle`
    *{
    margin: 0;
    box-sizing: border-box;
    }
`;
const PageWrapper = styled.div`
    width: 100vw;
    margin: 0 auto;
    text-align: center;
    height: 100vh;
    color: #3d4680;
    display: flex;
    flex-direction: column;
`;

const Container = styled.div`
    display: flex;
    flex-direction: row;
    // fill remaining space
    flex: 1;
    width: 100%;
    font-size: calc(2px + 2vw);
    font-family: Georgia, serif;

    @media screen and (max-width: 1000px) {
        flex-direction: column;
    }
`;

export default function Root() {
    return (
        <>
            <GlobalStyles />
            <PageWrapper>
                <Header/>
                <Container>
                    <Nav/>
                    <Routes>
                        <Route path={`/`} element={<Home/>}/>
                        <Route path={`/education`} element={<Education/>}/>
                        <Route path={`/employment`} element={<Employment/>}/>
                        <Route path={`/achievements`} element={<Achievements/>}/>
                        <Route path={`/skills`} element={<Skills/>}/>
                        <Route path={`/projects`} element={<Projects/>}/>
                        <Route path={`/activities`} element={<Activities/>}/>
                    </Routes>
                </Container>
                <Footer/>
            </PageWrapper>
        </>
    )
}