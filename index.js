   // fetch para consumir la API de Pokémon
   fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
   .then(response => response.json())
   .then(data => {
     const container = document.getElementById('pokemon-container');
     data.results.forEach(pokemon => {
       fetch(pokemon.url)
         .then(res => res.json())
         .then(details => {
           const card = document.createElement('div');
           card.className = 'pokemon-card';
 
           const img = document.createElement('img');
           img.src = details.sprites.front_default;
 
           const name = document.createElement('p');
           name.textContent = details.name;
 
           card.appendChild(img);
           card.appendChild(name);
           container.appendChild(card);
         });
     });
   })
   .catch(error => console.error('Error al obtener los datos:', error));
