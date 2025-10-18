// Toggle admin form (admin.html)
const showFormBtn = document.getElementById('showFormBtn');
const adminForm = document.querySelector('.admin-form');
if (showFormBtn && adminForm) {
  showFormBtn.addEventListener('click', (e) => {
    e.preventDefault();
    adminForm.style.display = (adminForm.style.display === 'none' || adminForm.style.display === '') ? 'block' : 'none';
    if (adminForm.style.display === 'block') adminForm.scrollIntoView({ behavior: 'smooth' });
  });
}

// Add business (admin.html) - UPDATED to match main HTML structure
const addBtn = document.getElementById('addBusinessBtn');
if (addBtn) {
  addBtn.addEventListener('click', () => {
    const name = document.getElementById('businessName').value.trim();
    const contact = document.getElementById('contactInfo').value.trim();
    const category = document.getElementById('category').value.trim();
    const location = document.getElementById('location').value.trim();
    const productService = document.getElementById('productService').value.trim();
    const description = document.getElementById('description').value.trim();

    if (!name || !contact || !category || !productService) {
      alert('Please enter business name, contact info, category, and products/services.');
      return;
    }

    const contactForTel = contact.replace(/\s+/g, '');
    let businesses = JSON.parse(localStorage.getItem('businesses')) || [];
    
    // Use same data structure as main HTML
    businesses.push({ 
      name, 
      contact, 
      contactForTel, 
      category, 
      location, 
      productService, 
      description 
    });
    
    localStorage.setItem('businesses', JSON.stringify(businesses));

    // Clear form
    document.getElementById('businessName').value = '';
    document.getElementById('contactInfo').value = '';
    document.getElementById('category').value = '';
    document.getElementById('location').value = '';
    document.getElementById('productService').value = '';
    document.getElementById('description').value = '';

    displayBusinesses();
    alert('Business added successfully!');
  });
}

// Display businesses - UPDATED to match main HTML structure
document.addEventListener('DOMContentLoaded', displayBusinesses);

function displayBusinesses(filteredCategory) {
  const businesses = JSON.parse(localStorage.getItem('businesses')) || [];
  const container = document.getElementById('businessContainer');
  if (!container) return;
  container.innerHTML = '';

  let list = businesses;
  if (filteredCategory && filteredCategory !== 'All') {
    list = businesses.filter(b => (b.category || '').toLowerCase() === filteredCategory.toLowerCase());
  }

  if (list.length === 0) {
    container.innerHTML = '<li class="no-businesses-message">No businesses found.</li>';
    return;
  }

  list.forEach((b) => {
    const li = document.createElement('li');
    li.className = 'business-card';
    const contactLink = `<a href="tel:${(b.contactForTel || b.contact).replace(/\s+/g, '')}">${b.contact}</a>`;
    
    li.innerHTML = `
      <div class="business-info">
        <div class="business-name"><strong>${escapeHtml(b.name)}</strong></div>
        <div class="business-contact">Contact: ${contactLink}</div>
        <div class="business-category">Category: ${escapeHtml(b.category || '')}</div>
        ${b.location ? `<div class="business-location">Location: ${escapeHtml(b.location)}</div>` : ''}
        ${b.productService ? `<div class="business-products">Products/Services: ${escapeHtml(b.productService)}</div>` : ''}
        ${b.description ? `<div class="business-description">${escapeHtml(b.description)}</div>` : ''}
      </div>
    `;
    container.appendChild(li);
  });
}

// Category filter buttons
const categoryButtons = document.querySelectorAll('.category-btn');
categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    displayBusinesses(category);
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});

// Escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}