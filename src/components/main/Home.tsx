
import styled from 'styled-components';
import {useDocumentTitle} from "./hooks/useDocumentTitle.tsx";
import {StyledMain} from "./achievements"

const Intro = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2vw;
    padding: 2vw;

    @media screen and (max-width: 1000px) {
        flex-direction: column;
        text-align: center;
    }
`;

const IntroImage = styled.img`
    max-width: 50%;
    display: block;

    @media screen and (max-width: 1000px) {
        max-width: 80%;
    }
`;

const IntroText = styled.div`
    text-align: left;
    font-size: calc(2px + 2vw);
    font-family: Georgia, serif;

    @media screen and (max-width: 1000px) {
        text-align: center;
    }
`;

export default function Home() {
    useDocumentTitle('Home | Resume');
    return (
        <StyledMain>
            <h3>Home</h3>
            <Intro>
                <IntroImage src="/images/prisha-picture.jpg" alt="Prisha's professional picture"/>
                <IntroText>
                    <p>My name is Prisha Sharma, and I am a senior at Boston University majoring in
                        Computer Science with a minor in Data Science. I want to pursue a career in
                        Data Science and am currently targeting full-time roles in Data Analytics and
                        Data Engineering.
                    </p>
                </IntroText>
            </Intro>
            <p>Welcome to my website, here you will find
                my <u><em><strong>Educational</strong></em></u> and <u><em><strong>Employment</strong></em></u> history;
                as well as other information that might be of interest to you.</p>
        </StyledMain>
    )
}