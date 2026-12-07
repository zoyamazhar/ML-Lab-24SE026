
const API = "https://olx-general-car-estimate.vercel.app";

let options = {};


// Car image collection

const carImages = {

    "Toyota": {
        "Corolla GLI": "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=1000",
        "Corolla XLI": "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=1000",
        "Corolla Altis": "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=1000",
        "Fortuner": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000",
        "Vitz": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000",
        "Prius": "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1000"
    },

    "Suzuki": {
        "Alto": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000",
        "Cultus VXR": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000",
        "Swift": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000",
        "Wagon R": "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1000",
        "Mehran VX": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
    },

    "Honda": {
        "Civic VTi": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000",
        "Civic EXi": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000",
        "City Aspire": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000",
        "City IVTEC": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000",
        "BR-V": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000"
    },

    "BMW": {
        "3 Series": "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000",
        "5 Series": "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000",
        "X5 Series": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000"
    },

    "Audi": {
        "A4": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000",
        "A6": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000",
        "Q7": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000"
    },

    "KIA": {
        "Sportage": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000",
        "Pride": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
    },

    "Hyundai": {
        "Elantra": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000",
        "Santro": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
    }

};


// Update selected car image

function updateCarImage() {

    const brand = document.getElementById("brand").value.trim();

    const model = document.getElementById("model").value.trim();

    const image = document.getElementById("carImage");

    const imageMessage = document.getElementById("imageMessage");

    const carPhoto = carImages[brand]?.[model];

    if (carPhoto) {

        image.src = carPhoto;

        image.alt = brand + " " + model;

        image.style.display = "block";

        imageMessage.style.display = "none";

    } else {

        image.removeAttribute("src");

        image.style.display = "none";

        imageMessage.textContent =
            "Picture for " + brand + " " + model + " is not available yet.";

        imageMessage.style.display = "block";

    }

}


// Fill dropdown menus

function fillSelect(id, values) {

    const select = document.getElementById(id);

    select.innerHTML = "";

    values.forEach(value => {

        const option = document.createElement("option");

        option.value = value;

        option.textContent = value;

        select.appendChild(option);

    });

}


// Load options from backend

async function loadOptions() {

    const message = document.getElementById("message");

    try {

        const response = await fetch(`${API}/options`);

        if (!response.ok) {

            throw new Error("Could not load car choices.");

        }

        options = await response.json();

        fillSelect("brand", options.brands);

        updateModels();

        fillSelect("condition", options.conditions);

        fillSelect("fuel", options.fuels);

        fillSelect("city", options.cities);

        fillSelect("transaction", options.transaction_types);

        const year = document.getElementById("year");

        year.min = options.year_min;

        year.max = options.year_max;

        year.value = Math.min(options.year_max, 2018);

        document.getElementById("km").max = options.km_max;

    }

    catch (error) {

        message.textContent =
            "Cannot connect to the prediction API. Please refresh the page.";

    }

}


// Update models

function updateModels() {

    const brand = document.getElementById("brand").value;

    fillSelect(
        "model",
        options.models_by_brand[brand] || []
    );

    updateCarImage();

}


// Brand selection

document.getElementById("brand").addEventListener(
    "change",
    updateModels
);


// Model selection

document.getElementById("model").addEventListener(
    "change",
    updateCarImage
);


// Predict car price

document.getElementById("carForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const button = document.getElementById("predictButton");

        const message = document.getElementById("message");

        const result = document.getElementById("result");

        result.hidden = true;

        message.textContent = "";

        button.disabled = true;

        button.textContent = "Calculating...";


        const body = {

            brand: document.getElementById("brand").value,

            model: document.getElementById("model").value,

            year: Number(document.getElementById("year").value),

            km_driven: Number(document.getElementById("km").value),

            condition: document.getElementById("condition").value,

            fuel: document.getElementById("fuel").value,

            registered_city: document.getElementById("city").value,

            transaction_type: document.getElementById("transaction").value

        };


        try {

            const response = await fetch(`${API}/predict`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(body)

            });


            const data = await response.json();

            if (!response.ok) {

                throw new Error(data.detail || "Prediction failed.");

            }


            const carName = body.brand + " " + body.model;

            const selectedImage =
                carImages[body.brand]?.[body.model];


            // Display car name

            document.getElementById("resultCarName").textContent =
                carName;


            // Display car details

            document.getElementById("resultCarDetails").textContent =

                body.year + " | " +

                body.km_driven.toLocaleString("en-PK") + " km | " +

                body.condition;


            // Display selected car image

            const resultImage =
                document.getElementById("resultCarImage");

            if (selectedImage) {

                resultImage.src = selectedImage;

                resultImage.alt = carName;

                resultImage.style.display = "block";

            } else {

                resultImage.removeAttribute("src");

                resultImage.style.display = "none";

            }


            // Display estimated price

            document.getElementById("priceLakh").textContent =

                `PKR ${data.estimated_price_lakh.toFixed(2)} lakh`;


            document.getElementById("pricePkr").textContent =

                `Approximately PKR ${data.estimated_price_pkr.toLocaleString("en-PK")}`;


            // Show result

            result.hidden = false;

        }

        catch (error) {

            message.textContent = error.message;

        }

        finally {

            button.disabled = false;

            button.textContent = "Calculate Estimated Price";

        }

    }

);


// Start application

loadOptions();


       
