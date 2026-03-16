// --- 1. REGISTRATION LOGIC ---
function registerPet(event) {
    event.preventDefault();
    const petData = {
        owner: document.getElementById('ownerName')?.value || "Guest",
        pet: document.getElementById('petName')?.value || "Unnamed",
        species: document.getElementById('species')?.value || "N/A",
        id: "ANI-" + Math.floor(Math.random() * 900 + 100),
        date: new Date().toLocaleDateString()
    };
    let pets = JSON.parse(localStorage.getItem('vetPets')) || [];
    pets.push(petData);
    localStorage.setItem('vetPets', JSON.stringify(pets));
    alert("✅ Pet Registered Successfully!\nAnimal ID: " + petData.id);
    window.location.href = 'dashboard.html';
}

// --- 2. APPOINTMENT LOGIC ---
function bookAppointment(event) {
    event.preventDefault();
    // Getting values from the specific IDs we just added to the HTML
    const animalId = document.getElementById('animalId')?.value;
    
    if(!animalId) {
        alert("Please enter an Animal ID");
        return;
    }

    const apptData = {
        id: animalId,
        vet: document.getElementById('vetSelect')?.value,
        date: document.getElementById('apptDate')?.value,
        reason: document.getElementById('apptReason')?.value
    };

    let appts = JSON.parse(localStorage.getItem('vetAppts')) || [];
    appts.push(apptData);
    localStorage.setItem('vetAppts', JSON.stringify(appts));
    
    alert("📅 Appointment Booked Successfully for " + animalId);
    window.location.href = 'dashboard.html';
}

// --- 3. RUPEE BILLING CALCULATION ---
function calculateTotal() {
    let total = 0;
    const inputs = document.querySelectorAll('.cost-input');
    inputs.forEach(input => {
        total += parseFloat(input.value) || 0;
    });
    const display = document.getElementById('totalDisplay');
    if (display) {
        display.innerText = "Total Amount: ₹" + total.toFixed(2);
    }
}

// --- 4. DASHBOARD LOADER ---
function loadDashboard() {
    const pets = JSON.parse(localStorage.getItem('vetPets')) || [];
    const list = document.getElementById('recentPets');
    if (list) {
        list.innerHTML = ''; 
        if (pets.length === 0) {
            list.innerHTML = '<li>No recent registrations.</li>';
        } else {
            pets.slice(-3).reverse().forEach(p => {
                const li = document.createElement('li');
                li.style.padding = "10px 0";
                li.style.borderBottom = "1px solid #eee";
                li.innerHTML = `🐕 <strong>${p.pet}</strong> (${p.species}) - ID: ${p.id}`;
                list.appendChild(li);
            });
        }
    }
}

// --- 5. INITIALIZER (THE SWITCHBOARD) ---
document.addEventListener('DOMContentLoaded', () => {
    // Listen for Registration Form
    const regForm = document.getElementById('regForm');
    if (regForm) regForm.addEventListener('submit', registerPet);

    // Listen for Appointment Form
    const apptForm = document.getElementById('appointmentForm');
    if (apptForm) apptForm.addEventListener('submit', bookAppointment);

    // Billing Logic
    if (window.location.pathname.includes('billing.html')) {
        document.querySelectorAll('.cost-input').forEach(input => {
            input.addEventListener('input', calculateTotal);
        });
        calculateTotal();
    }

    // Dashboard Logic
    if (window.location.pathname.includes('dashboard.html')) {
        loadDashboard();
    }
});