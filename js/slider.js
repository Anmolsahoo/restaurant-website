/* ============ Hero Slider ============ */
const slides = document.querySelectorAll('.hero-slide');
const dots = document.getElementById('heroDots');
let cur = 0;
if (slides.length && dots) {
  slides.forEach((_, i) => {
    const s = document.createElement('span');
    if (i === 0) s.classList.add('active');
    s.addEventListener('click', () => goTo(i));
    dots.appendChild(s);
  });
  const dotEls = dots.querySelectorAll('span');
  function goTo(i) {
    slides[cur].classList.remove('active');
    dotEls[cur].classList.remove('active');
    cur = i;
    slides[cur].classList.add('active');
    dotEls[cur].classList.add('active');
  }
  setInterval(() => goTo((cur + 1) % slides.length), 6000);
}

/* ============ Review Slider (auto-rotating cards) ============ */
const reviews = [
  { name: 'Sophia Martinez', img: 'https://i.pravatar.cc/120?img=47', date: '2 weeks ago', stars: 5, text: 'Absolutely the best fine dining experience I have ever had. The service was impeccable and every dish was a masterpiece.' },
  { name: 'James Anderson', img: 'https://i.pravatar.cc/120?img=12', date: '1 month ago', stars: 5, text: 'Stunning ambience, world-class chefs, and the wine pairing was perfection. Will absolutely return.' },
  { name: 'Aisha Patel', img: 'https://i.pravatar.cc/120?img=45', date: '3 weeks ago', stars: 5, text: 'A celebration of flavor — the tasting menu was unforgettable. The staff treated us like royalty.' },
  { name: 'Marcus Lee', img: 'https://i.pravatar.cc/120?img=33', date: '1 week ago', stars: 5, text: 'Every detail considered, from the lighting to the plating. A true luxury experience worth every penny.' },
  { name: 'Elena Romano', img: 'https://i.pravatar.cc/120?img=49', date: '2 months ago', stars: 5, text: 'I dined here for my anniversary — the chef came out to greet us. Pure elegance.' },
  { name: 'David Kim', img: 'https://i.pravatar.cc/120?img=15', date: '5 days ago', stars: 5, text: 'The signature dish was extraordinary. The presentation was art, the flavors were poetry.' },
];
const rs = document.getElementById('reviewSlider');
function renderReviews(start = 0) {
  if (!rs) return;
  rs.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const r = reviews[(start + i) % reviews.length];
    rs.innerHTML += `
      <div class="review-card">
        <div class="review-top">
          <img src="${r.img}" alt="${r.name}" loading="lazy"/>
          <div>
            <div class="review-name">${r.name} <i class="fa-solid fa-circle-check verified" title="Verified"></i></div>
            <div class="review-date">${r.date}</div>
          </div>
        </div>
        <div class="review-stars">${'★'.repeat(r.stars)}</div>
        <p class="review-text">"${r.text}"</p>
      </div>`;
  }
}
let rIdx = 0;
renderReviews(0);
if (rs) setInterval(() => { rIdx = (rIdx + 1) % reviews.length; renderReviews(rIdx); }, 5000);
