function scrollToDest() {
  document.getElementById("destinations").scrollIntoView({
    behavior: "smooth"
  });
}

function showAlert(event) {
  event.preventDefault();
  
  const name = document.querySelector('[name="name"]').value;
  const phone = document.querySelector('[name="phone"]').value;
  const email = document.querySelector('[name="email"]').value;

  alert(`Thank you ${name}! We will contact you at ${phone} or ${email}.`);
}

/* SCROLL ANIMATION */
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < window.innerHeight - 100) {
      card.classList.add("show");
    }
  });
});