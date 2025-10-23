import { useState } from 'react';
import styled from 'styled-components';
import { useColorChanger } from "./hooks/useColorChanger.tsx";
import { useDocumentTitle } from "./hooks/useDocumentTitle.tsx";
import {StyledMain} from "./achievements"

const ProjectInfo = styled.div`
    text-align: left;
    padding: 2vw;

    li {
        font-size: calc(1px + 1.6vw);
        font-family: Georgia, serif;
    }
`;

const Calculator = styled.div`
    background-color: #fff6db;
    border: 3px solid #ffd36b;
    padding: 2vw;
    margin-top: 4vh;
    font-family: Georgia, serif;
    text-align: center;
    border-radius: 10px;

    @media screen and (max-width: 1000px) {
        width: 100%;
        margin-top: 2vh;
        padding: 5vw;
        border-radius: 0;
        box-sizing: border-box;
        font-size: calc(2px + 3vw);
    }
`;

const CalcRow = styled.div`
    margin: 1vh;
    display: flex;
    flex-direction: column;
    align-items: center;

    @media screen and (max-width: 1000px) {
        width: 100%;
        margin: 1vh;
    }
`;

const ButtonRow = styled(CalcRow)`
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1vw;

    @media screen and (max-width: 1000px) {
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        gap: 2vw;
    }
`;

const CalcInput = styled.input`
    font-size: calc(2px + 2vw);
    padding: 0.5vw;
    margin: 0.5vw;
    border-radius: 5px;
    border: 2px solid #ccc;
    width: 50%;
    max-width: 200px;

    @media screen and (max-width: 1000px) {
        width: 80%;
        font-size: calc(10px + 3vw);
        padding: 1vw;
        max-width: 100%;
    }
`;

const CalcButton = styled.button`
    font-size: calc(2px + 2vw);
    background-color: #ffe58a;
    border: 2px solid #ffb703;
    border-radius: 6px;
    padding: 0.5vw 1vw;
    cursor: pointer;
    

    @media screen and (max-width: 1000px) {
        width: 40%;
        margin: 1vw;
        font-size: calc(2px + 3vw);
    }
`;

const Output = styled.h4`
    font-size: calc(14px + 1vw);
    margin-top: 1vh;
    color: navy;

    @media screen and (max-width: 1000px) {
        font-size: calc(12px + 2vw);
        margin-top: 2vh;
    }
`;

export default function Projects() {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState('Result');

    const resultColor = useColorChanger(result);

    const getValues = () => {
        const a = Number(num1);
        const b = Number(num2);
        return [a, b];
    };

    const addNumbers = () => {
        const [a, b] = getValues();
        setResult(`Result: ${a + b}`);
    };

    const subtract = () => {
        const [a, b] = getValues();
        setResult(`Result: ${a - b}`);
    };

    const multiply = () => {
        const [a, b] = getValues();
        setResult(`Result: ${a * b}`);
    };

    const divide = () => {
        const [a, b] = getValues();
        if (b === 0) {
            setResult("Cannot divide by zero!");
        } else {
            setResult(`Result: ${a / b}`);
        }
    };

    const power = () => {
        const [a, b] = getValues();
        let powerResult = 1;
        for (let i = 0; i < b; i++) {
            powerResult *= a;
        }
        setResult(`Result: ${powerResult}`);
    };

    const clearAll = () => {
        setNum1('');
        setNum2('');
        setResult('Result');
    };

    useDocumentTitle('Projects | Resume');

    return (
        <StyledMain>
            <h3>Projects</h3>
            <ProjectInfo>
                <p>
                    <h4>SWE Match (Long-Term Project) | Sept 2022 – May 2023</h4>
                    <br/>
                    <ul>
                        <li>Designed an ML framework using K-means clustering for ovarian cancer diagnosis with slide
                            images and tabular data.
                        </li>
                        <li>Conducted statistical analysis using Matplotlib and Scikit-learn to identify data patterns
                            and improve algorithm reliability.
                        </li>
                        <li>Built a survival analysis model achieving 86% accuracy using clinical tabular datasets.</li>
                        <li>Won 1st place among 8 teams after presenting the prototype to industry professionals.</li>
                    </ul>
                </p>
                <br/>
                <p>
                    <h4>UTDStudy (Hackathon Project – HackUTD) | Nov 2022</h4>
                    <h5>Software Engineering Intern</h5>
                    <br/>
                    <ul>
                        <li>Developed an exam study app in Java with calendar, file sharing, chat, and video/audio call
                            features.
                        </li>
                        <li>Built a project showcase website using HTML, CSS, and JavaScript.</li>
                        <li>Won 2nd place in the RingCentral challenge at HackUTD, the 3rd largest U.S. hackathon.</li>
                    </ul>
                </p>
            </ProjectInfo>
            <Calculator>
                <h3>Calculator</h3>

                <CalcRow>
                    <label htmlFor="num1">First Number:</label>
                    <CalcInput
                        type="text"
                        id="num1"
                        value={num1}
                        onChange={(e) => setNum1(e.target.value)}
                    />
                </CalcRow>

                <CalcRow>
                    <label htmlFor="num2">Second Number:</label>
                    <CalcInput
                        type="text"
                        id="num2"
                        value={num2}
                        onChange={(e) => setNum2(e.target.value)}
                    />
                </CalcRow>

                <ButtonRow>
                    <CalcButton onClick={addNumbers}>+</CalcButton>
                    <CalcButton onClick={subtract}>−</CalcButton>
                    <CalcButton onClick={multiply}>×</CalcButton>
                    <CalcButton onClick={divide}>÷</CalcButton>
                    <CalcButton onClick={power}>^</CalcButton>
                    <CalcButton onClick={clearAll}>Clear</CalcButton>
                </ButtonRow>

                <CalcRow>
                    <Output style={{ color: resultColor }}>{result}</Output>
                </CalcRow>
            </Calculator>
        </StyledMain>
    )
}
