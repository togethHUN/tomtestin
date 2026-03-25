/*
File: mass.js
Author: Tóth Gergely
Copyright: 2026, Tóth Gergely
Group: Szoft I/N
Date: 2026-03-25
Github: https://github.com/togethHUN/
Licenc: GNU GPL
*/



function bodyProperties(mass, height) {
    const calcIndex = mass / (height * height);
    return calcIndex;
}

export default bodyProperties;