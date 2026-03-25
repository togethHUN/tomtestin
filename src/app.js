/*
File: app.js
Author: Tóth Gergely
Copyright: 2026, Tóth Gergely
Group: Szoft I/N
Date: 2026-03-25
Github: https://github.com/togethHUN/
Licenc: GNU GPL
*/



import bodyProperties from "./mass.js";

const form = document.getElementById("bodyIndexForm");
const result = document.getElementById("result");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const mass = parseFloat(document.getElementById("mass").value);
    const height = parseFloat(document.getElementById("height").value);

    const bodyIndex = bodyProperties(mass, height);

    let text = `bodyIndex: ${bodyIndex.toFixed(2)}`;

    if (bodyIndex < 18) {
        text += " (Sovány)";
    } else if (bodyIndex <= 24) {
        text += " (Normális)";
    } else {
        text += " (Túlsúly)";
    }

    result.textContent = text;
});