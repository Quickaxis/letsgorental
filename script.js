const cars = [
    {
        id: 'dzire',
        name: 'Maruti Suzuki Dzire',
        type: 'Sedan',
        shortDesc: 'Perfect for city drives and small family trips.',
        image: 'dzire.png',
        features: [
            { label: 'Seating Capacity', value: '5 Seats' },
            { label: 'Fuel Type', value: 'Petrol / Diesel' },
            { label: 'Self Drive Available', value: 'Yes' },
            { label: 'With Driver Available', value: 'Yes' },
            { label: 'All India Permit', value: 'Yes' }
        ]
    },
    {
        id: 'scorpio',
        name: 'Mahindra Scorpio',
        type: 'SUV',
        shortDesc: 'Rugged and powerful SUV for all terrains.',
        image: 'scorpio.png',
        features: [
            { label: 'Seating Capacity', value: '7 Seats' },
            { label: 'Fuel Type', value: 'Diesel' },
            { label: 'Self Drive Available', value: 'Yes' },
            { label: 'With Driver Available', value: 'Yes' },
            { label: 'All India Permit', value: 'Yes' }
        ]
    },
    {
        id: 'innova',
        name: 'Toyota Innova',
        type: 'MPV',
        shortDesc: 'Spacious, comfortable, premium family ride.',
        image: 'innova.png',
        features: [
            { label: 'Seating Capacity', value: '7/8 Seats' },
            { label: 'Fuel Type', value: 'Diesel' },
            { label: 'Self Drive Available', value: 'Yes' },
            { label: 'With Driver Available', value: 'Yes' },
            { label: 'All India Permit', value: 'Yes' }
        ]
    },
    {
        id: 'bolero',
        name: 'Mahindra Bolero',
        type: 'SUV',
        shortDesc: 'Tough, reliable and built for any road.',
        image: 'bolero.png',
        features: [
            { label: 'Seating Capacity', value: '7/9 Seats' },
            { label: 'Fuel Type', value: 'Diesel' },
            { label: 'Self Drive Available', value: 'Yes' },
            { label: 'With Driver Available', value: 'Yes' },
            { label: 'All India Permit', value: 'Yes' }
        ]
    },
    {
        id: 'harrier',
        name: 'Tata Harrier',
        type: 'Premium SUV',
        shortDesc: 'Luxurious design and premium comfort.',
        image: 'harrier.png',
        features: [
            { label: 'Seating Capacity', value: '5 Seats' },
            { label: 'Fuel Type', value: 'Diesel' },
            { label: 'Self Drive Available', value: 'Yes' },
            { label: 'With Driver Available', value: 'Yes' },
            { label: 'All India Permit', value: 'Yes' }
        ]
    }
];

// WhatsApp details
const phoneNumber = "916002186495";

document.addEventListener('DOMContentLoaded', () => {

    // Check if we're on the main page
    const carGrid = document.getElementById('car-grid');
    if (carGrid) {
        renderCarCards();
    }

    // Check if we're on the details page
    const detailsContent = document.getElementById('car-details-content');
    if (detailsContent) {
        renderCarDetails();
    }
});

function renderCarCards() {
    const grid = document.getElementById('car-grid');
    grid.innerHTML = '';

    cars.forEach(car => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-image-wrap">
                <img src="${car.image}" alt="${car.name}" class="card-image" onerror="this.src='https://placehold.co/600x400/eeeeee/888888?text=Vehicle+Image'">
            </div>
            <div class="card-content">
                <h3 class="card-title">${car.name} <span class="car-type">${car.type}</span></h3>
                <p class="card-desc">${car.shortDesc}</p>
                <a href="details.html?id=${car.id}" class="btn btn-outline" style="width: 100%;">View Details</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function renderCarDetails() {
    const params = new URLSearchParams(window.location.search);
    const carId = params.get('id');
    const content = document.getElementById('car-details-content');

    const car = cars.find(c => c.id === carId);

    if (!car) {
        content.innerHTML = `
            <div style="text-align:center; padding: 5rem 0;">
                <h2>Car Not Found</h2>
                <p style="color:var(--text-muted); margin-bottom: 2rem;">The vehicle you are looking for does not exist.</p>
                <a href="index.html" class="btn btn-primary">Return to Fleet</a>
            </div>
        `;
        return;
    }

    const message = encodeURIComponent(`Hi, I want to book ${car.name} in Dibrugarh from Dibrugarh Car Rental 149.`);
    const waLink = `https://wa.me/${phoneNumber}?text=${message}`;

    let featuresHtml = '';
    car.features.forEach(feature => {
        featuresHtml += `
            <li class="feature-item">
                <span class="feature-label">${feature.label}</span>
                <span class="feature-value">${feature.value}</span>
            </li>
        `;
    });

    content.innerHTML = `
        <div class="car-details-grid">
            <div class="details-image-wrap">
                <img src="${car.image}" alt="${car.name}" class="details-image" onerror="this.src='https://placehold.co/800x500/eeeeee/888888?text=Vehicle+Image'">
            </div>
            <div class="details-info">
                <h1 class="details-title">${car.name}</h1>
                <p class="details-type">${car.type}</p>
                
                <ul class="features-list">
                    ${featuresHtml}
                </ul>
                
                <a href="${waLink}" target="_blank" class="btn btn-primary" style="width: 100%;">
                    <svg class="icon" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                    WhatsApp Book Now
                </a>
            </div>
        </div>
    `;
}
