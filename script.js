// Select the total price element
const total = document.querySelector(".total");

// Function to update total price
function updateTotal() {
  let sum = 0;

  document.querySelectorAll(".card").forEach((card) => {
    const price = parseInt(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent);

    sum += price * quantity;
  });

  total.textContent = sum + " $";
}

// PLUS BUTTON
const plusButtons = document.querySelectorAll(".fa-plus-circle");

plusButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const quantity = this.nextElementSibling;
    quantity.textContent = parseInt(quantity.textContent) + 1;
    updateTotal();
  });
});

// MINUS BUTTON
const minusButtons = document.querySelectorAll(".fa-minus-circle");

minusButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const quantity = this.previousElementSibling;

    if (parseInt(quantity.textContent) > 0) {
      quantity.textContent = parseInt(quantity.textContent) - 1;
    }

    updateTotal();
  });
});

// DELETE BUTTON
const deleteButtons = document.querySelectorAll(".fa-trash-alt");

deleteButtons.forEach((button) => {
  button.addEventListener("click", function () {
    this.closest(".card-body").remove();
    updateTotal();
  });
});

// LIKE BUTTON
const hearts = document.querySelectorAll(".fa-heart");

hearts.forEach((heart) => {
  heart.addEventListener("click", function () {
    this.classList.toggle("liked");
  });
});

// Calculate total when page loads
updateTotal();