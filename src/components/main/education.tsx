import {useDocumentTitle} from "./hooks/useDocumentTitle.tsx";
import {StyledMain} from "./achievements"
import styled from 'styled-components';



const EducationInfo = styled.div`
    p {
        border-left: 4px solid #615D6C;
        text-align: left;
        margin: 2vw;
        padding: 1vw;
    }
`;

export default function Education() {
    useDocumentTitle('Education | Resume');
    return (
        <StyledMain>
            <h3>Educational Background</h3>

            <EducationInfo>
                <p>
                    Boston University, Boston, MA <br/>
                    B.A. in Computer Science (Minor: Data Science) <br/>
                    Overall GPA: 3.81 (4.00 scale) | Sept 2023 - May 2026 | Honors: Dean's List
                </p>
                <br/>
                <p>
                    University of Texas at Dallas, Dallas, TX <br/>
                    B.A. in Computer Science <br/>
                    Overall GPA: 4.00 (4.00 scale) | Sept 2022 - May 2023 | Honors: Dean's List
                </p>
                <br/>
                <p>
                    Centennial High School, Frisco, TX <br/>
                    Overall GPA: 4.00 (4.00 scale) | Sept 2018 - May 2022 | Honors: Presidential Award, All A's award,
                    French Honors
                </p>
            </EducationInfo>
        </StyledMain>
    )
}