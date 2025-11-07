//En dummy modell for sykkelutleie:

const model = {
    app: {
        main: document.getElementById("main"),
        currentPage: "allBikesPage" // registerBikePage
    },
    viewState: {
        allBikesPage: {
            selectedBike: "" // id til sykkel?
        },
        registerBikePage: {
            brand: "",
            type: "",
            color: "",
            available: false, //Jeg la til - Lene
        }
    },
    bicycles: [
        {
            id: 1,
            brand: "DBS",
            type: "jumbo",
            color: "red",
            isAvailable: true
        },
        {
            id: 2,
            brand: "Yosemite",
            type: "mtb",
            color: "gray",
            isAvailable: true
        },
        {
            id: 3,
            brand: "Yosemite",
            type: "speed",
            color: "black",
            isAvailable: false
        },
        {
            id: 4,
            brand: "ORBEA",
            type: "speed",
            color: "white",
            isAvailable: true
        }
    ]
}