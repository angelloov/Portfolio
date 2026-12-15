//Es una función asíncrona ya que no sigue los ciclos del reloj.
async function cargarServicios() {
    // Carga el archivo JSON de servicios
    fetch('../caronte/data/servicios.json')
        //.then para usar la respuesta del fetch, una vez que el archivo se haya cargado.
        .then(response => response.json()) //Convierte la respuesta del fetch en un archivo json. 
        .then(servicios => {//Función de flecha (Función anónima) que cambia el nombre del array JSON a servicios. (servicios es un parámetro de la función de flecha)
            console.log(servicios);
            //Se crea una variable que hace referencia al elemento del html con el id servicios.
            const catalogo = document.getElementById('servicios');
            servicios.forEach(servicio => { //Se recorre el array de servicios con un forEach, por cada servicio se ejecuta la función de flecha.
                const card = document.createElement('article');// crea un article

                card.innerHTML = //crea el contenido del article.
                `
                    <figure>
                        <img src=${servicio.imagen}>
                    </figure>
                    <div class="texto">
                        <h3>${servicio.nombre}</h3>
                        <p>${servicio.descripcion}</p>
                    </div>
                    
                `


                // Añade los article(card) al elemento section (catalogo).
                catalogo.appendChild(card);

            })

        })
}





cargarServicios();