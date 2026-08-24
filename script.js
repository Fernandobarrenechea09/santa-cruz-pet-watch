/* =================================
   Santa Cruz Pet Watch
   Main JavaScript
================================= */


/* =================================
   Pet Dataset
================================= */

const pets = [
    {
        id: 1,
        name: "Max",
        species: "Dog",
        breed: "Golden Retriever",
        status: "Lost",
        area: "Equipetrol",
        date: "2026-08-20",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
        contact: "70000000",
        description: "Golden Retriever wearing a blue collar."
    },
    {
        id: 2,
        name: "Luna",
        species: "Cat",
        breed: "Domestic Shorthair",
        status: "Found",
        area: "Sirari",
        date: "2026-08-21",
        image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=800&q=80",
        contact: "70111111",
        description: "Small gray and white cat found near a residential area."
    },
    {
        id: 3,
        name: "Rocky",
        species: "Dog",
        breed: "Mixed Breed",
        status: "Lost",
        area: "Urubó",
        date: "2026-08-22",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
        contact: "70222222",
        description: "Medium-sized brown dog with a red collar."
    },
    {
        id: 4,
        name: "Milo",
        species: "Cat",
        breed: "Tabby",
        status: "Found",
        area: "Plan 3000",
        date: "2026-08-23",
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80",
        contact: "70333333",
        description: "Friendly tabby cat found near the neighborhood."
    }
];


/* =================================
   DOM Elements
================================= */

const petGrid = document.getElementById("pet-grid");

const emptyState = document.getElementById("empty-state");

const statusFilter = document.getElementById("status-filter");

const areaFilter = document.getElementById("area-filter");

const clearFiltersButton = document.getElementById("clear-filters");

const petForm = document.getElementById("pet-form");


/* =================================
   Render Pet Cards
================================= */

function renderPets(petsToRender) {

    // Clear the existing cards
    petGrid.innerHTML = "";


    // Show empty state if there are no results
    if (petsToRender.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }


    // Hide empty state when results exist
    emptyState.classList.add("hidden");


    // Create a card for every pet
    petsToRender.forEach((pet) => {

        const petCard = document.createElement("article");

        petCard.className = "pet-card";


        petCard.innerHTML = `
            <div class="pet-image-wrapper">

                <img
                    class="pet-image"
                    src="${pet.image}"
                    alt="${pet.name}, ${pet.breed}"
                >

                <span class="pet-status ${pet.status.toLowerCase()}">
                    ${pet.status}
                </span>

            </div>


            <div class="pet-card-content">

                <h3>${pet.name}</h3>


                <div class="pet-meta">

                    <span>${pet.species}</span>

                    <span>${pet.breed}</span>

                    <span>${pet.area}</span>

                </div>


                <p class="pet-description">
                    ${pet.description}
                </p>


                <div class="pet-contact">

                    <strong>Contact:</strong>
                    ${pet.contact}

                </div>

            </div>
        `;


        petGrid.appendChild(petCard);
    });
}


/* =================================
   Filter Pets
================================= */

function filterPets() {

    const selectedStatus = statusFilter.value;

    const selectedArea = areaFilter.value;


    const filteredPets = pets.filter((pet) => {

        const matchesStatus =
            selectedStatus === "all" ||
            pet.status === selectedStatus;


        const matchesArea =
            selectedArea === "all" ||
            pet.area === selectedArea;


        return matchesStatus && matchesArea;
    });


    renderPets(filteredPets);
}


/* =================================
   Clear Filters
================================= */

function clearFilters() {

    statusFilter.value = "all";

    areaFilter.value = "all";

    renderPets(pets);
}


/* =================================
   Form Submission
================================= */

petForm.addEventListener("submit", (event) => {

    event.preventDefault();


    // HTML5 validation
    if (!petForm.checkValidity()) {

        petForm.reportValidity();

        return;
    }


    // Get values from the form
    const formData = new FormData(petForm);


    const newPet = {
        id: Date.now(),

        name: formData.get("petName") || "Unnamed Pet",

        species: "Pet",

        breed: "Not specified",

        status: formData.get("status"),

        area: formData.get("area"),

        date: new Date().toISOString().split("T")[0],

        image: formData.get("image"),

        contact: formData.get("contact"),

        description: formData.get("description")
    };


    // Add the new report to the beginning of the dataset
    pets.unshift(newPet);


    // Reset the form
    petForm.reset();


    // Display the new report
    renderPets(pets);


    // Scroll back to the reports
    document
        .getElementById("reports")
        .scrollIntoView({
            behavior: "smooth"
        });


    alert("Pet report submitted successfully!");
});


/* =================================
   Event Listeners
================================= */

statusFilter.addEventListener("change", filterPets);

areaFilter.addEventListener("change", filterPets);

clearFiltersButton.addEventListener("click", clearFilters);


/* =================================
   Initial Page Load
================================= */

renderPets(pets);

