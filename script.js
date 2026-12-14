// ===== Saved progress =====
let tried = [];
const savedText = localStorage.getItem("foodex-tried");
if (savedText !== null) {
  tried = JSON.parse(savedText);
}

function saveProgress() {
  localStorage.setItem("foodex-tried", JSON.stringify(tried));
}

// ===== Current filters =====
let currentCuisine = "all";
let currentStatus = "all";

function updatePage() {
  showProgress();
  showCards();
}

function showCards() {
  const cardsArea = document.getElementById("cards");
  cardsArea.innerHTML = "";
  let shownCount = 0;

  for (let i = 0; i < restaurants.length; i++) {
    const restaurant = restaurants[i];
    const isTried = tried.includes(restaurant.id);

    let show = true;
    if (currentCuisine !== "all" && restaurant.cuisine !== currentCuisine) {
      show = false;
    }
    if (currentStatus === "tried" && isTried === false) {
      show = false;
    }
    if (currentStatus === "not-tried" && isTried === true) {
      show = false;
    }

    if (show) {
      cardsArea.appendChild(makeCard(restaurant, isTried));
      shownCount++;
    }
  }

  if (shownCount === 0) {
    cardsArea.innerHTML = "<p>No restaurants match these filters.</p>";
  }
}

function makeCard(restaurant, isTried) {
  let number = "#0" + restaurant.id;
  if (restaurant.id < 10) {
    number = "#00" + restaurant.id;
  }

  const card = document.createElement("article");
  card.className = "card";
  card.id = "card-" + restaurant.id;
  if (isTried) {
    card.className = "card tried";
  }

  let statusText = "Not tried yet";
  if (isTried) {
    statusText = "Tried!";
  }

  card.innerHTML =
    '<p class="number">' + number + '</p>' +
    '<h2>' + restaurant.name + '</h2>' +
    '<p class="cuisine">' + restaurant.cuisine + '</p>' +
    '<p>' + restaurant.neighborhood + '<br>' + restaurant.address + '</p>' +
    '<p>' + restaurant.note + '</p>' +
    '<p>' + statusText + '</p>';

  // Mark as tried / Undo button
  const triedButton = document.createElement("button");
  triedButton.textContent = "Mark as tried";
  if (isTried) {
    triedButton.textContent = "Undo";
  }
  triedButton.addEventListener("click", () => toggleTried(restaurant.id));
  card.appendChild(triedButton);

  // Cook it at home button
  const cookButton = document.createElement("button");
  cookButton.textContent = "Cook it at home";
  cookButton.addEventListener("click", () => getRecipe(restaurant));
  card.appendChild(cookButton);

  return card;
}

// ===== Mark as tried / Undo button =====
function toggleTried(id) {
  if (tried.includes(id)) {
    const position = tried.indexOf(id);
    tried.splice(position, 1);
  } else {
    tried.push(id);
  }
  saveProgress();
  updatePage();
}

// ===== Cuisine dropdown =====
const cuisineFilter = document.getElementById("cuisine-filter");

cuisineFilter.addEventListener("change", () => {
  currentCuisine = cuisineFilter.value;
  updatePage();
});

// ===== All / Tried / Not tried buttons =====
const allButton = document.getElementById("all-btn");
const triedFilterButton = document.getElementById("tried-btn");
const notTriedButton = document.getElementById("not-tried-btn");

function setStatus(status) {
  currentStatus = status;

  // Reset all three buttons
  allButton.className = "";
  triedFilterButton.className = "";
  notTriedButton.className = "";
  allButton.setAttribute("aria-pressed", "false");
  triedFilterButton.setAttribute("aria-pressed", "false");
  notTriedButton.setAttribute("aria-pressed", "false");

  if (status === "all") {
    allButton.className = "active";
    allButton.setAttribute("aria-pressed", "true");
  }
  if (status === "tried") {
    triedFilterButton.className = "active";
    triedFilterButton.setAttribute("aria-pressed", "true");
  }
  if (status === "not-tried") {
    notTriedButton.className = "active";
    notTriedButton.setAttribute("aria-pressed", "true");
  }

  updatePage();
}

allButton.addEventListener("click", () => setStatus("all"));
triedFilterButton.addEventListener("click", () => setStatus("tried"));
notTriedButton.addEventListener("click", () => setStatus("not-tried"));

// ===== Progress bar and badges =====
function showProgress() {
  const count = tried.length;
  const total = restaurants.length;

  document.getElementById("progress-text").textContent = count + " of " + total + " tried";
  const bar = document.getElementById("progress-bar");
  bar.max = total;
  bar.value = count;

  const triedCuisines = [];
  let mostInOneCuisine = 0;

  for (let i = 0; i < restaurants.length; i++) {
    const restaurant = restaurants[i];
    if (tried.includes(restaurant.id) && !triedCuisines.includes(restaurant.cuisine)) {
      triedCuisines.push(restaurant.cuisine);

      const cuisineCount = countTried(restaurant.cuisine);
      if (cuisineCount > mostInOneCuisine) {
        mostInOneCuisine = cuisineCount;
      }
    }
  }

  let html = "";
  html += makeBadge("First Bite", count >= 1);
  html += makeBadge("Regular", mostInOneCuisine >= 3);
  html += makeBadge("World Tour", triedCuisines.length >= 5);
  html += makeBadge("Halfway There", count >= total / 2);
  html += makeBadge("Foodex Complete", count === total);
  document.getElementById("badges").innerHTML = html;
}

function countTried(cuisine) {
  let cuisineCount = 0;
  for (let i = 0; i < restaurants.length; i++) {
    if (restaurants[i].cuisine === cuisine && tried.includes(restaurants[i].id)) {
      cuisineCount++;
    }
  }
  return cuisineCount;
}

function makeBadge(name, earned) {
  if (earned) {
    return '<li class="badge earned">' + name + '</li>';
  } else {
    return '<li class="badge">' + name + ' (locked)</li>';
  }
}

// ===== Pick for me button =====
const message = document.getElementById("message");

document.getElementById("pick-btn").addEventListener("click", () => {
  const notTried = [];
  for (let i = 0; i < restaurants.length; i++) {
    if (!tried.includes(restaurants[i].id)) {
      notTried.push(restaurants[i]);
    }
  }

  if (notTried.length === 0) {
    message.textContent = "You have tried every place. Foodex complete!";
    return;
  }

  const randomNumber = Math.floor(Math.random() * notTried.length);
  const pick = notTried[randomNumber];

  message.textContent = "Your next stop: " + pick.name;
});

// ===== Cook it at home (TheMealDB API) =====
const recipeBox = document.getElementById("recipe");

function getRecipe(restaurant) {
  recipeBox.style.display = "block";
  recipeBox.innerHTML = "<p>Loading a recipe...</p>";
  recipeBox.scrollIntoView();

  const url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + restaurant.recipeSearch;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.meals === null) {
        recipeBox.innerHTML = "<p>Sorry, no recipe was found.</p>";
        addCloseButton();
      } else {
        showRecipe(data.meals[0]);
      }
    })
    .catch(() => {
      recipeBox.innerHTML = "<p>Sorry, the recipe could not be loaded.</p>";
      addCloseButton();
    });
}

function showRecipe(meal) {
  recipeBox.innerHTML =
    "<h2>Cook it at home: " + meal.strMeal + "</h2>" +
    '<img src="' + meal.strMealThumb + '" alt="' + meal.strMeal + '">' +
    "<h3>Instructions</h3>" +
    "<p>" + meal.strInstructions + "</p>";
  addCloseButton();
}

function addCloseButton() {
  const closeButton = document.createElement("button");
  closeButton.textContent = "Close recipe";
  closeButton.addEventListener("click", () => {
    recipeBox.style.display = "none";
  });
  recipeBox.appendChild(closeButton);
}

// ===== Start the app =====
updatePage();
