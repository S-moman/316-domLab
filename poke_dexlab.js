const body = document.querySelector('body')

// Part 1 Update the Trainer name
const trainer = document.getElementById('trainer').textContent = 'Trainer: Ash Ketchum'

// Part 2 Update the bio
const bio = document.getElementsByClassName('bio')[0].textContent = 'Ash is ready to catch them all with his new Pokemon team.'

// Part 3 Create a new <li> with the text 'Pikachu' and append it to the '#pkemon-list'.
const li = document.createElement('li')
const pokemonList = document.getElementById('pokemon-list')
li.textContent = 'Pikachu'
pokemonList.appendChild(li)


// Part 4 Add a new <p> inside '#new-0pokemon-container' that says: 'A wild adventure waits!'
const pokemoncontainer = document.getElementById('new-pokemon-container')
const newPara = document.createElement('p')
newPara.textContent = 'A wild adventure awaits!'
pokemoncontainer.appendChild(newPara)

// Part 5 Inside the `#badges` div:
//  - Add a `<h2>` that says: `Badges Collected`
//     - Add a `<ul>` with three badges:
//         - Boulder Badge
//         - Cascade Badge
//         - Thunder Badge

const badges = document.getElementById('badges')
const badgeHeading = document.createElement('h2')
badgeHeading.textContent = 'Badge Collected'
const badgeList = document.createElement('ul')


const badgesArray = ['Boulder Badge', 'Cascade Badge', 'Thunder Badge']
for(i = 0; i < badgesArray.length; i++) {
    const badgeListItems = document.createElement('li')
    badgeListItems.textContent = badgesArray[i]
    badgeList.appendChild(badgeListItems);
}
badges.appendChild(badgeHeading)
badges.appendChild(badgeList)

// Part 6 Add the class `"pokemon"` to each `<li>` inside `#pokemon-list`.
const pokemonClass = document.getElementById('pokemon-list')
for(let pokemon of pokemonClass.children) {
    pokemon.classList.add("pokemon")
};

// Part 7 Replace the list item `"Bulbasaur"` with a new `<li>` containing `"Squirtle"`.
// pokemonList.getElementById('pokemon-list')
for(let pokemon of pokemonClass.children) { 
    if(pokemon.textContent == "Bulbasar") 
        pokemon.textContent="Squirrtle"; 
    }



// Part 8. Create a new `div` for a Pokémon team and populate it with 3 Pokémon cards.

    