function SetPageToInput(){
    model.app.currentPage = "BikesInputPage"
    updateView()
}
function SetPageToHomepage(){
    model.app.currentPage = "allBikesPage"
    updateView()
}

//---------BikeInputController

// function saveBrand(value){
// model.viewState.registerBikePage.brand = value;
// console.log(value)
// }

// function saveType(value){
// model.viewState.registerBikePage.type = value;
// }

// function saveColor(value){
// model.viewState.registerBikePage.color = value;
// }

function saveValue(id, value){
    const bikepage = model.viewState.registerBikePage
    switch(id){
        case 'brand':
            bikepage.brand = value;
            break;
        case 'type':
            bikepage.type = value;
            break;
        case 'color':
            bikepage.color = value;
            break;
    }console.log(model.viewState.registerBikePage.brand)
}

function saveAvailable(checked){
    if(checked){
        model.viewState.registerBikePage.available = true;
        } else {
        model.viewState.registerBikePage.available = false;
    }
    console.log(checked); // >:[ it's always 'on' 
    console.log(model.viewState.registerBikePage.available); 
    //If you don't touch it, it will be blank instead of false, If you check and uncheck it will be false- this is issue, it needs to be false if we dont touch it too
    // Radiobuttons yes/no? forced to click on something therefore oninput will run
}

function saveBikeInput(){
    model.bicycles.push(
        {   
            id: generateID(),
            brand: model.viewState.registerBikePage.brand,
            type: model.viewState.registerBikePage.type,
            color: model.viewState.registerBikePage.color,
            isAvailable: model.viewState.registerBikePage.available,
        
        }
    )
    emptyInputs()
    model.app.currentPage = "allBikesPage"
    updateView()
}

function generateID(){
    let id = model.bicycles.at(-1).id + 1;
    return id;
}

function emptyInputs(){

    model.viewState.registerBikePage.id = "";
    model.viewState.registerBikePage.brand = "";
    model.viewState.registerBikePage.type = "";
    model.viewState.registerBikePage.color = "";
    model.viewState.registerBikePage.available = false;

}