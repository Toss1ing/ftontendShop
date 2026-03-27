function createProductCard(product) {

    const template = document.getElementById('product-card-template');
    const card = template.content.firstElementChild.cloneNode(true);

    const isFavorite = favoriteProducts.has(product.id);
    const isHidden = hiddenProducts.has(product.id);
    const isComparison = comparisonProducts.has(product.id);

    const shouldRenderAsHidden = isHidden && showHidden;

    card.dataset.id = product.id;

    if (shouldRenderAsHidden) {
        card.classList.add('product-card--hidden');
    }

    const image = card.querySelector('.product-card__image');
    image.src = product.image || '';
    image.alt = product.title;

    const price = card.querySelector('.product-card__price');
    price.textContent = `${product.price} ${mapCurrency(product.currency)}`;

    const title = card.querySelector('.product-card__title');
    title.textContent = product.title;

    const description = card.querySelector('.product-card__description');
    description.textContent = product.description;

    const favoriteButton = card.querySelector('.product-card__favorite-button');
    const comparisonButton = card.querySelector('.product-card__comparison-button');
    const hiddenButton = card.querySelector('.product-card__hidden-button');

    if (isFavorite) {
        favoriteButton.classList.add('product-card__favorite-button--active');
    }

    if (isComparison) {
        comparisonButton.classList.add('product-card__comparison-button--active');
    }

    if (isHidden) {
        hiddenButton.classList.add('product-card__hidden-button--active');
    }

    const ratingContainer = card.querySelector('.product-card__rating');
    ratingContainer.append(createRatingStars(product.rating));

    return card;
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
        product.title.toLowerCase().includes(normalValue);
    })
}

function renderProducts(productList) {
    const grid = document.getElementById('product-grid');
    const fragment = document.createDocumentFragment();

    productList.forEach((product) => {
        const card = createProductCard(product);
        fragment.append(card);
    });

    grid.replaceChildren(fragment);
}

function createRatingStars(rating) {
    const ratingWidth = (rating / 5) * 100;

    const ratingElement = document.createElement('div');
    ratingElement.className = 'rating';

    const ratingBase = document.createElement('div');
    ratingBase.className = 'rating__base';

    const ratingFill = document.createElement('div');
    ratingFill.className = 'rating__fill';
    ratingFill.style.width = `${ratingWidth}%`;

    for (let i = 0; i < 5; ++i) {
        const emptyStar = document.createElement('i');
        emptyStar.className = 'fa-regular fa-star';
        ratingBase.append(emptyStar);

        const fillStar = document.createElement('i');
        fillStar.className = 'fa-solid fa-star';
        ratingFill.append(fillStar);
    }

    ratingElement.append(ratingBase, ratingFill);

    return ratingElement;
}