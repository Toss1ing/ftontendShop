function createProductCard(product) {

    const isFavorite = favoriteProducts.has(product.id);
    const isHidden = hiddenProducts.has(product.id);
    const isComparison = comparisonProducts.has(product.id);

    const shouldRenderAsHidden = isHidden && showHidden;

    const ratingStars = renderRatingStars(product.rating);

    return `
    <article class="product-card ${shouldRenderAsHidden ? 'product-card--hidden' : ''}" data-id="${product.id}">
        <div class="product-card__image-wrapper">
            <img class="product-card__image" src="${product.image}" alt="${product.title}"/>
            <div>
                <button 
                    class="product-card__action-button product-card__favorite-button ${isFavorite ? 'product-card__favorite-button--active' : ''}" 
                    type="button"
                    data-action="favorite"    
                >
                    <i class="fa-solid fa-heart"></i>
                </button>
                <button 
                    class="product-card__action-button product-card__comparison-button ${isComparison ? 'product-card__comparison-button--active' : ''}" 
                    type="button"
                    data-action="comparison"
                >
                    <i class="fa-solid fa-scale-unbalanced"></i>
                </button>
                <button 
                    class="product-card__action-button product-card__hidden-button ${isHidden ? 'product-card__hidden-button--active' : ''}" 
                    type="button"
                    data-action="hidden"
                >
                    <i class="fa-solid fa-eye-slash"></i>
                </button>
            </div>
        </div>
        <div class="product-card__content">
            <h3 class="product-card__price">${product.price} ${mapCurrency(product.currency)}</h3>
            <div class="product-card__title">${product.title}</div>
            <p class="product-card__description">${product.description}</p>
            <div class="product-card__footer">
                <div class="product-card__rating">
                    ${ratingStars}
                </div>
                <button class="product-card__button" type="button">
                    <span class="product-card__button-icon">
                        <i class="fa-brands fa-opencart"></i>
                    </span>
                </button>
            </div>
        </div>
    </article>
    `
}

function getFilteredProducts(searchValue = '') {

    const normalValue = searchValue.trim().toLowerCase();
    let filteredProducts = products;

    if (currentFilter === FILTER.FAVORITE) {
        filteredProducts = products.filter((product) => favoriteProducts.has(product.id));
    }

    if(currentFilter === FILTER.COMPARISON) {
        filteredProducts = products.filter((product) => comparisonProducts.has(product.id));
    }

    if(!showHidden) {
        filteredProducts = filteredProducts.filter((product) => !hiddenProducts.has(product.id));
    }

    if (!normalValue) {
        return filteredProducts;
    }

    return filteredProducts.filter((product) => {
        return (
            product.title.toLowerCase().includes(normalValue)
        );
    })
}

function renderProducts(productList) {
    const grid = document.getElementById('product-grid')
    grid.innerHTML = productList.map(createProductCard).join('');
}

function renderRatingStars(rating) {
    const ratingWidth = (rating / 5) * 100;

    return `
        <div class="product-card__rating-stars">
            <div class="product-card__rating-stars__base">
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
            </div>
            <div class="product-card__rating-stars__fill" style="width: ${ratingWidth}%;">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
            </div>
        </div>
    `
}