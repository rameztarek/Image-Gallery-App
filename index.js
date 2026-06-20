const galleryContainer = document.querySelector('.gallery-container');
let images = [];

async function getImages() {
  const response = await fetch('./data.json', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  });
  return await response.json();
}

function renderGallery(items) {
  galleryContainer.innerHTML = '';

  items.forEach(item => {
    galleryContainer.innerHTML += `
      <div class="gallery-item w-full h-[300px] overflow-hidden rounded-lg shadow-md">
        <img onclick="focusImage(this)" src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-cover">
      </div>
    `;
  });
}

async function main() {
  images = await getImages();
  renderGallery(images);
}

function changeImage(category) {
  console.log(`Changing image to category: ${category}`);

  if (category === 'All') {
    renderGallery(images);
    return;
  }

  const filteredImages = images.filter(image => image.category === category);
  renderGallery(filteredImages);
}

main();

const categories = [
  { id: 'all-btn', category: 'All' },
  { id: 'nature-btn', category: 'Nature' },
  { id: 'dogs-btn', category: 'Dogs' },
  { id: 'cats-btn', category: 'Cats' },
  { id: 'waves-btn', category: 'Waves' }
];

categories.forEach(({ id, category }) => {
  const button = document.getElementById(id);
  if (button) {
    button.addEventListener('click', () => changeImage(category));
  }
});

function focusImage(img) {
  img.addEventListener('click', () => {
    const focusImageContainer = document.querySelector('.focus-image');
    focusImageContainer.innerHTML = `
      <div class="fixed inset-0 bg-black/60 bg-opacity-75 flex justify-center items-center z-50">
        <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-[80vh] rounded-lg shadow-lg">
        <button id="close-focus" onclick="closeFocusImage()" class="absolute top-4 right-4 text-white text-2xl font-bold">&times;</button>
      </div>
    `;  })
}

function closeFocusImage() {
  const focusImageContainer = document.querySelector('.focus-image');
  focusImageContainer.innerHTML = '';
}