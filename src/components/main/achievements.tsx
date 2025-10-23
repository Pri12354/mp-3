import {useDocumentTitle} from "./hooks/useDocumentTitle.tsx";

import styled from 'styled-components';

export const StyledMain = styled.main`
    background-color: #CAE5FF;
    width: 70%;
    flex: 1;
    font-size: calc(2px + 2vw);

    @media screen and (max-width: 1000px) {
        width: 100%;
    }
`;

const AchievementsInfo = styled.div`
    ul {
        list-style: none;
    }

    li {
        border-left: 4px solid #615D6C;
        text-align: left;
        margin: 2vw;
        padding: 1vw;
    }
`;

export default function Achievements() {
    useDocumentTitle('Achievements | Resume');
    return (
        <StyledMain>
            <h3>Achievements</h3>
            <AchievementsInfo>
                <ul>
                    <li>BPA (Business Professionals of America) state contender and regionals winner</li>
                    <br/>
                    <li>DECA state contender and regionals winner</li>
                    <br/>
                    <li>2nd Place in Hack Utd (3rd largest hackathon in the US) for the RingCentral Challenge</li>
                    <br/>
                    <li>First place for SWE (Women in Engineering) Match for Long-Term CS project</li>
                    <br/>
                    <li>French Honors Award</li>
                    <br/>
                    <li>College Board AP Capstone Award</li>
                </ul>
            </AchievementsInfo>
        </StyledMain>
    )
}