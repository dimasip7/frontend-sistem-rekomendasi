import { setupUI } from './ui.js';
import { setupMultiSelect } from './multiselect.js';
import { handleFormSubmit} from './recommendation.js';
import { feedbackButton } from './accuration.js';

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setupUI();

    ['family', 'waktu', 'situasi', 'cuaca', 'tempat'].forEach(setupMultiSelect);
    
    // Add form submission handler
    const form = document.getElementById('recommend-form');
    form.addEventListener('submit', handleFormSubmit);

    // Add feedback button handler
    feedbackButton();
});