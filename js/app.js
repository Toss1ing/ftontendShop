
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
    checkboxButton.checked = showHidden;

    syncFilterButtons(filterButtons);
    renderProducts(getFilteredProducts());
    bindCardButtons();

    filterButtons.forEach((button) => {
       button.addEventListener('click', () => {
          currentFilter = button.dataset.filter;
          console.log(currentFilter);
          saveCurrentFilter();
          syncFilterButtons(filterButtons);

          const filteredProducts = getFilteredProducts(searchInput.value);
          renderProducts(filteredProducts);
          bindCardButtons();
       });
    });

    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
    });

    searchInput.addEventListener('input', (event) => {
        let filteredProducts;
        if(event.target.value.length > 3) {
            filteredProducts = getFilteredProducts(event.target.value);
        } else {
            filteredProducts = getFilteredProducts();
        }

        renderProducts(filteredProducts);
        bindCardButtons();
    });

    checkboxButton.addEventListener('change', (event) => {
        showHidden = event.target.checked;
        saveHiddenCheckboxState();

        const filteredProducts = getFilteredProducts(searchInput.value);
        renderProducts(filteredProducts);
        bindCardButtons();
    });
});

function bindCardButtons() {
    const cardButtons =
        document.querySelectorAll('.product-card__action-button');

    cardButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const card = button.closest('.product-card');
            const productId = card.dataset.id;
            const actionType = button.dataset.action;


            if(actionType === FILTER.FAVORITE) {
                toggleFavoriteButton(productId);
                button.classList.toggle('product-card__favorite-button--active')
            }
            if(actionType === FILTER.COMPARISON) {
                toggleComparisonButton(productId);
                button.classList.toggle('product-card__comparison-button--active')
            }

            if(actionType === FILTER.HIDDEN) {
                toggleHiddenButton(productId);
                button.classList.toggle('product-card__hidden-button--active')
            }

            const searchInput = document.getElementById('search-input');
            const filteredProducts = getFilteredProducts(searchInput.value);

            renderProducts(filteredProducts);
            bindCardButtons();
        });
    });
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
