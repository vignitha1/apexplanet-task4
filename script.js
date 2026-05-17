// ============================
// TO-DO APP WITH LOCAL STORAGE
// ============================

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");


// Load Tasks
window.onload = function() {

    const savedTasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => createTask(task));
};


// Add Task
function addTask() {

    const taskText = taskInput.value.trim();

    if(taskText === "") {
        alert("Please enter a task.");
        return;
    }

    createTask(taskText);

    saveTask(taskText);

    taskInput.value = "";
}


// Create Task Element
function createTask(taskText) {

    const li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button onclick="deleteTask(this, '${taskText}')">
            Delete
        </button>
    `;

    taskList.appendChild(li);
}


// Save Task
function saveTask(task) {

    const tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// Delete Task
function deleteTask(button, taskText) {

    button.parentElement.remove();

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(task => task !== taskText);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}



// ============================
// PRODUCT LISTING
// ============================

const products = [

    {
        name: "Laptop",
        category: "electronics",
        price: 50000
    },

    {
        name: "Mobile",
        category: "electronics",
        price: 25000
    },

    {
        name: "T-Shirt",
        category: "fashion",
        price: 1000
    },

    {
        name: "Shoes",
        category: "fashion",
        price: 3000
    }
];

const productContainer =
    document.getElementById("productContainer");

const filterCategory =
    document.getElementById("filterCategory");

const sortPrice =
    document.getElementById("sortPrice");


// Display Products
function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p>Price: ₹${product.price}</p>
        `;

        productContainer.appendChild(card);
    });
}


// Filter & Sort
function updateProducts() {

    let filteredProducts = [...products];

    // Filter
    const category = filterCategory.value;

    if(category !== "all") {

        filteredProducts =
            filteredProducts.filter(
                product => product.category === category
            );
    }

    // Sort
    const sort = sortPrice.value;

    if(sort === "low") {

        filteredProducts.sort(
            (a, b) => a.price - b.price
        );
    }

    else if(sort === "high") {

        filteredProducts.sort(
            (a, b) => b.price - a.price
        );
    }

    displayProducts(filteredProducts);
}


// Event Listeners
filterCategory.addEventListener(
    "change",
    updateProducts
);

sortPrice.addEventListener(
    "change",
    updateProducts
);


// Initial Display
displayProducts(products);