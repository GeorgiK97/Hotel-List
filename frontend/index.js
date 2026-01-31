const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("resultsDiv");
const wishlistBtn = document.getElementById("wishlistBtn");
const favoritesBtn = document.getElementById("favoritesBtn")

// Helpers to add hotel to lists in localStorage (used by per-item buttons)
function addToList(key, hotel, btn) {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    const exists = list.some(h => h.name === hotel.name && h.city === hotel.city);
    if (!exists) {
        list.push(hotel);
        localStorage.setItem(key, JSON.stringify(list));
        if (btn) { btn.textContent = 'Added'; btn.disabled = true; }
    } else {
        if (btn) { btn.textContent = 'Already added'; btn.disabled = true; }
    }
}

function addToWishlist(hotel, btn) {
    addToList('wishlist', hotel, btn); 
 }
function addToFavorites(hotel, btn) { 
    addToList('favoriteList', hotel, btn);
 }

function selectHotel(hotelName, hotelCity) {
    const hotelObj = { name: hotelName, city: hotelCity };
    localStorage.setItem('selectedHotel', JSON.stringify(hotelObj));
}

if (searchBtn && resultsDiv) {
  searchBtn.addEventListener('click', async()=>{
    const city = searchInput.value;
    const url = `http://localhost:5000/api/hotels?city=${city}`;
    const response = await fetch(url);
    try{
        if(!response.ok){
            throw new Error(`Response status: ${response.status}`)
        }
        const result = await response.json();
        resultsDiv.innerHTML = '';
        const ul = document.createElement('ul');
        resultsDiv.appendChild(ul);
        result.forEach(hotel => {
            const li = document.createElement('li');

            const nameSpan = document.createElement('span');
            nameSpan.textContent = hotel.name + ' (' + hotel.city + ')';
            nameSpan.style.marginRight = '12px';
            nameSpan.style.cursor = 'pointer';
            nameSpan.addEventListener('click', () => {
                selectHotel(hotel.name, hotel.city);
            });

            const itemWishlistBtn = document.createElement('button');
            itemWishlistBtn.textContent = 'Add to Wishlist';
            itemWishlistBtn.style.marginRight = '8px';
            itemWishlistBtn.addEventListener('click', () => addToWishlist(hotel, itemWishlistBtn));

            const itemFavBtn = document.createElement('button');
            itemFavBtn.textContent = 'Add to Favorites';
            itemFavBtn.addEventListener('click', () => addToFavorites(hotel, itemFavBtn));

            li.appendChild(nameSpan);
            li.appendChild(itemWishlistBtn);
            li.appendChild(itemFavBtn);
            ul.appendChild(li);
        });
    } catch(error){
        console.error(error.message)
    }
  })
}

if (favoritesBtn) {
  favoritesBtn.addEventListener('click', () => {
    window.location.href = 'favoriteList.html';
  });
}

if (wishlistBtn) {
  wishlistBtn.addEventListener('click', () => {
    window.location.href = 'wishlist.html';
  });
}

// If this script is loaded on favoriteList.html, render the favorites
function renderFavoritesPage() {
    const container = document.getElementById('favHotels');
    if (!container) return;

    const list = JSON.parse(localStorage.getItem('favoriteList') || '[]');
    container.innerHTML = '';
    if (!list.length) {
        container.innerHTML = '<p>No favorites yet.</p>';
        return;
    }

    const ul = document.createElement('ul');
    list.forEach(h => {
        const li = document.createElement('li');
        const removeBtn = document.createElement('button')
        removeBtn.textContent = '❌';
            removeBtn.addEventListener('click', () => {
                const current = JSON.parse(localStorage.getItem('favoriteList') || '[]');
                const filtered = current.filter(item => !(item.name === h.name && item.city === h.city));
                if (filtered.length === 0) {
                    localStorage.removeItem('favoriteList');
                } else {
                    localStorage.setItem('favoriteList', JSON.stringify(filtered));
                }
                renderFavoritesPage();
            });
        li.textContent = `${h.name} (${h.city})`;
        li.appendChild(removeBtn);
        ul.appendChild(li);
    });
    container.appendChild(ul);
}
 
renderFavoritesPage();

function renderwishlistPage() {
    const container = document.getElementById('wishHotels');
    if (!container) return;

    const list = JSON.parse(localStorage.getItem('wishlist') || '[]');
    container.innerHTML = '';
    if (!list.length) {
        container.innerHTML = '<p>No hotels yet.</p>';
        return;
    }

    const ul = document.createElement('ul');
    list.forEach(h => {
        const li = document.createElement('li');
        const nameSpan = document.createElement('span');
        nameSpan.textContent = `${h.name} (${h.city})`;
        nameSpan.style.marginRight = '10px';

        const removeBtn = document.createElement('button');
        removeBtn.textContent = '❌';
        removeBtn.title = 'Remove from wishlist';
        removeBtn.style.marginLeft = '6px';
        removeBtn.addEventListener('click', () => {
            const current = JSON.parse(localStorage.getItem('wishlist') || '[]');
            const filtered = current.filter(item => !(item.name === h.name && item.city === h.city));
            if (filtered.length === 0) {
                localStorage.removeItem('wishlist');
            } else {
                localStorage.setItem('wishlist', JSON.stringify(filtered));
            }
            renderwishlistPage();
        });

        li.appendChild(nameSpan);
        li.appendChild(removeBtn);
        ul.appendChild(li);
    });
    container.appendChild(ul);
}

renderwishlistPage();