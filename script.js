// IMAGE DATA

let photos = [
    {
        id: 1,
        name: 'Sunset',
        category: 'Nature',
        src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 2,
        name: 'Modern Building',
        category: 'Cities',
        src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 3,
        name: 'Purple Flower',
        category: 'Flowers',
        src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900',
        favorite: true,
        trash: false
    },
    {
        id: 4,
        name: 'Mountain View',
        category: 'Travel',
        src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 5,
        name: 'Luxury Car',
        category: 'Cars',
        src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 6,
        name: 'City Night',
        category: 'Cities',
        src: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 7,
        name: 'Green Leaves',
        category: 'Nature',
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 8,
        name: 'Palm Tree',
        category: 'Travel',
        src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 9,
        name: 'Pink Flowers',
        category: 'Flowers',
        src: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 10,
        name: 'Road Trip',
        category: 'Travel',
        src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 11,
        name: 'Forest',
        category: 'Nature',
        src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900',
        favorite: false,
        trash: false
    },
    {
        id: 12,
        name: 'Sports Car',
        category: 'Cars',
        src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900',
        favorite: false,
        trash: false
    }
];

const sportsCarPhotos = [
    { id: 13, name: 'Mercedes at Dawn', src: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 14, name: 'White Track Coupe', src: 'https://images.unsplash.com/photo-1762170904867-eda21916d7ec?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 15, name: 'Red Performance Coupe', src: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 16, name: 'Blue Sports Car', src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 17, name: 'Supercar', src: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 18, name: 'Classic Mustang', src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 19, name: 'Sports Car on the Road', src: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 20, name: 'Midnight Coupe', src: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 21, name: 'Red Roadster', src: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 22, name: 'Performance Sedan', src: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 23, name: 'Modern Supercar', src: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 24, name: 'Track Day', src: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 25, name: 'Black Sports Coupe', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 26, name: 'Coupe in the City', src: 'https://images.unsplash.com/photo-1551830820-330a71b99659?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 27, name: 'White Performance Car', src: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 28, name: 'Sports Car Detail', src: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 29, name: 'Blue Coupe', src: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 30, name: 'Night Drive', src: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 31, name: 'Racing Car', src: 'https://images.unsplash.com/photo-1506610654-064fbba4780c?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 32, name: 'Black Coupe', src: 'https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 33, name: 'McLaren P1 GTR', src: 'https://images.unsplash.com/photo-1516298252535-cf2ac5147f9b?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 34, name: 'Audi R8 on the Road', src: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900', category: 'Cars', favorite: false, trash: false },
    { id: 35, name: 'Red Ferrari 458', src: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=900', category: 'Cars', favorite: false, trash: false }
];

photos.push(...sportsCarPhotos);

let selected = [];
let currentPage = 'all';
let currentCategory = null;
let authMode = 'signin';
let previewPhoto = null;
let currentWallpaperSrc = null;

const wallpaperStorageKey = 'galleryWallpaper';

// DISPLAY PHOTOS

function renderPhotos() {

    const grid = document.getElementById('photoGrid');
    const search = document.getElementById('searchInput').value.toLowerCase();
    const selectedCategory = document.getElementById('categoryFilter').value;
    const sort = document.getElementById('sortFilter').value;

    let filtered = photos.filter(photo => {

        if (currentPage === 'trash') {
            if (!photo.trash) return false;
        } else {
            if (photo.trash) return false;
            if (currentPage === 'favorites' && !photo.favorite) return false;
            if (currentPage === 'album' && photo.category !== currentCategory) return false;
        }

        if (currentPage !== 'album' && selectedCategory !== 'all' &&
            photo.category !== selectedCategory) return false;

        return photo.name.toLowerCase().includes(search) ||
               photo.category.toLowerCase().includes(search);
    });

    if (sort === 'old') {
        filtered.reverse();
    }

    grid.innerHTML = '';

    if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = currentPage === 'favorites'
            ? 'Your favorite photos will appear here.'
            : currentPage === 'trash'
                ? 'Trash is empty.'
                : 'No photos found. Try a different search or upload a photo.';
        grid.appendChild(empty);
    } else {
        filtered.forEach(photo => {
            const isSelected = selected.includes(photo.id);
            const card = document.createElement('div');
            const image = document.createElement('img');
            const checkbox = document.createElement('input');
            const meta = document.createElement('div');
            const name = document.createElement('h3');
            const categoryLabel = document.createElement('p');
            const actions = document.createElement('div');

            card.className = 'photo' + (isSelected ? ' selected' : '');
            image.src = photo.src;
            image.alt = photo.name;
            image.loading = 'lazy';
            image.addEventListener('click', () => openModal(photo));

            checkbox.type = 'checkbox';
            checkbox.checked = isSelected;
            checkbox.setAttribute('aria-label', 'Select ' + photo.name);
            checkbox.addEventListener('click', event => event.stopPropagation());
            checkbox.addEventListener('change', () => toggleSelect(photo.id));

            meta.className = 'photo-meta';
            name.textContent = photo.name;
            categoryLabel.textContent = photo.category;
            meta.append(name, categoryLabel);

            actions.className = 'photo-actions';
            if (currentPage === 'trash') {
                actions.appendChild(createPhotoAction('↶', 'Restore photo', () => restorePhoto(photo.id)));
            } else {
                actions.appendChild(createPhotoAction(
                    photo.favorite ? '♥' : '♡',
                    photo.favorite ? 'Remove from favorites' : 'Add to favorites',
                    () => toggleFavorite(photo.id)
                ));
                actions.appendChild(createPhotoAction('↓', 'Download photo', () => downloadPhoto(photo.src)));
                actions.appendChild(createPhotoAction('⌯', 'Share photo', () => sharePhoto(photo.src)));
                actions.appendChild(createPhotoAction('⋮', 'Move to Trash', () => moveToTrash(photo.id)));
            }

            card.append(image, checkbox, meta, actions);
            grid.appendChild(card);
        });
    }

    updateSelection();
}

function createPhotoAction(label, title, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.title = title;
    button.setAttribute('aria-label', title);
    button.addEventListener('click', action);
    return button;
}

function renderAlbumCounts() {
    document.querySelectorAll('.album').forEach(album => {
        const category = album.dataset.category;
        const count = photos.filter(photo =>
            photo.category === category && !photo.trash
        ).length;
        const countText = album.querySelector('.album-info p');
        if (countText) {
            countText.textContent = count + (count === 1 ? ' photo' : ' photos');
        }
    });
}

// NAVIGATION

function showPage(page, button) {

    currentPage = page;
    currentCategory = null;
    selected = [];

    document.querySelectorAll('.nav button').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeButton = button || document.querySelector('.nav button[data-page="' + page + '"]');
    if (activeButton) activeButton.classList.add('active');

    const isAlbumsPage = page === 'albums';
    const isSettingsPage = page === 'settings';
    const isAccountPage = page === 'account';

    document.getElementById('albumSection').hidden =
        page !== 'all' && !isAlbumsPage;
    document.getElementById('photoSection').hidden =
        isAlbumsPage || isSettingsPage || isAccountPage;
    document.getElementById('settingsSection').hidden = !isSettingsPage;
    document.getElementById('accountSection').hidden = !isAccountPage;
    document.getElementById('seeAlbums').hidden = isAlbumsPage;
    document.getElementById('backToAlbums').hidden = true;
    document.getElementById('categoryFilter').value = 'all';

    const titles = {
        all: 'All Photos',
        albums: 'Your Albums',
        favorites: 'Favorites',
        trash: 'Recently Deleted'
    };

    if (!isSettingsPage && !isAccountPage) {
        document.getElementById('pageTitle').textContent = titles[page] || 'All Photos';
    }

    if (!isAlbumsPage && !isSettingsPage && !isAccountPage) renderPhotos();
    updateSelection();
}


// ALBUM FILTER

function filterCategory(category) {
    currentPage = 'album';
    currentCategory = category;
    selected = [];
    document.getElementById('categoryFilter').value = category;
    document.getElementById('pageTitle').textContent = category;
    document.getElementById('albumSection').hidden = true;
    document.getElementById('photoSection').hidden = false;
    document.getElementById('settingsSection').hidden = true;
    document.getElementById('accountSection').hidden = true;
    document.getElementById('backToAlbums').hidden = false;
    document.querySelectorAll('.nav button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === 'albums');
    });
    renderPhotos();
}

// FAVORITES

function toggleFavorite(id) {

    const photo = photos.find(p => p.id === id);

    if (!photo) return;
    photo.favorite = !photo.favorite;

    renderPhotos();
}

function favoriteSelected() {

    selected.forEach(id => {

        const photo = photos.find(p => p.id === id);

        if (photo) photo.favorite = currentPage !== 'favorites';

    });

    clearSelection();
}


// SELECTION

function toggleSelect(id) {

    if (selected.includes(id)) {

        selected = selected.filter(item => item !== id);

    } else {

        selected.push(id);

    }

    renderPhotos();
}

function updateSelection() {

    const bar = document.getElementById('selectionBar');

    bar.style.display = selected.length ? 'flex' : 'none';
    document.getElementById('selectedCount').textContent =
        selected.length + ' selected';
    document.getElementById('favoriteSelected').textContent =
        currentPage === 'favorites' ? '♥ Remove favorite' : '♡ Favorite';
    document.getElementById('favoriteSelected').hidden = currentPage === 'trash';
    document.getElementById('restoreSelected').hidden = currentPage !== 'trash';
    document.getElementById('deleteSelected').textContent =
        currentPage === 'trash' ? 'Delete permanently' : 'Delete';
}

function clearSelection() {

    selected = [];

    renderPhotos();
}


// DELETE AND RESTORE

function moveToTrash(id) {

    const photo = photos.find(p => p.id === id);

    if (!photo) return;
    photo.trash = true;

    selected = selected.filter(item => item !== id);

    renderPhotos();
}

function deleteSelected() {

    if (currentPage === 'trash') {
        if (!window.confirm('Permanently delete the selected photos? This cannot be undone.')) return;
        photos = photos.filter(photo => !selected.includes(photo.id));
        selected = [];
        renderAlbumCounts();
        renderPhotos();
        return;
    }

    selected.forEach(id => {
        const photo = photos.find(p => p.id === id);
        if (photo) photo.trash = true;
    });
    selected = [];
    renderAlbumCounts();
    renderPhotos();
}

function restorePhoto(id) {

    const photo = photos.find(p => p.id === id);

    if (!photo) return;
    photo.trash = false;
    renderAlbumCounts();
    renderPhotos();
}

function restoreSelected() {
    selected.forEach(id => {
        const photo = photos.find(p => p.id === id);
        if (photo) photo.trash = false;
    });
    selected = [];
    renderAlbumCounts();
    renderPhotos();
}


// DOWNLOAD

function downloadPhoto(src) {

    const link = document.createElement('a');

    link.href = src;
    link.download = 'gallery-photo.jpg';
    link.target = '_blank';

    link.click();
}

function downloadSelected() {

    selected.forEach(id => {

        const photo = photos.find(p => p.id === id);

        if (photo) {
            downloadPhoto(photo.src);
        }

    });
}


// SHARE

async function sharePhoto(src) {

    try {

        const response = await fetch(src);

        const blob = await response.blob();

        const file = new File([blob], 'gallery-photo.jpg', {
            type: blob.type
        });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {

            await navigator.share({
                files: [file],
                title: 'My Photo'
            });

        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(src);
            alert('Image link copied!');
        } else {
            window.prompt('Copy this image link:', src);
        }

    } catch (error) {
        alert('Could not share this image. ' + error.message);
    }
}


// IMAGE PREVIEW

function openModal(photo) {
    previewPhoto = photo;
    document.getElementById('previewImage').src = photo.src;
    document.getElementById('previewImage').alt = photo.name;
    document.getElementById('previewCaption').textContent = photo.name;
    document.getElementById('wallpaperStatus').textContent =
        currentWallpaperSrc === photo.src
            ? 'This photo is your current wallpaper.'
            : 'Set this photo as the gallery background.';
    document.getElementById('setWallpaperBtn').disabled =
        currentWallpaperSrc === photo.src;
    document.getElementById('setWallpaperBtn').textContent =
        currentWallpaperSrc === photo.src ? 'Wallpaper set' : 'Set as wallpaper';
    document.getElementById('removeWallpaperBtn').hidden = !currentWallpaperSrc;
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
    document.getElementById('previewImage').src = '';
    previewPhoto = null;
}

function applyWallpaper(src) {
    currentWallpaperSrc = src;
    document.body.style.setProperty('--wallpaper-image', 'url("' + src + '")');
    document.body.classList.add('wallpaper-active');
}

function setWallpaper() {
    if (!previewPhoto) return;

    applyWallpaper(previewPhoto.src);
    const status = document.getElementById('wallpaperStatus');

    try {
        if (previewPhoto.src.startsWith('data:')) {
            localStorage.removeItem(wallpaperStorageKey);
            status.textContent = 'Wallpaper set for this session. Uploaded photos are not saved after reload.';
        } else {
            localStorage.setItem(wallpaperStorageKey, previewPhoto.src);
            status.textContent = 'Wallpaper set and saved for your next visit.';
        }
    } catch (error) {
        status.textContent = 'Wallpaper set for this session, but could not be saved: ' + error.message;
    }

    document.getElementById('setWallpaperBtn').disabled = true;
    document.getElementById('setWallpaperBtn').textContent = 'Wallpaper set';
    document.getElementById('removeWallpaperBtn').hidden = false;
}

function removeWallpaper() {
    currentWallpaperSrc = null;
    document.body.style.removeProperty('--wallpaper-image');
    document.body.classList.remove('wallpaper-active');

    const status = document.getElementById('wallpaperStatus');
    try {
        localStorage.removeItem(wallpaperStorageKey);
        status.textContent = 'Wallpaper removed.';
    } catch (error) {
        status.textContent = 'Wallpaper removed for this session, but the saved setting could not be cleared: ' + error.message;
    }

    document.getElementById('setWallpaperBtn').disabled = false;
    document.getElementById('setWallpaperBtn').textContent = 'Set as wallpaper';
    document.getElementById('removeWallpaperBtn').hidden = true;
}

function restoreWallpaper() {
    try {
        const savedWallpaper = localStorage.getItem(wallpaperStorageKey);
        if (savedWallpaper) applyWallpaper(savedWallpaper);
    } catch (error) {
        console.error('Could not restore the saved gallery wallpaper:', error);
    }
}


// UPLOAD PHOTOS

document.getElementById('fileInput').addEventListener('change', function(e) {

    Array.from(e.target.files).forEach(file => {

        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();

        reader.onload = function(event) {

            photos.unshift({

                id: Date.now() + Math.random(),

                name: file.name,

                category: document.getElementById('categoryFilter').value === 'all'
                    ? (currentCategory || 'Nature')
                    : document.getElementById('categoryFilter').value,

                src: event.target.result,

                favorite: false,

                trash: false

            });

            renderAlbumCounts();
            renderPhotos();
        };

        reader.onerror = function() {
            alert('Could not read ' + file.name + '. Please try another image.');
        };

        reader.readAsDataURL(file);

    });

    this.value = '';
});


// VIEW MODE

function setView(view) {

    const grid = document.getElementById('photoGrid');

    grid.classList.toggle('list-view', view === 'list');

    document.getElementById('gridBtn').classList.toggle(
        'active', view === 'grid'
    );

    document.getElementById('listBtn').classList.toggle(
        'active', view === 'list'
    );
}


// THEME

function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    document.getElementById('themeBtn').textContent = isLight ? '☀' : '☾';
    document.getElementById('settingsThemeBtn').textContent =
        isLight ? 'Switch to dark theme' : 'Switch to light theme';
}


// INITIALIZE

document.querySelectorAll('.nav button[data-page]').forEach(button => {
    button.addEventListener('click', () => showPage(button.dataset.page, button));
});

document.querySelectorAll('.album').forEach(album => {
    album.addEventListener('click', () => filterCategory(album.dataset.category));
    album.setAttribute('tabindex', '0');
    album.setAttribute('role', 'button');
    album.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            filterCategory(album.dataset.category);
        }
    });
});

document.getElementById('seeAlbums').addEventListener('click', () => showPage('albums'));
document.getElementById('backToAlbums').addEventListener('click', () => showPage('albums'));
document.getElementById('searchInput').addEventListener('input', renderPhotos);
document.getElementById('categoryFilter').addEventListener('change', () => {
    if (currentPage === 'album') {
        const category = document.getElementById('categoryFilter').value;
        if (category === 'all') {
            showPage('all');
            return;
        }
        currentCategory = category;
        document.getElementById('pageTitle').textContent = category;
    }
    renderPhotos();
});
document.getElementById('sortFilter').addEventListener('change', renderPhotos);
document.getElementById('themeBtn').addEventListener('click', toggleTheme);
document.getElementById('settingsThemeBtn').addEventListener('click', toggleTheme);
document.getElementById('openTrashBtn').addEventListener('click', () => showPage('trash'));
document.getElementById('continueAsGuestBtn').addEventListener('click', () => showPage('all'));
document.getElementById('gridBtn').addEventListener('click', () => setView('grid'));
document.getElementById('listBtn').addEventListener('click', () => setView('list'));
document.getElementById('uploadBtn').addEventListener('click', () => {
    document.getElementById('fileInput').click();
});
document.getElementById('favoriteSelected').addEventListener('click', favoriteSelected);
document.getElementById('downloadSelected').addEventListener('click', downloadSelected);
document.getElementById('restoreSelected').addEventListener('click', restoreSelected);
document.getElementById('deleteSelected').addEventListener('click', deleteSelected);
document.getElementById('clearSelection').addEventListener('click', clearSelection);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('setWallpaperBtn').addEventListener('click', setWallpaper);
document.getElementById('removeWallpaperBtn').addEventListener('click', removeWallpaper);
document.getElementById('modal').addEventListener('click', event => {
    if (event.target.id === 'modal') closeModal();
});

document.getElementById('authModeBtn').addEventListener('click', () => {
    authMode = authMode === 'signin' ? 'signup' : 'signin';
    const isSignup = authMode === 'signup';
    const nameField = document.getElementById('nameField');
    const nameInput = document.getElementById('nameInput');
    const passwordInput = document.getElementById('passwordInput');

    nameField.hidden = !isSignup;
    nameInput.required = isSignup;
    passwordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
    passwordInput.value = '';
    document.getElementById('authTitle').textContent =
        isSignup ? 'Create your account' : 'Welcome back';
    document.getElementById('authDescription').textContent =
        isSignup ? 'Create an account to organize your favorite moments.' : 'Sign in to see your favorite moments.';
    document.getElementById('authSubmitBtn').textContent =
        isSignup ? 'Create account' : 'Sign in';
    document.getElementById('authModePrompt').textContent =
        isSignup ? 'Already have an account?' : 'New to Gallery?';
    document.getElementById('authModeBtn').textContent =
        isSignup ? 'Sign in' : 'Create an account';
    document.getElementById('authStatus').textContent =
        'Sign-in services are not connected yet. Your details will not be sent or saved.';
});

document.getElementById('accountForm').addEventListener('submit', event => {
    event.preventDefault();
    document.getElementById('authStatus').textContent =
        'Authentication is not connected yet. Your details were not sent or saved.';
    document.getElementById('passwordInput').value = '';
});

document.querySelectorAll('.provider-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('authStatus').textContent =
            button.dataset.provider + ' sign-in is not configured yet. No information has been sent.';
    });
});

document.getElementById('togglePasswordBtn').addEventListener('click', () => {
    const passwordInput = document.getElementById('passwordInput');
    const toggleButton = document.getElementById('togglePasswordBtn');
    const showPassword = passwordInput.type === 'password';

    passwordInput.type = showPassword ? 'text' : 'password';
    toggleButton.textContent = showPassword ? 'Hide' : 'Show';
    toggleButton.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
    toggleButton.setAttribute('aria-pressed', String(showPassword));
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
});

renderAlbumCounts();
restoreWallpaper();
renderPhotos();