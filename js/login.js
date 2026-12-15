const form = document.querySelector("form");

function onFormSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.target);

    const dataObject = Object.fromEntries(data.entries());

    form.reset();

    let sentence = `"Welcome, ${dataObject.userName}! You are logged in!"`;

    const container = document.querySelector(".loginContainer");

    let welcomeMeg = document.createElement("p");
    console.log("welcome message", welcomeMeg);

    welcomeMeg.textContent = sentence;
    console.log("welcome message", welcomeMeg);

    container.appendChild(welcomeMeg);
}
form.addEventListener("submit", onFormSubmit);