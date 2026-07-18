/* ==========================================
   typing.js
   Hero Typing Animation
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof Typed === "undefined") {

        console.error("Typed.js library not loaded.");

        return;

    }

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    new Typed("#typing", {

        strings: [

            "ECE Engineer",

            "RTL Design Engineer",

            "VLSI Design Engineer",

            "SystemVerilog Enthusiast",

            "ASIC Verification Engineer",

            "FPGA Developer",

        ],

        typeSpeed: 55,

        backSpeed: 30,

        backDelay: 1700,

        startDelay: 400,

        smartBackspace: true,

        loop: true,

        showCursor: true,

        cursorChar: "|"

    });

});