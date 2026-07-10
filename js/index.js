var meals = [
  {
    image: "meal-1.jfif",
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate",
    nationality: "Italian",
    rating: 4.9,
    reviews: 512,
    prepTime: "90 min",
    cookTime: "12 min",
    servings: 2,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g mozzarella",
      "Fresh basil",
    ],
    instructions: [
      "Prepare dough",
      "Make sauce",
      "Add toppings",
      "Bake and serve",
    ],
    nutrition: {
      calories: 560,
      protein: 24,
      carbohydrates: 70,
      fat: 22,
      fiber: 4,
      sodium: 920,
    },
    chefTips: ["Use a pizza stone", "Don't overload toppings"],
    isExtended: true,
  },
  {
    image: "meal-2.jfif",
    name: "Chicken Alfredo Pasta",
    description: "Creamy pasta with grilled chicken and parmesan sauce",
    difficulty: "Easy",
    nationality: "Italian",
    rating: 4.8,
    reviews: 430,
    prepTime: "20 min",
    cookTime: "25 min",
    servings: 4,
    ingredients: [
      "400g fettuccine",
      "2 chicken breasts",
      "200ml cream",
      "Parmesan cheese",
      "Parmesan cheese",
    ],
    instructions: [
      "Cook pasta",
      "Grill chicken",
      "Prepare sauce",
      "Combine and serve",
    ],
    nutrition: {
      calories: 680,
      protein: 38,
      carbohydrates: 58,
      fat: 32,
      fiber: 3,
      sodium: 850,
    },
    chefTips: [
      "Use fresh parmesan",
      "Reserve pasta water",
      "Don't overcook chicken",
      "Use a pizza stone for crispier crust",
    ],
    isExtended: true,
  },
  {
    image: "meal-3.jfif",
    name: "Beef Burger",
    description: "Juicy grilled beef burger with cheddar cheese",
    difficulty: "Easy",
    nationality: "American",
    rating: 4.7,
    reviews: 620,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 2,
    ingredients: [
      "400g ground beef",
      "Burger buns",
      "Lettuce",
      "Tomato",
      "Cheddar cheese",
      "Lettuce",
    ],
    instructions: ["Shape patties", "Grill beef", "Assemble burger", "Serve"],
    nutrition: {
      calories: 720,
      protein: 42,
      carbohydrates: 40,
      fat: 45,
      fiber: 2,
      sodium: 1100,
    },
    chefTips: ["Don't press burgers", "Rest meat before serving"],
    isExtended: false,
  },
  {
    image: "meal-4.jfif",
    name: "Chicken Biryani",
    description: "Aromatic rice dish with spiced chicken",
    difficulty: "Advanced",
    nationality: "Indian",
    rating: 4.9,
    reviews: 780,
    prepTime: "40 min",
    cookTime: "50 min",
    servings: 6,
    ingredients: [
      "500g chicken",
      "Basmati rice",
      "Yogurt",
      "Biryani spices",
      "Onions",
      "Saffron",
      "Mint leaves",
    ],
    instructions: [
      "Marinate chicken",
      "Cook rice",
      "Layer ingredients",
      "Steam and serve",
    ],
    nutrition: {
      calories: 650,
      protein: 35,
      carbohydrates: 75,
      fat: 20,
      fiber: 5,
      sodium: 950,
    },
    chefTips: [
      "Use aged basmati rice",
      "Allow dum cooking",
      " Garnish with fried onions",
      "Use a pizza stone for crispier crust",
    ],
    isExtended: true,
  },
  {
    image: "meal-5.jfif",
    name: "Fish Tacos",
    description: "Crispy fish tacos with fresh slaw",
    difficulty: "Intermediate",
    nationality: "Mexican",
    rating: 4.6,
    reviews: 310,
    prepTime: "20 min",
    cookTime: "18 min",
    servings: 3,
    ingredients: [
      "Fish fillets",
      "Tortillas",
      "Cabbage",
      "Lime",
      "Cilantro",
      "Sour cream",
    ],
    instructions: [
      "Season fish",
      "Cook fish",
      "Prepare slaw",
      "Assemble tacos",
    ],
    nutrition: {
      calories: 490,
      protein: 30,
      carbohydrates: 45,
      fat: 18,
      fiber: 4,
      sodium: 670,
    },
    chefTips: [
      "Use fresh lime juice",
      "Warm tortillas first",
      "Serve immediately for best taste",
    ],
    isExtended: false,
  },
  {
    image: "meal-6.jfif",
    name: "Pad Thai",
    description: "Traditional Thai stir-fried noodles",
    difficulty: "Intermediate",
    nationality: "Thai",
    rating: 4.8,
    reviews: 455,
    prepTime: "25 min",
    cookTime: "20 min",
    servings: 4,
    ingredients: [
      "Rice noodles",
      "Shrimp",
      "Bean sprouts",
      "Peanuts",
      "Eggs",
      "Pad Thai sauce",
      "Bean sprouts",
    ],
    instructions: [
      "Soak noodles",
      "Cook shrimp",
      "Stir-fry ingredients",
      "Serve",
    ],
    nutrition: {
      calories: 580,
      protein: 28,
      carbohydrates: 68,
      fat: 21,
      fiber: 3,
      sodium: 980,
    },
    chefTips: ["Cook on high heat", "Add peanuts before serving"],
    isExtended: true,
  },
  {
    image: "meal-7.jfif",
    name: "Greek Salad",
    description: "Fresh salad with feta cheese and olives",
    difficulty: "Easy",
    nationality: "Greek",
    rating: 4.5,
    reviews: 250,
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 2,
    ingredients: [
      "Tomatoes",
      "Cucumber",
      "Feta cheese",
      "Olives",
      "Red onion",
      "Olive oil",
      "Lemon juice",
    ],
    instructions: ["Chop vegetables", "Add feta", "Dress salad", "Serve"],
    nutrition: {
      calories: 280,
      protein: 9,
      carbohydrates: 12,
      fat: 22,
      fiber: 4,
      sodium: 620,
    },
    chefTips: [
      "Use extra virgin olive oil",
      "Serve chilled",
      "Add fresh herbs for flavor",
      "Use a pizza stone for crispier crust",
    ],
    isExtended: false,
  },
  {
    image: "meal-8.jfif",
    name: "Beef Stroganoff",
    description: "Tender beef in a creamy mushroom sauce",
    difficulty: "Intermediate",
    nationality: "Russian",
    rating: 4.7,
    reviews: 370,
    prepTime: "30 min",
    cookTime: "35 min",
    servings: 4,
    ingredients: ["Beef strips", "Mushrooms", "Sour cream", "Onion"],
    instructions: [
      "Sear beef",
      "Cook vegetables",
      "Make sauce",
      "Combine and serve",
    ],
    nutrition: {
      calories: 640,
      protein: 40,
      carbohydrates: 30,
      fat: 38,
      fiber: 2,
      sodium: 870,
    },
    chefTips: [
      "Don't overcook beef",
      "Add cream at the end",
      "Serve with egg noodles",
      "Sift cocoa powder for smooth batter",
    ],
    isExtended: true,
  },
  {
    image: "meal-9.jfif",
    name: "Sushi Rolls",
    description: "Fresh homemade sushi with salmon and avocado",
    difficulty: "Advanced",
    nationality: "Japanese",
    rating: 4.9,
    reviews: 540,
    prepTime: "45 min",
    cookTime: "30 min",
    servings: 4,
    ingredients: ["Sushi rice", "Salmon", "Avocado", "Nori sheets", "Wasabi"],
    instructions: [
      "Prepare rice",
      "Slice fillings",
      "Roll sushi",
      "Cut and serve",
    ],
    nutrition: {
      calories: 520,
      protein: 26,
      carbohydrates: 60,
      fat: 18,
      fiber: 5,
      sodium: 720,
    },
    chefTips: [
      "Keep hands wet",
      "Use a bamboo mat",
      "Slice with a sharp knife",
    ],
    isExtended: true,
  },
  {
    image: "meal-10.jfif",
    name: "Chocolate Cake",
    description: "Rich and moist chocolate layer cake",
    difficulty: "Intermediate",
    nationality: "French",
    rating: 4.8,
    reviews: 690,
    prepTime: "35 min",
    cookTime: "40 min",
    servings: 8,
    ingredients: [
      "Flour",
      "Cocoa powder",
      "Eggs",
      "Butter",
      "Sugar",
      "Baking powder",
      "Vanilla extract",
      "Chocolate ganache",
    ],
    instructions: [
      "Mix batter",
      "Bake cake",
      "Prepare frosting",
      "Decorate and serve",
    ],
    nutrition: {
      calories: 450,
      protein: 6,
      carbohydrates: 55,
      fat: 22,
      fiber: 3,
      sodium: 340,
    },
    chefTips: [
      "Use room-temperature ingredients",
      "Cool completely before frosting",
      "Sift cocoa powder for smooth batter",
      "Use a pizza stone for crispier crust",
    ],
    isExtended: true,
  },
];
var mealImage = document.getElementById("mealImage");
var mealPrepTime = document.getElementById("mealPrepTime");
var mealCookTime = document.getElementById("mealCookTime");
var mealServings = document.getElementById("mealServings");
var mealRating = document.getElementById("mealRating");
var mealReviews = document.getElementById("mealReviews");
var mealDifficulty = document.getElementById("mealDifficulty");
var mealNationality = document.getElementById("mealNationality");
var mealName = document.getElementById("mealName");
var mealDescription = document.getElementById("mealDescription");
var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var nutritionsList = document.getElementById("nutritionsList");
var tipsList = document.getElementById("tipsList");
var isExtended = document.getElementById("mealIsExtended");

var randomIndex, oldIndex;
function generateRandomIndex() {
  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex == oldIndex);
  oldIndex = randomIndex;
  mealImage.src = `./imgs/${meals[randomIndex].image}`;
  mealPrepTime.innerHTML = meals[randomIndex].prepTime;
  mealCookTime.innerHTML = meals[randomIndex].cookTime;
  mealServings.innerHTML = meals[randomIndex].servings;
  mealRating.innerHTML = meals[randomIndex].rating;
  mealReviews.innerHTML = `(${meals[randomIndex].reviews} reviews)`;
  mealDifficulty.innerHTML = meals[randomIndex].difficulty;
  mealNationality.innerHTML = meals[randomIndex].nationality;
  mealName.innerHTML = meals[randomIndex].name;
  mealDescription.innerHTML = meals[randomIndex].description;
  generateIngredientsList();
  generateInstructionsList();
  generateNutritionsList();
  generateTipsList();
  displayAlert();
}
function generateIngredientsList() {
  var cartona = "";
  for (var i = 0; i < meals[randomIndex].ingredients.length; i++) {
    cartona += `<p class="d-flex gap-2 align-items-center ${i === meals[randomIndex].ingredients.length - 1 ? "mb-0" : ""}">
        <span class="nums-ingredients fw-bold d-flex justify-content-center align-items-center rounded-circle p-2 text-white">
          ${i + 1}
        </span>
        ${meals[randomIndex].ingredients[i]}
      </p>`;
    ingredientsList.innerHTML = cartona;
  }
}
function generateInstructionsList() {
  var cartona = "";
  for (var i = 0; i < meals[randomIndex].instructions.length; i++) {
    cartona += `<p class="d-flex gap-3 align-items-center mb-4">
        <span class="nums-instructions fw-bolder d-flex justify-content-center align-items-center rounded-4 fs-5 px-3 py-2 text-white">
          ${i + 1}
        </span>
        ${meals[randomIndex].instructions[i]}
      </p>`;
    instructionsList.innerHTML = cartona;
  }
}
function generateNutritionsList() {
  var cartona = ` <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-light rounded-3 p-3"
                      >
                        <p
                          class="align-items-center d-flex mb-0 gap-2 fw-semibold"
                        >
                          <i
                            class="fa-solid fa-fire bg-warning-subtle px-3 py-2 rounded-3 d-flex justify-content-center"
                            style="color: rgb(249, 120, 0)"
                          ></i>
                          Calories
                        </p>
                        <span class="fw-bold fs-5">${meals[randomIndex].nutrition.calories} kcal </span>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-light rounded-3 p-3"
                      >
                        <p
                          class="align-items-center d-flex mb-0 gap-2 fw-semibold"
                        >
                          <i
                            class="fa-solid fa-dumbbell bg-primary-subtle px-3 py-2 rounded-3 d-flex justify-content-center"
                            style="color: rgb(0, 142, 255)"
                          ></i>
                          Protein
                        </p>
                        <span class="fw-bold fs-5">${meals[randomIndex].nutrition.protein}g</span>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-light rounded-3 p-3"
                      >
                        <p
                          class="align-items-center d-flex mb-0 gap-2 fw-semibold"
                        >
                          <i
                            class="fa-solid fa-wheat-awn bg-warning-subtle px-3 py-2 rounded-3 d-flex justify-content-center"
                            style="color: rgb(207, 135, 48)"
                          ></i>
                          Carbohydrates
                        </p>
                        <span class="fw-bold fs-5">${meals[randomIndex].nutrition.carbohydrates}g</span>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-light rounded-3 p-3"
                      >
                        <p
                          class="align-items-center d-flex mb-0 gap-2 fw-semibold"
                        >
                          <i
                            class="fa-solid fa-droplet bg-danger-subtle px-3 py-2 rounded-3 d-flex justify-content-center"
                            style="color: rgb(255, 0, 0)"
                          ></i>
                          Fat
                        </p>
                        <span class="fw-bold fs-5">${meals[randomIndex].nutrition.fat}g</span>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-light rounded-3 p-3"
                      >
                        <p
                          class="align-items-center d-flex mb-0 gap-2 fw-semibold"
                        >
                          <i
                            class="fa-solid fa-seedling bg-success-subtle px-3 py-2 rounded-3 d-flex justify-content-center"
                            style="color: rgb(22, 189, 3)"
                          ></i>
                          Fiber
                        </p>
                        <span class="fw-bold fs-5">${meals[randomIndex].nutrition.fiber}g</span>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-light rounded-3 p-3"
                      >
                        <p
                          class="align-items-center d-flex mb-0 gap-2 fw-semibold"
                        >
                          <i
                            class="fa-solid fa-cube bg-danger bg-opacity-10 px-3 py-2 rounded-3 d-flex justify-content-center"
                            style="color: rgb(247, 98, 225)"
                          ></i>
                          Sodium
                        </p>
                        <span class="fw-bold fs-5">${meals[randomIndex].nutrition.sodium}mg</span>
                      </div>
                    </div>`;

  nutritionsList.innerHTML = cartona;
}
function generateTipsList() {
  var cartona = "";
  for (var i = 0; i < meals[randomIndex].chefTips.length; i++) {
    cartona += `<div
                      class="alert w-100 d-flex gap-3 align-items-center bg-warning bg-opacity-10 border-0 border-start border-4 border-warning"
                    >
                      <i
                        class="fa-solid fa-circle-check"
                        style="color: rgb(255, 144, 52)"
                      ></i>
                      <p class="mb-0">${meals[randomIndex].chefTips[i]}</p>
                    </div>`;
    tipsList.innerHTML = cartona;
  }
}
function displayAlert() {
  var cartona = `<div
                class="alert w-100 d-flex gap-3 align-items-center bg-danger bg-opacity-10 border-0 border-start border-4 border-danger"
              >
                <i
                  class="fa-solid fa-triangle-exclamation fa-lg"
                  style="color: rgb(255, 59, 59)"
                ></i>
                <div>
                  <h4 class="fs-6 text-danger mb-0">
                    Extended Preparation Time
                  </h4>
                  <p class="text-danger mb-0">
                    This recipe requires more than 45 minutes to prepare. Plan
                    accordingly!
                  </p>
                </div>
              </div>`;
  if (meals[randomIndex].isExtended) {
    isExtended.innerHTML = cartona;
  } else {
    isExtended.innerHTML = "";
  }
}
