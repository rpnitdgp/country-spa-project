const API_BASE_URL = 'http://localhost:8080';

let countries = [];

async function fetchData() {
    const response = await fetch(`${API_BASE_URL}/countries`);
    return await response.json();
}

function render(data) {
    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(c => {
        const li = document.createElement("li");
        li.textContent = `${c.name} - ${c.capital}`;
        list.appendChild(li);
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    countries = await fetchData();
    render(countries);
});

// search filter
document.getElementById("search").addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();

    const filtered = countries.filter(c =>
        c.name.toLowerCase().includes(value)
    );

    render(filtered);
});

async function addCountry() {
    const name = document.getElementById("name").value;
    const capital = document.getElementById("capital").value;

    if (!name || !capital) {
        alert("Please fill all fields");
        return;
    }

    const response = await fetch("http://localhost:8080/countries", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, capital })
    });

    const newCountry = await response.json();

    // Add to local list and re-render
    countries.push(newCountry);
    render(countries);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("capital").value = "";
}