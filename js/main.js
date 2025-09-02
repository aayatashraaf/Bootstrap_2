function getApi() {
var xhttp = new XMLHttpRequest();
xhttp.open("GET", "https://fakestoreapi.com/products?limit=6", true);

xhttp.onload = function () {
    if (this.status === 200) {
var products = JSON.parse(this.responseText);

var myTxt = products.map(function (p) {
        return `
        <div class="col-md-4 mb-3">
            <div class="card text-bg-dark h-100 p-3">
            <img src="${p.image}"class="card-img-top m-auto"style="height:200px; object-fit:contain;" 
                loading="lazy">
                <div class="card-body">
                <h5 class="card-title">${p.title.slice(0, 25)}...</h5>
                <p class="card-text">${p.description.slice(0, 100)}...</p>
                <p class="fw-bold mb-3">$${p.price}</p>
                <div class="d-flex gap-2">
                <button class="btn btn-outline-light" type="button">Add to cart</button>
                <button class="btn btn-outline-light" type="button">Details</button>
                </div>
            </div>
            </div>
            </div>
        `;
}).join("");

document.querySelector("#Cardgroup").innerHTML = myTxt;
    }
};

xhttp.send();
}

getApi();
