import{S as p,i as a}from"./assets/vendor-bqRJDAzz.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(e){if(e.ep)return;e.ep=!0;const t=n(e);fetch(e.href,t)}})();const u=document.querySelector(".search-form"),l=document.querySelector(".loader"),c=document.querySelector(".gallery"),f=u.elements.searchQuery,d="54526996-ee532c7c03c526da473d85494",y=new p(".gallery a",{captionsData:"alt",captionDelay:250});u.addEventListener("submit",s=>{s.preventDefault();const r=f.value.trim();if(r===""){a.warning({message:"Please enter a search term",position:"topRight"});return}l.style.display="block",c.innerHTML="";const o=`https://pixabay.com/api/?${new URLSearchParams({key:d,q:r,image_type:"photo",orientation:"horizontal",safesearch:"true"})}`;fetch(o).then(e=>{if(!e.ok)throw new Error(e.status);return e.json()}).then(e=>{if(!e.hits||e.hits.length===0){a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}const t=g(e.hits);c.insertAdjacentHTML("beforeend",t),y.refresh()}).catch(()=>{a.error({message:"Something went wrong. Please try again later!",position:"topRight"})}).finally(()=>{l.style.display="none"})});function g(s){return s.map(({webformatURL:r,largeImageURL:n,tags:o,likes:e,views:t,comments:i,downloads:m})=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${n}">
            <img
              class="gallery-image"
              src="${r}"
              alt="${o}"
              loading="lazy"
            />
          </a>

          <div class="image-info">
            <p class="info-item"><b>Likes</b> ${e}</p>
            <p class="info-item"><b>Views</b> ${t}</p>
            <p class="info-item"><b>Comments</b> ${i}</p>
            <p class="info-item"><b>Downloads</b> ${m}</p>
          </div>
        </li>
      `).join("")}
//# sourceMappingURL=index.js.map
