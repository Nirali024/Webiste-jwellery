// script.js

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Product card hover effect
const products = document.querySelectorAll('.product');
products.forEach(product => {
    product.addEventListener('mouseover', () => {
        product.classList.add('hovered');
    });
    product.addEventListener('mouseout', () => {
        product.classList.remove('hovered');
    });
});

// Live search filter (future extension)
// const searchInput = document.querySelector('#search');
// searchInput.addEventListener('input', () => {
//     const query = searchInput.value.toLowerCase();
//     products.forEach(product => {
//         const title = product.querySelector('h3').textContent.toLowerCase();
//         product.style.display = title.includes(query) ? 'block' : 'none';
//     });
// });
// Amazon-style interactivity: language switch, dropdown sorting, and dynamic filters

// Language Switcher Functionality
document.getElementById("language-selector")?.addEventListener("change", function () {
  const selectedLang = this.value;
  alert(`Language changed to: ${selectedLang}`);
  // Add logic for actual translation if needed
});

// Country Code Autofill (if phone input exists)
document.getElementById("country")?.addEventListener("change", function () {
  const country = this.value;
  const phoneInput = document.getElementById("phone");
  const codes = {
    India: "+91",
    USA: "+1",
    UK: "+44",
    Australia: "+61",
    Canada: "+1",
  };
  if (phoneInput && codes[country]) {
    phoneInput.value = codes[country] + " ";
  }
});

// Price Range Filter
const priceRange = document.getElementById("priceRange");
const productCards = document.querySelectorAll(".product");

priceRange?.addEventListener("input", function () {
  const selectedPrice = parseInt(this.value);
  productCards.forEach((card) => {
    const price = parseInt(card.dataset.price);
    if (price <= selectedPrice) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// Category Filter
document.getElementById("categoryFilter")?.addEventListener("change", function () {
  const selectedCategory = this.value.toLowerCase();
  productCards.forEach((card) => {
    const category = card.dataset.category.toLowerCase();
    if (selectedCategory === "all" || category === selectedCategory) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// A-Z Product Sorter (Optional)
document.getElementById("sortAZ")?.addEventListener("change", function () {
  const sorted = [...productCards].sort((a, b) => {
    return a.querySelector("h3").innerText.localeCompare(b.querySelector("h3").innerText);
  });

  const grid = document.querySelector(".product-grid");
  if (this.value === "az" && grid) {
    grid.innerHTML = "";
    sorted.forEach((el) => grid.appendChild(el));
  }
});
const links = document.querySelectorAll('.categories a');
const products = document.querySelectorAll('.product');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href').substring(1); // remove #
    
    products.forEach(product => {
      const category = product.getAttribute('data-category');
      if (target === 'all' || category === target) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
});
const links = document.querySelectorAll('.categories a');
const products = document.querySelectorAll('.product');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href').substring(1); // remove #
    
    products.forEach(product => {
      const category = product.getAttribute('data-category');
      if (target === 'all' || category === target) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
});
const links = document.querySelectorAll('.categories a');
const products = document.querySelectorAll('.product');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href').substring(1); // remove #
    
    products.forEach(product => {
      const category = product.getAttribute('data-category');
      if (target === 'all' || category === target) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
});
