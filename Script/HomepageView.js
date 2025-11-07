//allBikesPage
updateView()
function updateView(){
    if(model.app.currentPage== "allBikesPage"){
        model.app.main.innerHTML = HomePage();
    } else if (model.app.currentPage== "BikesInputPage"){
        model.app.main.innerHTML = BikeInput();
    }
}

function HomePage(){
    return /*HTML*/`
    <div>Our Lovely Bicycles!</div>
    ${GetBikes()}
    <button onclick="SetPageToInput()">ADD NEW BICYCLE</button>
    `
};

function GetBikes(){
    let html= '';

    for(let i=0; i < model.bicycles.length; i++){
    console.log(model.bicycles[i]);
     html += /*HTML*/`
    <div class="wrap">
        <div>Brand: ${model.bicycles[i].brand}</div>
        <div>Type: ${model.bicycles[i].type}</div>
        <div>Color: ${model.bicycles[i].color}</div>
        <div>Available: ${model.bicycles[i].isAvailable}</div>
    </div>
    `}
    return html;
}