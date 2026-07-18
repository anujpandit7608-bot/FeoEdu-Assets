// Jab page load hoga tab yeh check karega
document.addEventListener("DOMContentLoaded", () => {
    console.log("FeoEdu Script Loaded Successfully!");
    
    // Aap yahan popup banners ya seasonal offers ke liye logic likh sakte hain
    showWelcomeMessage();
});

function showWelcomeMessage() {
    // Sirf console me verify karne ke liye ki script chal rahi hai
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
        console.log("Good Morning! Ready to learn?");
    } else {
        console.log("Welcome back to FeoEdu!");
    }
}
