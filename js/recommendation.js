import { setTitle, createButtons, createCard, createTable } from './components.js';
import { generateSessionId } from './accuration.js';

// Function to flip container to table view
function flipToTable(container) {
    // Save the original HTML
    const originalHTML = container.innerHTML;
    container.setAttribute('data-original-html', originalHTML);
    
    container.innerHTML = createTable();

    document.getElementById('back-to-top3').addEventListener('click', () => {
        flipBack(document.querySelector('#recommend-container'));
    });
}

// Function to flip back from table to cards
function flipBack(container) {
    const originalHTML = container.getAttribute('data-original-html');
    if (originalHTML) {
        container.innerHTML = originalHTML;
        // Re-attach event listeners
        const flipBtn = document.getElementById('flip-recommendations');
        const moreBtn = document.getElementById('more-recommendations');
        
        if (flipBtn) {
            flipBtn.addEventListener('click', () => {
                flipToTable(container);
            });
        }
        
        if (moreBtn) {
            moreBtn.addEventListener('click', () => {
                container.remove();
                const form = document.getElementById('recommend-form');
                form.reset();
                form.style.display = 'block';
                window.scrollTo({ top: form.offsetTop, behavior: 'smooth' });
                setTitle('home');
            });
        }
    }
}

// Function to display recommendation results
function displayRecommendations(recommendations) {
    const form = document.getElementById('recommend-form');

    // Generate Session ID
    generateSessionId();
    
    // Sort recommendations by score in descending order and take top 3
    const topRecommendations = recommendations
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

    // Create results container - sama seperti form, max-w-2xl
    const resultsContainer = document.createElement('div');
    resultsContainer.id = 'recommend-container';
    resultsContainer.className = 'w-full max-w-2xl bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg';
    setTitle('result');

    // Create cards grid
    const cardsGrid = document.createElement('div');
    cardsGrid.className = 'grid grid-cols-1 md:grid-cols-3 gap-6 mb-8';

    // Add recommendation cards
    topRecommendations.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'bg-gray-50 dark:bg-gray-700 rounded-xl shadow p-4 transform hover:scale-105 transition-all duration-300';
        card.innerHTML = createCard(item);
        cardsGrid.appendChild(card);
    });

    resultsContainer.appendChild(cardsGrid);

    // Button container dengan flip dan cari rekomendasi lain
    const buttonContainer = createButtons();
    resultsContainer.appendChild(buttonContainer);

    // Hide form and show results
    form.style.display = 'none';
    form.parentNode.insertBefore(resultsContainer, form);

    // Add flip recommendations functionality
    document.getElementById('flip-recommendations').addEventListener('click', () => {
        flipToTable(resultsContainer);
    });

    // Add back button functionality
    document.getElementById('more-recommendations').addEventListener('click', () => {
        resultsContainer.remove();
        form.reset();
        form.style.display = 'block';
        const multiSelects = ['family', 'waktu', 'situasi', 'cuaca', 'tempat'];
        multiSelects.forEach(id => {
            const selected = document.getElementById(`${id}-selected`);
            const placeholder = selected.querySelector('.placeholder');
            const tags = selected.querySelectorAll('.tag');
            tags.forEach(tag => tag.remove()); // hapus semua tag
            placeholder.classList.remove('hidden'); // tampilkan placeholder lagi
            document.getElementById(`${id}-values`).value = '';
        });
        window.scrollTo({ top: form.offsetTop, behavior: 'smooth' });
        setTitle('home');
    });
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        Notes: document.getElementById('notes').value,
        Karakter_Gender: document.getElementById('karakter-gender').value,
        Family_Parfum: document.getElementById('family-values').value.split(',').filter(Boolean),
        Waktu_Pakai: document.getElementById('waktu-values').value.split(',').filter(Boolean),
        Situasi: document.getElementById('situasi-values').value.split(',').filter(Boolean),
        Cuaca: document.getElementById('cuaca-values').value.split(',').filter(Boolean),
        Tempat: document.getElementById('tempat-values').value.split(',').filter(Boolean)
    };

    for (const key in formData) {
        if (key === 'Notes') continue;

        if (Array.isArray(formData[key])) {
            formData[key] = formData[key].map(x => x.toLowerCase().trim().replace(/ /g, '_'));
        } else if (typeof formData[key] === 'string') {
            formData[key] = formData[key].toLowerCase().trim().replace(/ /g, '_');
        }
    }

    try {
        // Send data to backend API
        const response = await fetch('https://dimasip7-backend-sistem-rekomendasi.hf.space/recommendations/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();
        
        // Check if response is valid
        if (!response.ok) {
            throw new Error(data.detail || 'Error from server');
        }

        // Extract top 3 recommendations
        const topRecommendations = data.top_3.map(item => ({
            name: item['Nama Offline'],
            onlineName: item['Nama Online'],
            image: 'img/parfum1.png', // Placeholder image
            gender: item['Gender'],
            family: item['Family Parfum'],
            waktu: item['Waktu Pakai'],
            situasi: item['Situasi'],
            cuaca: item['Cuaca'],
            tempat: item['Tempat'],
            score: item['Similarity']
        }));

        // Extract all recommendations for table view
        window.allRecommendations = data.all_recommendations.map(item => ({
            name: item['Nama Offline'],
            onlineName: item['Nama Online'],
            score: item['Similarity']
        }));

        // Display recommendations (top 3)
        displayRecommendations(topRecommendations);

    } catch (error) {
        console.error('Error fetching recommendations:', error);
        alert('Terjadi kesalahan saat mengambil rekomendasi. Silakan coba lagi nanti.');
    }
    
}

export { handleFormSubmit, displayRecommendations };