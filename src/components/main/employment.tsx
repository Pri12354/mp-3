import {useDocumentTitle} from "./hooks/useDocumentTitle.tsx";

import styled from 'styled-components';
import {StyledMain} from "./achievements"

const WorkInfo = styled.div`
    text-align: left;
    padding: 2vw;

    li {
        font-size: calc(1px + 1.6vw);
        font-family: Georgia, serif;
    }
`;

export default function Employment(){
    useDocumentTitle('Employment | Resume');
    return (
        <StyledMain>
            <h3>Work Experience</h3>
            <WorkInfo>
                <p>
                    <h4>BU IT Support Specialist | Sep 2023 – Present</h4>
                    <h5>Client Support Specialist</h5>
                    <br/>
                    <ul>
                        <li>Provide technical support to staff and students at the IT lobby, resolving device-related
                            issues and creating tickets.
                        </li>
                        <li>Reply to tickets on ServiceNow, helping staff and faculty with classroom issues, reimaging
                            laptops, and helping new hires.
                        </li>
                    </ul>
                </p>
                <br/>
                <p>
                    <h4>Ryan LLC | May 2025 – Aug 2025</h4>
                    <h5>Data Science Intern</h5>
                    <br/>
                    <ul>
                        <li>Worked with the Intelligent Document Processing (IDP) team to automate labeling and
                            extraction of tax bills using vision-language models; led a proof of concept (PoC)
                            fine-tuning and training of SmolDocling.
                        </li>
                        <li>Designed Python pipelines integrating Label Studio and Tesseract OCR for structured data
                            extraction.
                        </li>
                        <li>Tested Azure Content Understanding and integrated it with the current IDP architecture.</li>
                        <li>Built dashboards using Pandas, Matplotlib, and Excel to visualize field-level extraction
                            accuracy and model performance.
                        </li>
                        <li>Collaborated with engineering teams to define tax validation logic and develop metrics for
                            evaluating model outputs.
                        </li>
                    </ul>
                </p>
                <br/>
                <p>
                    <h4>Broadcom | May 2024 – Aug 2024</h4>
                    <h5>Software Engineering Intern</h5>
                    <br/>
                    <ul>
                        <li>Implemented ML settings page in the WatchTower platform using React, TypeScript, and
                            Broadcom's Precision design system.
                        </li>
                        <li>Leveraged SDK components and ensured quality with unit and end-to-end testing.</li>
                        <li>Used Agile and Scrum methodologies to manage stories in Rally and communicate progress in
                            daily standups.
                        </li>

                    </ul>
                </p>
            </WorkInfo>
        </StyledMain>
    )
}