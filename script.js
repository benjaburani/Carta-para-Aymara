// =================================
// CUENTA REGRESIVA XV AYMARa
// =================================
const fechaEvento =
new Date("2026-11-07T20:00:00").getTime();


const contador = setInterval(function(){


    const ahora = new Date().getTime();


    const distancia = fechaEvento - ahora;


    const dias = Math.floor(
        distancia / (1000 * 60 * 60 * 24)
    );


    const horas = Math.floor(
        (distancia % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );


    const minutos = Math.floor(
        (distancia % (1000 * 60 * 60)) /
        (1000 * 60)
    );


    const segundos = Math.floor(
        (distancia % (1000 * 60)) /
        1000
    );


    document.getElementById("dias").innerHTML =
        dias.toString().padStart(2,"0");


    document.getElementById("horas").innerHTML =
        horas.toString().padStart(2,"0");


    document.getElementById("minutos").innerHTML =
        minutos.toString().padStart(2,"0");


    document.getElementById("segundos").innerHTML =
        segundos.toString().padStart(2,"0");


    if(distancia < 0){

        clearInterval(contador);

        document.querySelector(".reloj").innerHTML =
        "<h3>¡Hoy es el gran día! 🌸</h3>";

    }


},1000);





// =================================
// ANIMACIÓN AL APARECER SECCIONES
// =================================


const secciones = document.querySelectorAll("section");


function mostrarSecciones(){

    const alturaPantalla =
    window.innerHeight;


    secciones.forEach(seccion=>{


        const posicion =
        seccion.getBoundingClientRect().top;


        if(posicion < alturaPantalla - 100){

            seccion.classList.add("mostrar");

        }


    });

}


window.addEventListener(
"scroll",
mostrarSecciones
);


mostrarSecciones();


// =================================
// GALERÍA SIMPLE
// =================================


const fotos =
document.querySelectorAll(".fotos img");


fotos.forEach(foto=>{


    foto.addEventListener(
    "click",
    ()=>{

        foto.classList.toggle("ampliada");

    });


});

// ===============================
// ABRIR SOBRE + MUSICA
// ===============================


const botonSobre = document.querySelector(".abrir-sobre");

const pantallaSobre = document.querySelector(".sobre-pantalla");

const musica = document.getElementById("musica");


botonSobre.addEventListener("click",()=>{


    // iniciar música

    musica.play();


    // cerrar sobre

    pantallaSobre.style.transition="1s";

    pantallaSobre.style.opacity="0";


    setTimeout(()=>{

        pantallaSobre.style.display="none";

    },1000);


});

function crearPetalo(){

    const petalo=document.createElement("div");

    petalo.className="petalo";

    petalo.style.left=
    Math.random()*100+"vw";

    petalo.style.animationDuration=
    (Math.random()*3+5)+"s";


    document.body.appendChild(petalo);


    setTimeout(()=>{

        petalo.remove();

    },8000);

}


setInterval(crearPetalo,500);

