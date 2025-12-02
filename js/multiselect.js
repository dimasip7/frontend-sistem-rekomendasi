// Multi-select functionality
function setupMultiSelect(selectId) {
    const selected = document.getElementById(`${selectId}-selected`);
    const options = document.getElementById(`${selectId}-options`);
    const optionItems = Array.from(options.querySelectorAll('li'));
    const placeholder = selected.querySelector('.placeholder');
    const hiddenInput = document.getElementById(`${selectId}-values`);

    function updateAria(open) {
        selected.setAttribute('aria-expanded', String(open));
        options.classList.toggle('hidden', !open);
    }

    function getSelectedValues() {
        return Array.from(selected.querySelectorAll('.tag')).map(t => t.dataset.value);
    }

    function syncHidden() {
        const vals = getSelectedValues();
        hiddenInput.value = vals.join(',');
        placeholder.classList.toggle('hidden', vals.length > 0);
    }

    function createTag(text) {
        const tag = document.createElement('span');
        tag.className = 'tag flex-shrink-0 inline-flex items-center gap-1 bg-indigo-100 dark:bg-indigo-700/50 text-indigo-800 dark:text-indigo-100 px-2 py-1 rounded-md text-sm transition-colors duration-200 whitespace-nowrap';
        tag.dataset.value = text;
        tag.innerHTML = `
            <span class="truncate max-w-[100px]">${text}</span>
            <button type="button" 
                    class="remove-tag ml-1 text-indigo-600 dark:text-indigo-300 hover:text-indigo-800 dark:hover:text-indigo-100 transition-colors duration-200 flex-shrink-0"
                    aria-label="Remove ${text}">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        `;

        const removeBtn = tag.querySelector('.remove-tag');
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tag.remove();
            syncHidden();
        });

        return tag;
    }

    function addTag(text) {
        if (!text) return;
        if (getSelectedValues().includes(text)) return;
        
        const tag = createTag(text);
        selected.insertBefore(tag, placeholder);
        syncHidden();
    }

    // Click handlers
    selected.addEventListener('click', () => {
        if (options.classList.contains('hidden')) {
            updateAria(true);
        }
    });

    optionItems.forEach(li => {
        li.addEventListener('click', () => {
            addTag(li.textContent.trim());
            updateAria(false);
            selected.focus();
        });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!selected.contains(e.target) && !options.contains(e.target)) {
            updateAria(false);
        }
    });

    // Initialize
    syncHidden();
}

export { setupMultiSelect };