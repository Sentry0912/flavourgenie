// ===================== MEAL FUNCTIONS =====================

// ADD MEAL
window.addMeal = function () {

    let food = document.getElementById("food").value;
    let calories = document.getElementById("calories").value;
    let time = document.getElementById("time").value;

    if(food === "" || time === "") {
        alert("Please enter food name and time");
        return;
    }

    let meal = {
        food: food,
        calories: calories,
        time: time,
        date: new Date().toLocaleDateString()
    };

    let meals = JSON.parse(localStorage.getItem("meals")) || [];
    meals.push(meal);

    localStorage.setItem("meals", JSON.stringify(meals));

    displayMeals();

    document.getElementById("food").value = "";
    document.getElementById("calories").value = "";
    document.getElementById("time").value = "";
};


// DISPLAY MEALS + CALORIES + CHART
window.displayMeals = function () {

    let list = document.getElementById("mealList");
    if(!list) return;

    list.innerHTML = "";

    let meals = JSON.parse(localStorage.getItem("meals")) || [];

    let total = 0;
    let today = new Date().toLocaleDateString();

    meals.forEach((meal, index) => {

        if(meal.calories) total += parseInt(meal.calories);

        let displayDate = (meal.date === today) ? "Today" : meal.date;

        let item = document.createElement("li");

        item.innerHTML =
            `${meal.food} | ${meal.calories || "No calories"} cal 
            | ${meal.time} | 📅 ${displayDate}
            <button onclick="deleteMeal(${index})">❌</button>`;

        list.appendChild(item);
    });

    let totalBox = document.getElementById("totalCalories");
    if(totalBox) {
        totalBox.innerText = "Total Calories Today: " + total + " kcal";
    }

    loadChart(meals);
};


// DELETE MEAL
window.deleteMeal = function(index) {
    let meals = JSON.parse(localStorage.getItem("meals")) || [];
    meals.splice(index, 1);
    localStorage.setItem("meals", JSON.stringify(meals));
    displayMeals();
};


// CLEAR ALL
window.clearMeals = function() {
    localStorage.removeItem("meals");
    displayMeals();
};


// ===================== CHART =====================

window.loadChart = function(meals) {

    let ctx = document.getElementById("calorieChart");
    if(!ctx) return;

    let labels = [];
    let data = [];

    meals.forEach(meal => {
        labels.push(meal.food);
        data.push(meal.calories ? parseInt(meal.calories) : 0);
    });

    if(window.chart) window.chart.destroy();

    window.chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Calories",
                data: data
            }]
        }
    });
};


// ===================== RECIPE FUNCTIONS =====================

// CREATE CARD
function createRecipeCard(recipe, container) {

    let card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
        <img src="${recipe.img}">
        <h3>${recipe.name}</h3>
        <p>${recipe.calories}</p>
    `;

    // CLICK → OPEN MODAL
    card.onclick = function() {

        document.getElementById("recipeModal").style.display = "block";

        document.getElementById("modalImg").src = recipe.img;
        document.getElementById("modalTitle").innerText = recipe.name;
        document.getElementById("modalCalories").innerText = "Calories: " + recipe.calories;
        document.getElementById("modalType").innerText = "Type: " + recipe.type;
        document.getElementById("modalIngredients").innerText = "Ingredients: " + recipe.ingredients;
        document.getElementById("modalSteps").innerText = "Steps: " + recipe.steps;
    };

    container.appendChild(card);
}


// CLOSE MODAL
window.closeModal = function() {
    document.getElementById("recipeModal").style.display = "none";
};


// LOAD ALL RECIPES
window.loadRecommendations = function () {

    let container = document.getElementById("recipes");
    if(!container) return;

    container.innerHTML = "";

    offlineRecipes.forEach(recipe => {
        createRecipeCard(recipe, container);
    });
};


// SEARCH
window.searchRecipe = function() {

    let input = document.getElementById("search").value.toLowerCase();
    let container = document.getElementById("recipes");

    if(!container) return;

    container.innerHTML = "";

    let filtered = offlineRecipes.filter(recipe =>
        recipe.name.toLowerCase().includes(input)
    );

    let msg = document.getElementById("noResults");

    if(filtered.length === 0) {
        if(msg) msg.style.display = "block";
    } else {
        if(msg) msg.style.display = "none";

        filtered.forEach(recipe => {
            createRecipeCard(recipe, container);
        });
    }
};


// CATEGORY FILTER
window.filterCategory = function(type) {

    let container = document.getElementById("recipes");
    if(!container) return;

    container.innerHTML = "";

    let filtered;

    if(type === "all") {
        filtered = offlineRecipes;
    } else {
        filtered = offlineRecipes.filter(r => r.type === type);
    }

    filtered.forEach(recipe => {
        createRecipeCard(recipe, container);
    });
};


// ===================== UI =====================

// DARK MODE
window.toggleDarkMode = function() {
    document.body.classList.toggle("dark");
};


// ===================== LOAD =====================

window.onload = function () {
    displayMeals();
    loadRecommendations();
};