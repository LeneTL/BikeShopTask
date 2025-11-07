function BikeInput(){
return /*HTML*/`
Register New Bike!
${makeInputs()}
<label>Available:</label><input type="checkbox" oninput="saveAvailable(this.checked)">
<button onclick="saveBikeInput()">SAVE</button>
<button onclick="SetPageToHomepage()">CANCEL</button>
`
}

function makeInputs(){
    let html = '';
    let registerContitionArray = ['brand', 'type', 'color']
    for(let i=0; i < registerContitionArray.length; i++){
        const id = registerContitionArray[i];

        html += /*HTML*/ `
        <div>
            <label for="${id}">${id} :</label><input id="${id}" oninput="saveValue('${id}',this.value)">
        </div>
            `
        console.log('ID',id);
    }
    return html;
}

