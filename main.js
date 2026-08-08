const input = document.getElementById("cityInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("weatherResult");


// Frases de carga variadas, para que no sea siempre el mismo "Cargando...".
const frasesCarga = [
    "🔭 Rastreando el cielo...",
    "🌪️ Consultando las nubes...",
    "📡 Sintonizando el clima...",
    "🌡️ Midiendo la temperatura..."
];


button.addEventListener("click", buscarClima);



input.addEventListener("keypress", (e)=>{

    if(e.key === "Enter"){

        buscarClima();

    }

});



async function buscarClima(){


    const ciudad = input.value.trim();



    if(!ciudad){

        alert("Escribe una ciudad");

        return;

    }



    // Antes: fetch directo a OpenWeatherMap con la key en el navegador.
    // Ahora: le pedimos a NUESTRO backend (api/weather.js), que es el único
    // que conoce la API key. El navegador nunca la ve.
    const url = `/api/weather?city=${encodeURIComponent(ciudad)}`;


    const frase = frasesCarga[Math.floor(Math.random() * frasesCarga.length)];

    result.innerHTML = `<p class="cargando">${frase}</p>`;

    button.disabled = true;
    input.disabled = true;



    try{


        const respuesta = await fetch(url);


        const datos = await respuesta.json();
        console.log(datos);



        if(datos.cod !== 200){

            throw new Error(datos.message || "Ciudad no encontrada");

        }



        mostrarClima(datos);



    }catch(error){


        result.innerHTML = `

        <div class="card-clima card-clima--error">

        <h3>
        ❌ ${error.message}
        </h3>

        </div>

        `;


    }finally{

        button.disabled = false;
        input.disabled = false;

    }


}




function mostrarClima(datos){


    const icono = datos.weather[0].icon;



    result.innerHTML = `

    <div class="card-clima">


        <h2>
        ${datos.name}, ${datos.sys.country}
        </h2>



        <img 
        class="icon-clima"
        src="https://openweathermap.org/img/wn/${icono}@4x.png"
        >



        <div class="temp">

        ${Math.round(datos.main.temp)}°C

        </div>



        <h3>

        ${datos.weather[0].description}

        </h3>



        <button class="close-btn" onclick="cerrarClima()">

        Cerrar

        </button>


    </div>

    `;


}



window.cerrarClima = function(){

    result.innerHTML = "";

};