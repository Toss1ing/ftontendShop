
const FILTER = {
    ALL: 'all',
    FAVORITE: 'favorite',
    COMPARISON: 'comparison',
    HIDDEN: 'hidden'
}

const FAVORITE_STORAGE_KEY = 'favoriteProducts';
const COMPARISON_STORAGE_KEY = 'comparisonProducts';
const HIDDEN_STORAGE_KEY = 'hiddenProducts';

const FILTER_STORAGE_KEY = 'currentFilter';
const HIDDEN_CHECKBOX_STORAGE_KEY = 'checkboxState'

const favoriteProducts = new Set(loadFavorites());
const comparisonProducts = new Set(loadComparison());
const hiddenProducts = new Set(loadHidden());

let currentFilter = loadCurrentFilter();
let showHidden = loadCurrentHiddenCheckboxState();

document.addEventListener('DOMContentLoaded', () => {

    const searchInput = document.getElementById('search-input');
    const searchForm = document.querySelector('.site-header__search-form');

    const filterButtons = document.querySelectorAll('.catalog__filter-button');

    const checkboxButton = document.getElementById('show-hidden-checkbox');

    const productGrid = document.getElementById('product-grid');

    checkboxButton.checked = showHidden;

    syncFilterButtons(filterButtons);
    updateUi();

    productGrid.addEventListener('click', (event) => {
       const button = event.target.closest('.product-card__action-button') ;

       if(!button) {
           return
       }

       const card = button.closest('.product-card');
       const productId = card.dataset.id;
       const actionType = button.dataset.action;

       if(actionType === FILTER.FAVORITE) {
           toggleFavoriteButton(productId);
       }
       if(actionType === FILTER.COMPARISON) {
            toggleComparisonButton(productId);
       }

       if(actionType === FILTER.HIDDEN) {
           toggleHiddenButton(productId);
       }

       updateUi(searchInput.value);
    });

    filterButtons.forEach((button) => {
       button.addEventListener('click', () => {
          currentFilter = button.dataset.filter;
          saveCurrentFilter();
          syncFilterButtons(filterButtons);

          updateUi(searchInput.value);
       });
    });

    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
    });

    searchInput.addEventListener('input', (event) => {
        if(event.target.value.length > 3) {
            updateUi(event.target.value);
        } else {
            updateUi()
        }
    });

    checkboxButton.addEventListener('change', (event) => {
        showHidden = event.target.checked;
        saveHiddenCheckboxState();

        updateUi(searchInput.value);
    });
});

function updateUi(searchValue = '') {
    const filteredProducts = getFilteredProducts(searchValue);
    renderProducts(filteredProducts);
}

function loadFavorites() {
    const storedFavorite = localStorage.getItem(FAVORITE_STORAGE_KEY);

    try {
        return JSON.parse(storedFavorite);
    } catch (error) {
        console.log(error.message);
        return [];
    }
}

function loadComparison() {
    const storedComparison = localStorage.getItem(COMPARISON_STORAGE_KEY);

    try {
        return JSON.parse(storedComparison);
    } catch (error) {
        return [];
    }
}

function loadHidden() {
    const storedHidden = localStorage.getItem(HIDDEN_STORAGE_KEY);

    try {
        return JSON.parse(storedHidden);
    } catch (error) {
        return [];
    }
}

function loadCurrentFilter() {
    const storedCurrentFilter = localStorage.getItem(FILTER_STORAGE_KEY);

    if(!storedCurrentFilter) {
        return FILTER.ALL;
    }

    return storedCurrentFilter;
}

function loadCurrentHiddenCheckboxState() {
    const storedValue = localStorage.getItem(HIDDEN_CHECKBOX_STORAGE_KEY);

    if(!storedValue) {
        return false;
    }

    return storedValue === 'true';
}

function saveCurrentFilter() {
    localStorage.setItem(
        FILTER_STORAGE_KEY,
        currentFilter
    );
}

function saveFavorite() {
    localStorage.setItem(
        FAVORITE_STORAGE_KEY,
        JSON.stringify([...favoriteProducts])
    );
}

function saveComparison() {
    localStorage.setItem(
        COMPARISON_STORAGE_KEY,
        JSON.stringify([...comparisonProducts])
    );
}

function saveHidden() {
    localStorage.setItem(
        HIDDEN_STORAGE_KEY,
        JSON.stringify([...hiddenProducts])
    )
}

function saveHiddenCheckboxState() {
    localStorage.setItem(
        HIDDEN_CHECKBOX_STORAGE_KEY,
        showHidden.toString()
    );
}


function syncFilterButtons(buttons) {
    buttons.forEach((button) => {
        button.classList.toggle(
            'catalog__filter-button--active',
            button.dataset.filter === currentFilter
        );
    });
}
