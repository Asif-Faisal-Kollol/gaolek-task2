document.getElementById("searchBtn").addEventListener("click", function() {
  let query = document.querySelector(".search-box input").value;
  if(query.trim() !== ""){
    alert("Searching for: " + query);
  } else {
    alert("Please enter a search term.");
  }
});
/*2nd page*/
// Optional: soft scroll when clicking arrows (works if row overflows horizontally).
const row = document.getElementById('cardsRow');
const left = document.querySelector('.arrow.left');
const right = document.querySelector('.arrow.right');

function scrollRow(dir = 1) {
  // scroll by one card width
  const card = row.querySelector('.product-card');
  if (!card) return;
  row.scrollBy({ left: dir * (card.offsetWidth + 22), behavior: 'smooth' });
}

left.addEventListener('click', () => scrollRow(-1));
right.addEventListener('click', () => scrollRow(1));

/*5th page*/
// Testimonial row scrolling
const tRow = document.getElementById('testimonialsRow');
const tLeft = document.querySelector('.testimonials-container .arrow.left');
const tRight = document.querySelector('.testimonials-container .arrow.right');

function scrollTestimonials(dir = 1) {
  const card = tRow.querySelector('.testimonial-card');
  if (!card) return;
  tRow.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: 'smooth' });
}

tLeft.addEventListener('click', () => scrollTestimonials(-1));
tRight.addEventListener('click', () => scrollTestimonials(1));
