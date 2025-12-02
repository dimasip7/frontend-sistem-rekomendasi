import { formatText, generateDescription } from './utility.js';

// Title
export function setTitle(type) {
    const mainTitle = document.getElementById('main-title');
    const subTitle = document.getElementById('sub-title');

    if (!mainTitle || !subTitle) return;

    const titles = {
        home: {
            mainTitle: 'Temukan Parfum yang Tepat Untukmu',
            subTitle: 'Masukkan preferensimu di bawah ini dan biarkan Heaven Scent memilihkan 3 parfum terbaik ✨'
        },
        result: {
            mainTitle: 'Hasil Rekomendasi',
            subTitle: 'Berikut adalah parfum terbaik berdasarkan preferensimu 💫'
        }
    };

    if (titles[type]) {
        mainTitle.textContent = titles[type].mainTitle;
        subTitle.textContent = titles[type].subTitle;
    }
}

// Card Rekomendasi
export function createCard(item) {
    return `
        <div class="relative pb-3">
            <div class="aspect-w-1 aspect-h-1 w-full rounded-lg bg-gray-100 overflow-hidden">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-center object-cover">
            </div>
            <span class="absolute top-2 right-2 bg-indigo-600 text-white text-sm font-semibold px-2.5 py-1 rounded-full">
                ${(item.score * 100).toFixed(0)}% Cocok
            </span>
        </div>
        <h3 class="text-lg font-semibold mt-2 line-clamp-1">${item.name}</h3>
        <p class="text-xs italic text-indigo-600 dark:text-indigo-400 font-medium mb-2 line-clamp-1">
            Online : ${item.onlineName}
        </p>
        <div class="mt-2 flex flex-col items-start space-y-2">
            <span class="px-2 py-1 bg-indigo-100 dark:bg-indigo-700/50 text-indigo-800 dark:text-indigo-100 rounded-md text-sm">
                ${formatText(item.gender)}
            </span>
            <span class="px-2 py-1 bg-indigo-100 dark:bg-indigo-700/50 text-indigo-800 dark:text-indigo-100 rounded-md text-sm">
                ${formatText(item.family)}
            </span>
        </div>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-4">
            ${generateDescription(item.score)}
        </p>
        <div class="match-group mt-4 flex justify-between items-center gap-2 w-full">
            <button type="button" class="match-btn flex-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 px-2.5 py-1.5 rounded text-xs font-semibold transition-all duration-200 shadow hover:scale-105 whitespace-nowrap"
                    data-name="${item.name}" data-value="cocok">
                <span>👍</span>
                <span class="inline sm:hidden">Cocok</span>
            </button>

            <button type="button" class="match-btn flex-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 px-2.5 py-1.5 rounded text-xs font-semibold transition-all duration-200 shadow hover:scale-105 whitespace-nowrap"
                    data-name="${item.name}" data-value="tidak">
                <span>👎</span>
                <span class="inline sm:hidden">Tidak Cocok</span>
            </button>
        </div>
    `;
}

// Button 
export function createButtons() {
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'flex flex-col sm:flex-row gap-3 w-full';
    buttonContainer.innerHTML = `
        <button id="flip-recommendations"
            class="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors duration-200">
            Lihat Semua Rekomendasi
        </button>
        <button id="more-recommendations"
            class="flex-1 px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 dark:bg-gray-500 dark:hover:bg-gray-600 transition-colors duration-200">
            Cari Rekomendasi Lain
        </button>
    `;

    return buttonContainer;
}

// Tabel rekomendasi lengkap
export function createTable() {
    return `
        <div class="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 px-6 space-y-6">
            <div class="max-h-80 overflow-y-auto rounded-lg border border-gray-300 dark:border-gray-700 mb-8">
                <table class="w-full text-sm">
                    <thead class="bg-indigo-600 text-white sticky top-0 z-10 shadow">
                        <tr>
                            <th class="px-6 py-4 text-left font-bold">No</th>
                            <th class="px-6 py-4 text-left font-bold">Nama Online</th>
                            <th class="px-6 py-4 text-left font-bold">Nama Offline</th>
                            <th class="px-6 py-4 text-center font-bold">Similarity</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                        ${window.allRecommendations.map((rec, idx) => `
                            <tr class="border-b border-gray-200 dark:border-gray-700 hover:bg-indigo-50 dark:hover:bg-indigo-700/20 transition-colors duration-150">
                                <td class="px-6 py-4 text-gray-700 dark:text-gray-300 font-semibold">${idx + 1}</td>
                                <td class="px-6 py-4 text-gray-700 dark:text-gray-300">${rec.onlineName || '-'}</td>
                                <td class="px-6 py-4 text-gray-900 dark:text-white font-semibold">${rec.name}</td>
                                <td class="px-6 py-4 text-center">
                                    <span class="inline-block px-4 py-1 bg-indigo-100 dark:bg-indigo-700/50 text-indigo-700 dark:text-indigo-300 rounded-full font-bold text-xs">
                                        ${(rec.score).toFixed(5)}
                                    </span>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div class="flex justify-center">
                <button id="back-to-top3" 
                    class="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-all duration-200 font-semibold text-base shadow-lg hover:shadow-xl">
                    Kembali ke Rekomendasi Top 3
                </button>
            </div>
        </div>
    `;
}