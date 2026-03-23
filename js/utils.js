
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

    saveFavorite();
}

function toggleComparisonButton(productId) {
    if(comparisonProducts.has(productId)) {
        comparisonProducts.delete(productId);
    } else {
        comparisonProducts.add(productId);
    }

    saveComparison();
}

function toggleHiddenButton(productId) {
    if(hiddenProducts.has(productId)) {
        hiddenProducts.delete(productId);
    } else {
        hiddenProducts.add(productId);
    }

    saveHidden();
}