import {useDocumentTitle} from "./hooks/useDocumentTitle.tsx";

import styled from 'styled-components';
import {StyledMain} from "./achievements"



const ActivitiesInfo = styled.div`
    text-align: left;
    padding: 2vw;

    li {
        font-size: calc(1px + 1.6vw);
        font-family: Georgia, serif;
    }
`;

export default function Activities() {
    useDocumentTitle('Activities | Resume');
    return (
        <StyledMain>
            <h3>Activities</h3>
            <ActivitiesInfo>
                <p>
                    <h4>UPE - CS Honor Society at Boston University</h4>
                    <h5>Member and Recruitment Committee</h5>
                    <br/>
                    <ul>
                        <li>Look for ways to get more members to join and engage in UPE</li>
                        <li>Conducting interviews of any potential candidates based on applicants technical
                            background.
                        </li>
                        <li>Participating in weekly meetings for technical workshops, challenges, etc</li>
                    </ul>
                </p>
                <br/>
                <p>
                    <h4>Frisco Family Services</h4>
                    <h5>Volunteer</h5>
                    <br/>
                    <ul>
                        <li>Worked in Frisco Resale to organize items like clothes and books so that the customers could
                            buy them at a lower price.
                        </li>
                        <li>Worked in the food pantry to distribute food and groceries to economically disadvantaged
                            people.
                        </li>
                    </ul>
                </p>
                <br/>
                <p>
                    <h4>Women in Engineering (SWE)</h4>
                    <h5>Member</h5>
                    <br/>
                    <ul>
                        <li>Attending club events and workshops.</li>
                    </ul>
                </p>
            </ActivitiesInfo>
        </StyledMain>
    )
}