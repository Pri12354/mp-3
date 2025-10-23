import {useDocumentTitle} from "./hooks/useDocumentTitle.tsx";

import styled from 'styled-components';
import {StyledMain} from "./achievements"

const SkillsSection = styled.div`
    text-align: left;
    padding: 2vw;

    p {
        margin: 1.2vw;
        font-size: calc(1px + 1.6vw);
        font-family: Georgia, serif;
    }
`;

export default function Skills() {
    useDocumentTitle('Skills | Resume');
    return (
        <StyledMain>
            <h3>Skills</h3>
            <br/>
            <h4>Technical Skills</h4>
            <SkillsSection>
                <h5>Languages</h5>
                <p>Java, CSS, HTML, Javascript, DART, Python, React.js, TypeScript, SQL, NoSQL</p>
                <h5>Data Science</h5>
                <p>Python-sklearn, Machine Learning Models, CRISPR, Matplotlib, PCA, Kalman Filtering, Pandas</p>
                <h5>Tools</h5>
                <p>Visual Studio Code, GitHub, Microsoft Office, ServiceNow, Azure, Git, LaTex, Rally</p>
                <br/>
            </SkillsSection>
            <h4>Behavioral Skills</h4>
            <SkillsSection>
                <h5>Qualities</h5>
                <p>Communicative, Organized, Team-player, Leader, Attentive, Dilligent, Hard-working, Critical Thinker,
                    time management, Attention to Detail, Analytical</p>
            </SkillsSection>

        </StyledMain>
    )
}