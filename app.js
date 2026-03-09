document.addEventListener("DOMContentLoaded", function () {

    const burger = document.getElementById("burger");
    const sideMenu = document.getElementById("sideMenu");
    const overlay = document.getElementById("overlay");

    burger.addEventListener("click", function () {
        burger.classList.toggle("active");
        sideMenu.classList.toggle("active");
        overlay.classList.toggle("active");
    });

    overlay.addEventListener("click", function () {
        burger.classList.remove("active");
        sideMenu.classList.remove("active");
        overlay.classList.remove("active");
    });

});

function calcularIMC(){

let peso = parseFloat(document.getElementById("peso").value);
let altura = parseFloat(document.getElementById("altura").value);
let resultado = document.getElementById("resultadoIMC");

if(!peso || !altura){
resultado.innerHTML = "⚠️ Ingresa peso y altura válidos.";
resultado.style.background = "#ffdede";
resultado.style.color = "#b30000";
return;
}

let imc = peso/(altura*altura);
imc = imc.toFixed(2);

let mensaje="";
let color="";

if(imc < 18.5){
mensaje="Bajo peso";
color="#3498db";
}
else if(imc < 24.9){
mensaje="Peso normal";
color="#2ecc71";
}
else if(imc < 29.9){
mensaje="Sobrepeso";
color="#f39c12";
}
else{
mensaje="Obesidad";
color="#e74c3c";
}

resultado.innerHTML=`Tu IMC es <strong>${imc}</strong><br>${mensaje}`;
resultado.style.background=color;
resultado.style.color="white";

}

function calcularProteina(){

let peso = parseFloat(document.getElementById("pesoProteina").value);
let factor = parseFloat(document.getElementById("actividad").value);
let resultado = document.getElementById("resultadoProteina");

if(!peso){
resultado.innerHTML="⚠️ Ingresa un peso válido.";
resultado.style.background="#ffdede";
resultado.style.color="#b30000";
return;
}

let proteina = peso * factor;
proteina = proteina.toFixed(1);

resultado.innerHTML=`Debes consumir aproximadamente 
<strong>${proteina} g de proteína</strong> al día.`;

resultado.style.background="#2ecc71";
resultado.style.color="white";

}

function calcularAgua(){

let peso = parseFloat(document.getElementById("pesoAgua").value);
let actividad = parseFloat(document.getElementById("actividadAgua").value);
let resultado = document.getElementById("resultadoAgua");

if(!peso){
resultado.innerHTML="⚠️ Ingresa un peso válido.";
resultado.style.background="#ffdede";
resultado.style.color="#b30000";
return;
}

let agua = peso * 35 * actividad; // ml
let litros = (agua/1000).toFixed(2);

resultado.innerHTML=`Debes beber aproximadamente 
<strong>${litros} litros de agua</strong> al día.`;

resultado.style.background="#3498db";
resultado.style.color="white";

}

function calcularCalorias(){

let peso = parseFloat(document.getElementById("pesoCalorias").value);
let edad = parseFloat(document.getElementById("edadCalorias").value);
let actividad = parseFloat(document.getElementById("actividadCalorias").value);
let resultado = document.getElementById("resultadoCalorias");

resultado.classList.remove("result-info","result-error");

if(!peso || !edad){
resultado.innerHTML="⚠️ Ingresa datos válidos";
resultado.classList.add("result-error");
return;
}

let calorias = (10 * peso + 6.25 * 170 - 5 * edad + 5) * actividad;

calorias = calorias.toFixed(0);

resultado.innerHTML = `Necesitas aproximadamente <strong>${calorias} kcal</strong> al día`;

resultado.classList.add("result-info");

}

function calcularSueno(){

let hora = document.getElementById("horaDespertar").value;
let resultado = document.getElementById("resultadoSueno");

resultado.classList.remove("result-info","result-error");

if(!hora){
resultado.innerHTML="⚠️ Selecciona una hora";
resultado.classList.add("result-error");
return;
}

let [h,m] = hora.split(":").map(Number);

let ciclos = [6,5,4];

let horasDormir = ciclos.map(c=>{
let tiempo = (h*60+m)-(c*90);
let hh = Math.floor((tiempo/60+24)%24);
let mm = (tiempo%60+60)%60;
return `${hh.toString().padStart(2,'0')}:${mm.toString().padStart(2,'0')}`;
});

resultado.innerHTML = `
Dormir a las:<br>
${horasDormir.join("<br>")}
`;

resultado.classList.add("result-info");

}

function calcularPesoIdeal(){

let altura = parseFloat(document.getElementById("alturaIdeal").value);
let resultado = document.getElementById("resultadoPesoIdeal");

if(!altura){
resultado.innerHTML="⚠️ Ingresa tu altura";
resultado.classList.remove("result-activo");
return;
}

let min = 18.5 * (altura*altura);
let max = 24.9 * (altura*altura);

resultado.innerHTML = `
Peso saludable entre:<br>
<strong>${min.toFixed(1)} kg - ${max.toFixed(1)} kg</strong>
`;

resultado.classList.add("result-activo");

}

function calcularEdadBiologica(){

let edad = parseInt(document.getElementById("edadReal").value);
let sueno = parseFloat(document.getElementById("suenoBio").value);
let ejercicio = parseInt(document.getElementById("ejercicioBio").value);
let agua = parseFloat(document.getElementById("aguaBio").value);
let estres = parseInt(document.getElementById("estresBio").value);

let resultado = document.getElementById("resultadoEdadBio");

if(!edad || !sueno || !ejercicio || !agua){
resultado.innerHTML="⚠️ Completa todos los datos";
return;
}

let edadBio = edad;

/* ajustes */

if(sueno < 6) edadBio += 3;
if(sueno >= 7 && sueno <= 8) edadBio -= 2;

if(ejercicio >= 4) edadBio -= 2;
if(ejercicio <= 1) edadBio += 2;

if(agua >= 2) edadBio -= 1;
if(agua < 1.5) edadBio += 1;

edadBio += estres;

resultado.innerHTML = `
Edad real: <strong>${edad}</strong><br>
Edad biológica estimada: <strong>${edadBio}</strong>
`;

resultado.classList.add("result-activo");
}

function evaluarSaludMental(){

let form = document.getElementById("quizMental");
let selects = form.querySelectorAll("select");

let total = 0;

selects.forEach(s=>{
total += parseInt(s.value);
});

let resultado = document.getElementById("resultadoMental");

let mensaje = "";

if(total <= 15){

mensaje = `
🟢 Bienestar mental saludable<br>
Recomendaciones:<br>
• Mantén hábitos de sueño regulares<br>
• Continúa realizando actividad física<br>
• Dedica tiempo a actividades que disfrutes
`;

}

else if(total <= 30){

mensaje = `
🟡 Estrés moderado<br>
Recomendaciones:<br>
• Practica técnicas de relajación<br>
• Reduce cargas de trabajo excesivas<br>
• Dedica tiempo a descansar
`;

}

else if(total <= 45){

mensaje = `
🟠 Señales de agotamiento mental<br>
Recomendaciones:<br>
• Prioriza el descanso<br>
• Habla con amigos o familiares<br>
• Considera apoyo psicológico
`;

}

else{

mensaje = `
🔴 Alto nivel de estrés emocional<br>
Recomendaciones:<br>
• Busca apoyo profesional<br>
• Reduce fuentes de estrés<br>
• Prioriza tu salud mental
`;

}

resultado.innerHTML = `
Puntuación: ${total}<br><br>
${mensaje}
`;
resultado.classList.add("result-activo");
}