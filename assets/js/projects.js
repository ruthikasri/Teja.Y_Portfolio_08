/* ==========================================
   projects.js
========================================== */

const projects = [

{
title:"Custom Multiply–Accumulate (MAC) Instruction in Open-Source RISC-V Processor",

category:"academic",

image:"assets/images/projects/riscv.jpg",

description:
"Extended an open-source RISC-V processor by designing and integrating a custom Multiply–Accumulate (MAC) instruction. Modified the datapath and control logic, followed by RTL implementation, simulation, and functional verification using Verilog and SystemVerilog.",

tech:[
"RISC-V",
"Verilog HDL",
"SystemVerilog",
"RTL Design",
"Functional Verification"
],

github:"https://github.com/yteja08"

},

{

title:"UART Protocol Design & Verification",

category:"protocol",

image:"assets/images/projects/uart.jpg",

description:
"Designed and implemented a UART controller using Verilog HDL with transmitter, receiver, and baud-rate generator modules. Developed SystemVerilog testbenches to perform functional verification, waveform analysis, and debugging.",

tech:[
"Verilog HDL",
"SystemVerilog",
"UART",
"RTL Design",
"GTKWave"
],

github:"https://github.com/yteja08"

},

{

title:"Smart Prepaid Energy Meter on Artix-7 FPGA",

category:"fpga",

image:"assets/images/projects/energy-meter.jpg",

description:
"Designed and implemented a Verilog-based Smart Prepaid Energy Meter using FSM architecture. Integrated credit management, overload protection, tamper detection, automatic power disconnection, and FPGA validation on Artix-7.",

tech:[
"Verilog HDL",
"FSM",
"Vivado",
"Artix-7 FPGA",
"FPGA Validation"
],

github:"https://github.com/yteja08"

},

{

title:"AMBA APB Protocol Design & Verification",

category:"rtl",

image:"assets/images/projects/apb.jpg",

description:
"Designed AMBA APB Master and Slave modules using Verilog HDL. Implemented address decoding, read/write transactions, handshake logic, and verified protocol functionality using SystemVerilog testbenches.",

tech:[
"Verilog HDL",
"SystemVerilog",
"AMBA APB",
"RTL Design",
"Protocol Verification"
],

github:"https://github.com/yteja08"

}

];

const container = document.getElementById("projects-container");

function displayProjects(category){

container.innerHTML="";

const filtered = category==="all"
? projects
: projects.filter(project => project.category===category);

filtered.forEach(project=>{

const card=document.createElement("div");

card.className="project-card";

card.innerHTML=`

<img src="${project.image}" alt="${project.title}">

<div class="project-content">

<h3>${project.title}</h3>

<p>${project.description}</p>

<div class="project-tech">

${project.tech.map(skill=>`<span>${skill}</span>`).join("")}

</div>

<div class="project-buttons">

<a href="${project.github}"

target="_blank"

class="btn btn-primary">

<i class="fab fa-github"></i>

View Project

</a>

</div>

</div>

`;

container.appendChild(card);

});

}

displayProjects("all");

document.querySelectorAll(".filter-btn").forEach(button=>{

button.addEventListener("click",()=>{

document.querySelector(".filter-btn.active")
.classList.remove("active");

button.classList.add("active");

displayProjects(button.dataset.filter);

});

});