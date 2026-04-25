const squad = [
    {
        name: 'Raheem Sterling',
        position: 'Winger',
        number: 7,
        goals: 10,
        assists: 5,
        image: 'https://resources.premierleague.com/premierleague/photos/players/250x250/p103955.png'
    },
    {
        name: 'Enzo Fernandez',
        position: 'Midfielder',
        number: 8,
        goals: 6,
        assists: 9,
        image: 'https://resources.premierleague.com/premierleague/photos/players/250x250/p448047.png'
    },
    {
        name: 'Reece James',
        position: 'Defender',
        number: 24,
        goals: 3,
        assists: 7,
        image: 'https://resources.premierleague.com/premierleague/photos/players/250x250/p225796.png'
    },
    {
        name: 'Thiago Silva',
        position: 'Defender',
        number: 6,
        goals: 2,
        assists: 1,
        image: 'https://resources.premierleague.com/premierleague/photos/players/250x250/p51090.png'
    }
];

const container = document.getElementById('squad-container');
const searchInput = document.getElementById('search');
const buttons = document.querySelectorAll('.filters button');
const toggleBtn = document.getElementById('toggle-mode');
const loader = document.getElementById('loader');

let currentFilter = "All";

// Display players
function displayPlayers(players) {
    container.innerHTML = "";

    players.forEach(player => {
        const card = document.createElement('div');
        card.classList.add('player-card');

        card.innerHTML = `
            <img src="${player.image}">
            <div class="player-name">${player.number} - ${player.name}</div>
            <div class="player-position">${player.position}</div>
            <div class="player-stats">
                Goals: ${player.goals} | Assists: ${player.assists}
            </div>
        `;

        card.addEventListener('click', () => {
            alert(`${player.name} has ${player.goals} goals`);
            card.style.backgroundColor = "#dba111";
        });

        container.appendChild(card);
    });
}

// Simulate loading
function loadSquad() {
    loader.style.display = "block";
    container.innerHTML = "";

    setTimeout(() => {
        loader.style.display = "none";
        applyFilters();
    }, 1000);
}

// Search + Filter logic
function applyFilters() {
    let filtered = squad;

    // Filter by position
    if (currentFilter !== "All") {
        filtered = filtered.filter(p => p.position === currentFilter);
    }

    // Filter by search
    const value = searchInput.value.toLowerCase();
    filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    displayPlayers(filtered);
}

// Search input
searchInput.addEventListener('input', applyFilters);

// Filter buttons
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.position;
        applyFilters();
    });
});

// Dark/Light mode toggle
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

// Initial load
loadSquad();