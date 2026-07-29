const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;


const input = document.getElementById("cityInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("weatherResult");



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



    const url = 
    `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&lang=es&appid=${API_KEY}`;



    try{


        const respuesta = await fetch(url);


        const datos = await respuesta.json();
        console.log(datos);



        if(datos.cod !== 200){

            throw new Error("Ciudad no encontrada");

        }



        mostrarClima(datos);



    }catch(error){


        result.innerHTML = `

        <div class="card-clima">

        <h3>
        ❌ ${error.message}
        </h3>

        </div>

        `;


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