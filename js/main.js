var foods = document.getElementById("foods");
const recipes =[
    {
        title:"Caesar Salad",
        description:"Classic salad with crispy romaine and creamy dressing",
        img:"../images/salad9c1.jpeg",
        review:"4.4",
        prep:"15 min",
        cook:"0 min",
        people:"2 people",
        numberreview:"(198 reviews)",
        bluecard:"Mediterranean",
        greencard:"Easy",
        warnning:true,
        Ingredients:[
            "1 large romaine lettuce",
            "1/2 cup Caesar dressing",
            "1/2 cup parmesan cheese, shaved",
            "2 anchovy fillets (optional)",
            "Lemon wedges",
            "Black pepper" 
        ]
    },
    {
        title:"Classic Beef Burger",
        description:"Juicy homemade burger with all the fixings",
        img:"../images/burger.jpeg",
        review:"4.6",
        prep:"15 min",
        cook:"20 min",
        people:"4 people",
        numberreview:"(421 reviews)",
        bluecard:"American",
        greencard:"Easy",
            warnning:false,
        Ingredients:[
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ]
    },
    {
        title:"Chicken Stir-Fry",
        description:"Quick and healthy stir-fry with colorful vegetables",
        img:"../images/rice.jpeg",
        review:"4.5",
        prep:"15 min",
        cook:"15 min",
        people:"4 people",
        numberreview:"(324 reviews)",
        bluecard:"Asian",
        greencard:"Easy",
        warnning:true,
        Ingredients:[
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced"
        ]
    },
    {
        title:"Honey Garlic Salmon",
        description:"Pan-seared salmon with a sweet and savory glaze",
        img:"../images/photo-1467003909585-2f8a72700288.jpeg",
        review:"4.5",
        prep:"10 min",
        cook:"5 min",
        people:"2 people",
        numberreview:"(189 reviews)",
        bluecard:"Seafood",
        greencard:"Easy",
        warnning:true,
        Ingredients:[
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "Sesame seeds for garnish",
            "1 teaspoon fresh ginger, grated",
            "Green onions, sliced"
        ]
    },
    {
        title:"Shrimp Scampi",
        description:"Garlicky shrimp in white wine butter sauce",
        img:"../images/scampi.jpeg",
        review:"4.8",
        prep:"10 min",
        cook:"15 min",
        people:"2 people",
        numberreview:"(356 reviews)",
        bluecard:"Seafood",
        greencard:"Easy",
        warnning:false,
        Ingredients:[
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest"
        ]
    },
    {
        title:"Teriyaki Chicken Bowl",
        description:"Sweet and savory chicken over rice with vegetables",
        img:"../images/bowl.jpeg",
        review:"4.7",
        prep:"15 min",
        cook:"20 min",
        people:"2 people",
        numberreview:"(367 reviews)",
        bluecard:"Asian",
        greencard:"Easy",
        warnning:false,
        Ingredients:[
            "400g chicken thighs, sliced",
            "1/2 cup teriyaki sauce",
            "2 cups cooked rice",
            "1 broccoli head, florets",
            "1 carrot, julienned",
            "Green onions, sliced",
            "Sesame seeds",
            "1 tablespoon sesame oil"
        ]
    },
    {
        title:"Beef Tacos",
        description:"Flavorful Mexican tacos with seasoned ground beef",
        img:"../images/taco.jpeg",
        review:"4.6",
        prep:"15 min",
        cook:"20 min",
        people:"4 people",
        numberreview:"(278 reviews)",
        bluecard:"American",
        greencard:"Easy",
        warnning:true,
        Ingredients:[
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream"
        ]
    },
    {
        title:"Chicken Tikka Masala",
        description:"Rich and creamy Indian curry with tender chicken pieces",
        img:"../images/masalla.jpeg",
        review:"4.7",
        prep:"20 min",
        cook:"30 min",
        people:"4 people",
        numberreview:"(389 reviews)",
        bluecard:"Asian",
        greencard:"Intermediate",
        warnning:true,
        Ingredients:[
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes"
        ]
    }
]

function change() {
    const randomIndex = Math.floor(Math.random() * recipes.length);
    foods.innerHTML =`
    <div class="container">
            <div class="card d-flex flex-row rounded-4 w-100">
                <div class="left">
                    <img src="${recipes[randomIndex].img}" alt="food1"
                        class="w-100 position-relative ">
                    <div
                        class="review d-flex align-items-center justify-content-center position-absolute bg-white z-1 px-3 py-2 gap-2 rounded-5">
                        <i class="fa-solid fa-star star"></i>
                        <p class="m-0 fw-bold">${recipes[randomIndex].review}</p>
                        <span class="light">${recipes[randomIndex].numberreview}</span>
                    </div>
                    <div
                        class="d-flex align-items-center justify-content-evenly position-absolute z-2 rounded-4 bg-white py-4 review2">
                        <div class="d-flex align-items-center flex-column">
                            <i class="fa-solid fa-clock fs-4 mb-1 clock"></i>
                            <span class="light">Prep Time</span>
                            <p class="m-0 fw-bold">${recipes[randomIndex].prep}</p>
                        </div>
                        <div class="d-flex align-items-center flex-column">
                            <i class="fa-solid fa-fire-burner fs-4 mb-1 burner"></i>
                            <span class="light">Cook Time</span>
                            <p class="m-0 fw-bold">${recipes[randomIndex].cook}</p>
                        </div>
                        <div class="d-flex align-items-center flex-column">
                            <i class="fa-solid fa-users fs-4 mb-1 user"></i>
                            <span class="light">Servings</span>
                            <p class="m-0 fw-bold">${recipes[randomIndex].people}</p>
                        </div>
                    </div>
                </div>
                <div class="right pt-4 px-5">
                    <div class="d-flex align-items-center justify-content-between">
                        <div class="d-flex flex-column justify-content-center gap-2">
                            <div class="d-flex align-items-center gap-2">
                                <div class="item1 px-2 rounded-5 d-flex align-items-center justify-content-center"><span
                                        class="green">${recipes[randomIndex].greencard}</span></div>
                                <div class="item2 px-2 rounded-5 d-flex align-items-center justify-content-center"><span
                                        class="blue">${recipes[randomIndex].bluecard}</span></div>
                            </div>
                            <div class="title m-0">
                                <h3 class="fw-bold m-0 fs-1">${recipes[randomIndex].title}</h3>
                            </div>
                            <div class="description">
                                <span>${recipes[randomIndex].description}
                                </span>
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <div class="d-flex align-items-center justify-content-center icon1">
                                <i class="fa-solid fa-bookmark"></i>
                            </div>
                            <div class="d-flex align-items-center justify-content-center icon1">
                                <i class="fa-solid fa-share-nodes"></i>
                            </div>
                        </div>
                    </div>
                   ${recipes[randomIndex].warnning?
                    `
                    <div class="d-flex align-items-center gap-2 warnning">
                    <i class="fa-solid fa-triangle-exclamation warn"></i>
                    <div class="d-flex justify-content-center flex-column">
                    <h6 class="m-0 text-danger">Extended Preparation Time</h6>
                    <span class="warn small-font">This recipe requires more than 45 minutes to prepare.</span>
                    </div>
                    </div>
                    `
                    :
                    ""
                    }
                    <ul class="nav nav-pills mb-3 mt-3 align-items-center justify-content-between" id="pills-tab"
                        role="tablist">
                        <li class="nav-item" role="presentation">
                            <button class="nav-link active" id="ingredients-tab" data-bs-toggle="pill"
                                data-bs-target="#ingredients" type="button" role="tab" aria-controls="ingredients"
                                aria-selected="true">
                                <div class="d-flex align-items-center justify-content-center gap-2 fs-6 fw-semibold ">
                                    <i class="fa-solid fa-list-check"></i>
                                    <span>Ingredients</span>
                                </div>
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="instructions-tab" data-bs-toggle="pill"
                                data-bs-target="#instructions" type="button" role="tab" aria-controls="instructions"
                                aria-selected="false">
                                <div class="d-flex align-items-center justify-content-center gap-2 fs-6 fw-semibold ">
                                    <i class="fa-solid fa-book-open"></i>
                                    <span>Instructions</span>
                                </div>
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="Nutrition-tab" data-bs-toggle="pill"
                                data-bs-target="#Nutrition" type="button" role="tab" aria-controls="Nutrition"
                                aria-selected="false">
                                <div class="d-flex align-items-center justify-content-center gap-2 fs-6 fw-semibold ">
                                    <i class="fa-solid fa-chart-pie"></i>
                                    <span>Nutrition</span>
                                </div>
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="Chef-tab" data-bs-toggle="pill" data-bs-target="#Chef"
                                type="button" role="tab" aria-controls="Chef" aria-selected="false">
                                <div class="d-flex align-items-center justify-content-center gap-2 fs-6 fw-semibold ">
                                    <i class="fa-solid fa-lightbulb"></i>
                                    <span>Chef's Tips</span>
                                </div>
                            </button>
                        </li>
                    </ul>
                    <div class="tab-content" id="pills-tabContent">
                        <div class="tab-pane fade show active" id="ingredients" role="tabpanel"
                            aria-labelledby="ingredients-tab" tabindex="0">
                            <div class="d-flex w-100 flex-column justify-content-center gap-3 light-orange">
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>1</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">${recipes[randomIndex].Ingredients[0]}</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>2</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">${recipes[randomIndex].Ingredients[1]}</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>3</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">${recipes[randomIndex].Ingredients[2]}</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>4</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">${recipes[randomIndex].Ingredients[3]}</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>5</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">${recipes[randomIndex].Ingredients[4]}</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>6</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">${recipes[randomIndex].Ingredients[5]}</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>7</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">Sesame seeds for garnish</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number">
                                        <span>8</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">Green onions, sliced</span></div>
                                </div>
                            </div>
                        </div>

                        <div class="tab-pane fade" id="instructions" role="tabpanel" aria-labelledby="instructions-tab"
                            tabindex="0">
                            <div class="d-flex w-100 flex-column justify-content-center gap-3 over ">
                                <div class="d-flex align-items-center gap-2 ">
                                    <div class="d-flex align-items-center justify-content-center number number2">
                                        <span>1</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">Pat salmon fillets dry with paper towels.
                                            Season with salt and pepper.</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number number2">
                                        <span>2</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">In a small bowl, whisk together honey, soy
                                            sauce, minced garlic, and grated ginger.</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number number2">
                                        <span>3</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">Heat olive oil in a large skillet over
                                            medium-high heat.</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number number2">
                                        <span>4</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">Place salmon fillets skin-side up in the pan.
                                            Cook for 4-5 minutes until golden.</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number number2">
                                        <span>5</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">Flip salmon and pour honey garlic sauce over
                                            the top. Cook for another 4-5 minutes.</span></div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center justify-content-center number number2">
                                        <span>6</span>
                                    </div>
                                    <div class="grey"><span class="fs-6">Garnish with sesame seeds and sliced green
                                            onions. Serve with steamed vegetables or rice.</span></div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="Nutrition" role="tabpanel" aria-labelledby="Nutrition-tab"
                            tabindex="0">
                            <div class="row gy-4 mb-5 pb-4">
                                <div class="col-6">
                                    <div class="d-flex align-items-center justify-content-between grey-card">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="d-flex align-items-center justify-content-center fire">
                                                <i class="fa-solid fa-fire"></i>
                                            </div>
                                            <div>
                                                <span class="fw-semibold">Calories</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">380 kcal</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="d-flex align-items-center justify-content-between grey-card">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="d-flex align-items-center justify-content-center fire dumbbell">
                                                <i class="fa-solid fa-dumbbell"></i>
                                            </div>
                                            <div>
                                                <span class="fw-semibold">Protein</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">35g</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="d-flex align-items-center justify-content-between grey-card">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="d-flex align-items-center justify-content-center fire wheat">
                                                <i class="fa-solid fa-wheat-awn"></i>
                                            </div>
                                            <div>
                                                <span class="fw-semibold">Carbohydrates</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">28g</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="d-flex align-items-center justify-content-between grey-card">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="d-flex align-items-center justify-content-center fire droplet">
                                                <i class="fa-solid fa-droplet"></i>
                                            </div>
                                            <div>
                                                <span class="fw-semibold">Fat</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold"> 14g</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="d-flex align-items-center justify-content-between grey-card">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="d-flex align-items-center justify-content-center fire seedling">
                                                <i class="fa-solid fa-seedling"></i>
                                            </div>
                                            <div>
                                                <span class="fw-semibold">Fiber</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">0g</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="d-flex align-items-center justify-content-between grey-card">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="d-flex align-items-center justify-content-center fire cube">
                                                <i class="fa-solid fa-cube"></i>
                                            </div>
                                            <div>
                                                <span class="fw-semibold">Sodium</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">720mg</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="Chef" role="tabpanel" aria-labelledby="Chef-tab" tabindex="0">
                            <div class="d-flex  flex-column gap-3">
                                <div class="d-fex align-items-center light-chef">
                                    <i class="fa-solid fa-circle-check check"></i>
                                    <span>Don't overcook salmon - it should be slightly pink in the center
                                    </span>
                                </div>
                                <div class="d-fex align-items-center light-chef">
                                    <i class="fa-solid fa-circle-check check"></i>
                                    <span> Use wild-caught salmon for best flavor and nutrition
                                    </span>
                                </div>
                                <div class="d-fex align-items-center light-chef">
                                    <i class="fa-solid fa-circle-check check"></i>
                                    <span>Let the sauce caramelize slightly for deeper flavor
                                    </span>
                                </div>
                                <div class="d-fex align-items-center light-chef">
                                    <i class="fa-solid fa-circle-check check"></i>
                                    <span>Pair with steamed broccoli or asparagus for a complete meal
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="line"></div>
                        <button onclick="change()" class="d-flex align-items-center justify-content-center gap-2 mix">
                            <i class=" fa-solid fa-rotate"></i>
                            <span>Try Another Recipe</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `
    
}