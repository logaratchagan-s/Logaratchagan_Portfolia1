// ===============================
// Welcome Message
// ===============================

console.log("Welcome to Logaratchagan Portfolio");


// ===============================
// Typing Animation
// ===============================

const text = "Welcome to My Portfolio";
let i = 0;

function typeWriter() {

    const heading = document.querySelector("#home h2");

    if (heading && i < text.length) {

        heading.innerHTML += text.charAt(i);
        i++;

        setTimeout(typeWriter, 100);
    }
}


window.onload = () => {

    const heading = document.querySelector("#home h2");

    if(heading){
        heading.innerHTML = "";
        typeWriter();
    }

};


// ===============================
// Contact Button Function
// ===============================

const buttons = document.querySelectorAll(".contact-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        console.log("Opening contact link...");

    });

});


function contactMessage(){

    alert("Thank you for visiting my portfolio!");

}



// ===============================
// Scroll Animation
// ===============================

window.addEventListener("scroll", () => {


    const cards = document.querySelectorAll(".project-card");


    cards.forEach(card => {


        const position = card.getBoundingClientRect().top;


        if(position < window.innerHeight - 100){

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }


    });


});



// ===============================
// Project Details
// ===============================


function showProject(projectName){


    let details = "";


    if(projectName === "Poultry Farming Website"){

        details =
        "Website for poultry products, egg sales and customer inquiries.";

    }


    if(projectName === "OTT Streaming Platform"){

        details =
        "Responsive movie streaming website using HTML, CSS and JavaScript.";

    }


    if(projectName === "Question Answering System"){

        details =
        "AI application that answers user questions using NLP.";

    }



    document.getElementById("projectInfo").innerHTML =

    "<h3>" + projectName + "</h3><p>" + details + "</p>";


}




// ===============================
// Initialize Project Cards
// ===============================


document.querySelectorAll(".project-card").forEach(card => {


    card.style.opacity = "0";

    card.style.transform = "translateY(50px)";

    card.style.transition = "0.6s";


});





// ===============================
// Dark Mode Toggle
// ===============================


function toggleTheme(){

    document.body.classList.toggle("dark-mode");

}



// ===============================
// Theme Change
// ===============================


let theme = 0;


function changeTheme(){


    const root = document.documentElement;


    theme++;


    if(theme > 3){

        theme = 0;

    }



    if(theme === 0){

        root.style.setProperty('--bg1','#0f172a');

        root.style.setProperty('--bg2','#1e3a8a');

        root.style.setProperty('--accent','#38bdf8');

    }



    if(theme === 1){

        root.style.setProperty('--bg1','#000000');

        root.style.setProperty('--bg2','#434343');

        root.style.setProperty('--accent','#ffffff');

    }



    if(theme === 2){

        root.style.setProperty('--bg1','#134e5e');

        root.style.setProperty('--bg2','#71b280');

        root.style.setProperty('--accent','#00ff99');

    }



    if(theme === 3){

        root.style.setProperty('--bg1','#4b0082');

        root.style.setProperty('--bg2','#8a2be2');

        root.style.setProperty('--accent','#ff66ff');

    }

}



// ===============================
// College Image Slider
// ===============================


const images = [

    "C:/Users/gowth/Pictures/Image/S1.jpg",

    "C:/Users/gowth/Pictures/Image/S2.jpg",

    "C:/Users/gowth/Pictures/Image/S3.png"

];


let currentImage = 0;


function changeImage(){


    currentImage++;


    if(currentImage >= images.length){

        currentImage = 0;

    }


    const img = document.getElementById("collegeImage");


    if(img){

        img.src = images[currentImage];

    }


}


setInterval(changeImage,5000);