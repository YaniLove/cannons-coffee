const form = document.querySelector("form");

function onFormSubmit(event) {
  event.preventDefault();

  const data = new FormData(event.target);

  const dataObject = Object.fromEntries(data.entries());

  form.reset();

  let sentence = `Thank you ${dataObject.name}! We appreciate your interest in  ${dataObject.coffeeOrTeam}. Your favorite coffee flavor is ${dataObject.flavor} and your comments are ${dataObject.comments}. We will soon contact you at ${dataObject.email} or ${dataObject.number}.`;
  console.log(dataObject, sentence);
  
  const container = document.querySelector(".container");

  let thankYouPara = document.createElement("p");
  console.log("thank you message", thankYouPara);

  thankYouPara.textContent = sentence;
  console.log("thank you message", thankYouPara);

  container.appendChild(thankYouPara);
}

form.addEventListener("submit", onFormSubmit);
