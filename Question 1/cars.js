 // Student Number: 225261772

const cars = [
  { name: "Cabriolet", type: "Vintage", make: "Ford", img: "ford-cabriolet.jpg" },
  { name: "Beetle", type: "Classic", make: "VW", img: "vw-beetle.jpg" },
  { name: "Supra", type: "Sports", make: "Toyota", img: "toyota-supra.jpg" },
  { name: "E-Class", type: "Sedan", make: "Benz", img: "mercedes-benz-eclass.jpg" },
  { name: "M3", type: "Coupe", make: "BMW", img: "bmw-m3.jpg" },
  { name: "A4", type: "Sedan", make: "Audi", img: "audi-a4.jpg" },

  { name: "Skyline GT-R", type: "Sports", make: "Nissan", img: "nissan-gtr.jpg" },
  { name: "Model 3", type: "Highland", make: "Tesla", img: "tesla.jpg" }
]

const makeList = document.getElementById("make-list");
const carName = document.getElementById("car-name");
const carType = document.getElementById("car-type");
const carImg = document.getElementById("car-img");
const guessBtn = document.getElementById("guess-btn");
const correctCounter = document.getElementById("correct");
const totalCounter = document.getElementById("total");

let correctGuesses = 0;
let totalGuesses = 0;
let currentCar = null;

function populateDropdown() {
  const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];
  makes.forEach((make, index) => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    makeList.appendChild(option);
  });
}

function getRandomCar() {
  return cars[Math.floor(Math.random() * cars.length)];
}

function displayCar(car) {
  carName.textContent = car.name;
  carType.textContent = car.type;
  carImg.src = car.img;
  carImg.classList.remove("hidden");
  currentCar = car;
  guessBtn.classList.remove("disabled");
  guessBtn.disabled = false;
}

function processGuess() {
  guessBtn.disabled = true;
  guessBtn.classList.add("disabled");

  const selectedMake = makeList.value;
  totalGuesses++;

  if (selectedMake === currentCar.make) {
    correctGuesses++;
  }

  correctCounter.textContent = correctGuesses;
  totalCounter.textContent = totalGuesses;

  const newCar = getRandomCar();
  displayCar(newCar);
}

window.onload = function () {
  populateDropdown();
  displayCar(getRandomCar());
  guessBtn.addEventListener("click", processGuess);
};