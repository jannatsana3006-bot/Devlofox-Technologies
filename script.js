// Welcome Message

window.onload = function () {
    alert("Welcome to Devlofox Technologies");
};

// Button Click

document.getElementById("btn").addEventListener("click", function () {
    alert("Thank you for visiting Devlofox Technologies!");
});

// Smooth Scrolling

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        if(section){
            section.scrollIntoView({
                behavior:"smooth"
            });
        }

    });

});
