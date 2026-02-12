import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const form = document.querySelector(".search-form");
const loader = document.querySelector(".loader");
const gallery = document.querySelector(".gallery");

const input = form.elements.searchQuery;
const PIXABAY_API_KEY = "54526996-ee532c7c03c526da473d85494";

const lightbox = new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = input.value.trim();

  if (query === "") {
    iziToast.warning({
      message: "Please enter a search term",
      position: "topRight",
    });
    return;
  }

  loader.style.display = "block";
  gallery.innerHTML = "";

  const params = new URLSearchParams({
    key: PIXABAY_API_KEY,
    q: query,
    image_type: "photo",
    orientation: "horizontal",
    safesearch: "true",
  });

  const url = `https://pixabay.com/api/?${params}`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(response.status);
      }
      return response.json();
    })
    .then((data) => {
      if (!data.hits || data.hits.length === 0) {
        iziToast.error({
          message:
            "Sorry, there are no images matching your search query. Please try again!",
          position: "topRight",
        });
        return;
      }

      const markup = createGalleryMarkup(data.hits);
      gallery.insertAdjacentHTML("beforeend", markup);

      lightbox.refresh();
    })
    .catch(() => {
      iziToast.error({
        message: "Something went wrong. Please try again later!",
        position: "topRight",
      });
    })
    .finally(() => {
      loader.style.display = "none";
    });
});

function createGalleryMarkup(images) {
  return images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `
        <li class="gallery-item">
          <a class="gallery-link" href="${largeImageURL}">
            <img
              class="gallery-image"
              src="${webformatURL}"
              alt="${tags}"
              loading="lazy"
            />
          </a>

          <div class="image-info">
            <p class="info-item"><b>Likes</b> ${likes}</p>
            <p class="info-item"><b>Views</b> ${views}</p>
            <p class="info-item"><b>Comments</b> ${comments}</p>
            <p class="info-item"><b>Downloads</b> ${downloads}</p>
          </div>
        </li>
      `
    )
    .join("");
}
