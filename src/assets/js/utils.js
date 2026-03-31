
function mapCurrency(currency) {
    const currencyMap = {
        USD: '$',
        BYN: 'Br',
        RUB: '₽'
    }

    return currencyMap[currency] || currency;
}

function toggleFavoriteButton (productId) {
    if(favoriteProducts.has(productId)) {
        favoriteProducts.delete(productId);
    } else {
        favoriteProducts.add(productId);
    }

    saveToStorage(FAVORITE_STORAGE_KEY, favoriteProducts);
}

function toggleComparisonButton(productId) {
    if(comparisonProducts.has(productId)) {
        comparisonProducts.delete(productId);
    } else {
        comparisonProducts.add(productId);
    }

    saveToStorage(COMPARISON_STORAGE_KEY, comparisonProducts);
}

function toggleHiddenButton(productId) {
    if(hiddenProducts.has(productId)) {
        hiddenProducts.delete(productId);
    } else {
        hiddenProducts.add(productId);
    }

    saveToStorage(HIDDEN_STORAGE_KEY, hiddenProducts);
}