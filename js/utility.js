// Function to Format text
export function formatText(text) {
    if (!text) return "-";
    
    // Handle array input
    const items = Array.isArray(text) ? text : [text.toString()];
    
    return items
        .map(item =>
            item
                .trim()
                .split("_")
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")
        )
        .join(", ");
}

// Function to generate description
export function generateDescription(score) {
    let tingkat;

    if (score >= 0.75) {
        tingkat = "Sangat Cocok";
    } else if (score >= 0.5) {
        tingkat = "Cocok";
    } else if (score >= 0.25) {
        tingkat = "Agak Cocok";
    } else {
        tingkat = "Kurang Cocok";
    }

    const templates = [
        `Parfum ini ${tingkat} untuk Anda yang mengutamakan karakter aroma memikat.`,
        `Pilihan parfum yang ${tingkat} bagi Anda pencinta aroma berkelas modern.`,
        `Aroma ini ${tingkat} untuk Anda yang menyukai kesan elegan dan hangat.`,
        `Sebuah parfum yang ${tingkat} dan menghadirkan sentuhan karakter penuh pesona.`,
        `Keharuman ini ${tingkat} bagi Anda yang ingin tampil lebih berkesan.`
    ];

    return templates[Math.floor(Math.random() * templates.length)];
}