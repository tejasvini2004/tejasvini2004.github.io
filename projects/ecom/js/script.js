const categoryGrid = document.querySelector(".swiper-wrapper");



const categoryList = document.getElementById("categoryList");
const productList = document.getElementById("productList");
const pagination = document.getElementById("pagination");

let allProducts = [];
let currentPage = 1;
let limit = 10;


fetch('https://dummyjson.com/products/category-list')
  .then(res => res.json())
  .then(categories => {
    categoryGrid.innerHTML = "";

    categories.forEach(cat => {
      categoryGrid.innerHTML += `
        <div class="col-md-2 col-sm-4 col-6 mb-3">
          <div class="cat-box" onclick="loadProduct('${cat}')">
            <img src="https://img.icons8.com/ios-filled/100/shopping-bag.png">
            <p class="mb-0">${cat}</p>
          </div>
        </div>
      `;
    });
  })
  .catch(err => console.error(err));


/* Load all products on page load */
fetch('https://dummyjson.com/products?limit=100')
  .then(res => res.json())
  .then(data => {
    allProducts = data.products;
    currentPage = 1;
    render();
  });

function render() {
  displayProduct();
  setupPagination();
}

/* Load categories */
fetch('https://dummyjson.com/products/category-list')
  .then(res => res.json())
  .then(categories => {
    categoryList.innerHTML = "";
    categories.forEach(category => {
      categoryList.innerHTML += `
        <li>
          <a href="#" class="dropdown-item" onclick="loadProduct('${category}')">
            ${category}
          </a>
        </li>`;
    });
  });

function loadProduct(cat) {
  fetch(`https://dummyjson.com/products/category/${cat}`)
    .then(res => res.json())
    .then(data => {
      allProducts = data.products;
      currentPage = 1;
      render();
    });
}

function displayProduct() {
  productList.innerHTML = "";

  let start = (currentPage - 1) * limit;
  let end = start + limit;
  let pageItems = allProducts.slice(start, end);

  pageItems.forEach(product => {
    productList.innerHTML += `
      <div class="col-md-3 mb-3">
        <div class="card h-100 shadow">
          <img src="${product.thumbnail}" class="card-img-top">
          <div class="card-body">
            <h6 class="card-title">${product.title}</h6>
            <p class="card-text">$${product.price}</p>
            <button class="btn btn-sm btn-primary">Add to cart</button>
          </div>
        </div>
      </div>`;
  });
}

function setupPagination() {
  pagination.innerHTML = "";
  let pageCount = Math.ceil(allProducts.length / limit);

  for (let i = 1; i <= pageCount; i++) {
    pagination.innerHTML += `
      <li class="page-item ${i === currentPage ? 'active' : ''}">
        <a class="page-link" href="javascript:void(0)" onclick="changePage(${i})">
          ${i}
        </a>
      </li>`;
  }
}

function changePage(page) {
  currentPage = page;
  displayProduct(allProducts);
  setupPagination(allProducts);
}






var swiper = new Swiper(".swiper", {
  slidesPerView: 6,
  spaceBetween: 15,
  loop: false,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: { slidesPerView: 3 },
    576: { slidesPerView: 4 },
    768: { slidesPerView: 5 },
    992: { slidesPerView: 6 },
  },
});
