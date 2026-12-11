// 1) Get Elements
    // ==== Values ====
    const productName = document.getElementById("productName");
    const productCategory = document.getElementById("productCategory");
    const productPrice = document.getElementById("productPrice");
    const productQuantity = document.getElementById("productQuantity");
    const productDescription = document.getElementById("productDescription");
    // ==== Buttons ====
    const submitBtn = document.getElementById("submitBtn");
    const cancelBtn = document.getElementById("cancelBtn");
    // === Form and Table ===
    const productForm = document.getElementById("productForm");
    const productsTable = document.getElementById("productsTable");
    // === addons ===
    const deleteAllBtn = document.getElementById("deleteAllBtn");
    const formTitle = document.getElementById("formTitle");
    const message = document.getElementById("message");

// 2) Initialize Variables (Look a like DB)
    // CRUD => Create - Read - Update - Delete
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let updateIndex = null;

// 3) Save Products to LocalStorage
    function saveProducts(){
        localStorage.setItem("products" , JSON.stringify(products));
    }

// 4) Prevent HTML Injection
    function escapeHTML(value){
        const element = document.createElement("div");
        element.textContent = value;
        return element.innerHTML;
    }

// 5) [C]RUD Form Submit
productForm.addEventListener("submit" , function(event){
    event.preventDefault();
    // Create Product Object
    const product = {
        name:productName.value.trim(),
        category:productCategory.value,
        price:Number(productPrice.value),
        quantity:Number(productQuantity.value),
        description:productDescription.value.trim(),
    }
    if(product.name === "" || product.category === "" || !Number(product.price)){
        showMessage("Please enter valid data", "danger");
        return;
    }
    
if(updateIndex === null){
        createProduct(product);
    }else{
        updateProduct(product);
    }
    saveProducts();
    clearForm();
    displayProducts();
}
)

// 6) Create Product
function createProduct(product){
    products.push(product);
    showMessage(
        "Product Added Successfully","success"
    )
}



    
// 7) C[R]UD Read - Display Products 
function displayProducts(){
    let rows = ""; //declare
    products.map(function(product , index){
        // حساب الاجمالي بشكل تلقائي
        const total = product.price * product.quantity;
        rows += `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(product.name)}</td>
                <td><span class="badge bg-primary">${escapeHTML(product.category)}</span></td>
                <td>${product.price.toFixed(2)} EG</td>
                <td>${product.quantity}</td>
                <td>${total.toFixed(2)} EGP</td>
                <td>${escapeHTML(product.description)}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editProduct(${index})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteProduct(${index})">Delete</button>
                </td>
            </tr>
        `;
        
    })
    if(products.length === 0){
            rows = `<tr>
                <td colspan="8" class="text-center py-4">No products available</td>
            </tr>`
        }
    // Display Products
    productsTable.innerHTML = rows;
    deleteAllBtn.disabled = products.length === 0;

    // Update Dashboard
    updateStatistics();
}



// 8. Edit Product
function editProduct(index){
    const prouduct = products[index];
    productName.value = prouduct.name;
    productCategory.value = prouduct.category;
    productPrice.value = prouduct.price;
    productQuantity.value = prouduct.quantity;
    productDescription.value = prouduct.description;

    updateIndex = index;
    submitBtn.textContent = "Update Product";
    formTitle.textContent = "Update Product";
    cancelBtn.classList.remove("d-none"); // note

    productForm.scrollIntoView({
        behavior:"smooth",
    })

}


// 9. Update Product
function updateProduct(product){
    products[updateIndex] = product;
    showMessage(
        "Product Updated Successfully","success"
    )

}




// 10. Delete Product
function deleteProduct(index){
    const confirmed = confirm("Are you sure you want to delete this product?");
    if(!confirmed){
        return;
    }
    products.splice(index , 1);
    saveProducts();
    clearForm();
    displayProducts();
    showMessage("Product Deleted successfully" , "success");
}



// 11. Delete All Products
deleteAllBtn.addEventListener("click" , function(){
    const confirmed = confirm("Are you sure you want to delete all products?");
    if(!confirmed){
        return;
    }
    products = [];
    saveProducts();
    clearForm();
    displayProducts();
    showMessage("All products deleted successfully", "success");
})




// =====================================
// 12. Clear Form
// =====================================
function clearForm(){
    productForm.reset();
    updateIndex = null;
    submitBtn.textContent = "Add Product";
    formTitle.textContent = "Add New Product";
    cancelBtn.classList.add("d-none");
}

// 13. Cancel Update
cancelBtn.addEventListener("click" , function(){
    clearForm();
})



// 14. Update Statistics

function updateStatistics(){
    const totalProducts =  products.length;
    const totalQuantity = products.reduce(function(total , product){
        return total + product.quantity;
    },0);

    const totalValue = products.reduce(function(total , product){
        return total + (product.quantity * product.price)
    },0);

    document.getElementById("totalProducts").textContent = totalProducts;
    document.getElementById("totalQuantity").textContent = totalQuantity;
    document.getElementById("totalValue").textContent = totalValue.toFixed(2) + " EG"; 

}



// 15) Show Alert Messages
let messageTimeout;
function showMessage(text,type){
    clearTimeout(messageTimeout);
    message.innerHTML = `
        <div class="alert alert-${type}">${escapeHTML(text)}</div>
    `
}

messageTimeout = setTimeout(function(){
    message.innerHTML = "";
},3000)





// =====================================
// 16. Start Application
// =====================================

displayProducts();
