document.addEventListener('DOMContentLoaded', () => {
    fetch("https://dimasip7-backend-sistem-rekomendasi.hf.space/feedback/")
    .then(res => res.json())
    .then(data => {
        sessionStorage.setItem('feedback_data', JSON.stringify(data));
        feedbackData.length = 0; // Clear existing data
        feedbackData.push(...data); // Populate with fetched data
        updateAccuracy();
    })
    .catch(err => console.error("Error fetching feedback data:", err));
});


export const feedbackData = JSON.parse(sessionStorage.getItem('feedback_data')) || [];

// Feedback Button Handler
export function feedbackButton() {
    document.addEventListener('click', (e) => {
        const button = e.target.closest('.match-btn');
        if (!button) return;

        e.preventDefault();
        e.stopPropagation();

        const group = button.closest('.match-group');
        const parfumName = button.dataset.name;
        const feedback = button.dataset.value;

        group.querySelectorAll(".match-btn").forEach(btn => {
            btn.classList.remove("bg-emerald-500", "bg-red-500", "text-white", "dark:bg-emerald-800", "dark:bg-red-800");
            btn.classList.add("bg-gray-300", "dark:bg-gray-700", "text-gray-800", "dark:text-gray-200");
        });

        if (feedback === "cocok") {
            button.classList.add("bg-emerald-500", "dark:bg-emerald-800", "text-white");
        } else {
            button.classList.add("bg-red-500", "dark:bg-red-800", "text-white");
        }

        // Session ID
        const sessionId = Number(sessionStorage.getItem('current_session'));
        const existingIndex = feedbackData.findIndex(item => item.session_id === sessionId && item.parfum === parfumName);
        if (existingIndex !== -1) {
            feedbackData[existingIndex].feedback = feedback;
            feedbackData[existingIndex].timestamp = new Date().toISOString();
        } else {
            feedbackData.push({
                session_id: sessionId,
                parfum: parfumName,
                feedback: feedback,
                timestamp: new Date().toISOString()
            });
        }

        sessionStorage.setItem('feedback_data', JSON.stringify(feedbackData));

        updateAccuracy();
        // Kirim feedback terbaru ke backend
        fetch("https://dimasip7-backend-sistem-rekomendasi.hf.space/feedback/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_id: sessionId,
                parfum: parfumName,
                feedback: feedback,
                timestamp: new Date().toISOString()
            })
        })
        .then(res => res.json())
        .then(res => console.log("Saved:", res))
        .catch(err => console.error("Error:", err));
    });
}

// Generate Session ID
export function generateSessionId() {
    let lastSession = Number(localStorage.getItem("session_id") || 0);
    lastSession++;
    localStorage.setItem("session_id", lastSession);
    sessionStorage.setItem("current_session", lastSession);
}

// Update Accuration Data
function updateAccuracy() {
    // Update accuracy statistics
    const likedCount = feedbackData.filter(item => item.feedback === "cocok").length;
    const dislikedCount = feedbackData.filter(item => item.feedback === "tidak").length;
    const total = feedbackData.length;

    if (total === 0) return;

    const accuracy = total > 0 ? Math.round((likedCount / total) * 100) : 0;
    
    document.querySelectorAll('[accuracy-value]').forEach(el => {
        el.textContent = `${accuracy}%`;
    });
    document.getElementById('liked-count').textContent = `${likedCount} Parfum`;
    document.getElementById('disliked-count').textContent = `${dislikedCount} Parfum`;
    document.getElementById('total-feedback').textContent = `${total} Feedback`;

    // Update progress bar
    const progressBar = document.getElementById('accuracy-circle');
    const radius = progressBar.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    progressBar.style.strokeDasharray = circumference

    const offset = circumference - (accuracy / 100) * circumference;

    progressBar.style.transition = 'stroke-dashoffset 0.3s ease-out';
    progressBar.style.strokeDashoffset = circumference;

    setTimeout(() => {
        progressBar.style.transition = 'stroke-dashoffset 1s cubic-bezier(0.65, 0, 0.35, 1)';
        progressBar.style.strokeDashoffset = offset;
    }, 100);
}