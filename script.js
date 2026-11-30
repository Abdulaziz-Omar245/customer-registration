const form = document.getElementById("contact_form");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
    event.preventDefault();
    
    // console.log("function is running")
    const fullName = document.getElementById("fullname").value

    console.log(fullName.trim())
    console.log(fullName.slice(0,5))
    console.log(fullName.toUpperCase())
    console.log(fullName.length);
    console.log(fullName.startsWith("Ab"))

    const userName = fullName.replaceAll(" ", "-")
    const names = fullName.split(" ")
    if (fullName === "" || names.length < 2) {
        alert("please enter your full name with at least two words.")
        return;
    }
    console.log(names)
    
    
    const email = document.getElementById("email").value;
    console.log(email.trim())
   console.log(email.toLowerCase()) 
   console.log(email.includes("@"))
   console.log(email.endsWith(".com"))
   console.log(email.endsWith(".co.ke"))
   if (
    !email.includes("@") ||
    (!email.endsWith(".com") && !email.endsWith(".co.ke"))
   ) {
    alert("please enter a valid email address.");
    return;
   }

    const number = document.getElementById("number").value.trim();
    if (number.length < 10) {
        alert( "Phone number must contain exactly 10 characters")
    }
        
    
    
    
    const description = document.getElementById("description").value;

    // console.log(document.getElementById("fullname"));
    // console.log(document.getElementById("email"));
    // console.log(document.getElementById("number"));
    // console.log(document.getElementById("description"));

    alert(`Thank you, Your registration was succesful.`);
    
    form.reset();

    const heading = document.createElement("h2");
    heading.textContent = "Customer profile";
    const customerProfile = document.getElementById("customerprofile")
    customerProfile.appendChild(heading);

    const firstNameElement = document.createElement ("P")
    firstNameElement.textContent = `First Name: ${names[0]}`;
    customerProfile.appendChild(firstNameElement);

    const lastNameElement = document.createElement ("P")
    lastNameElement.textContent = `Last Name: ${names[names.length - 1]}`;
    customerProfile.appendChild(lastNameElement);

    const userNameElement = document.createElement ("P")
    userNameElement.textContent = `Username: ${names[0]}`;
    customerProfile.appendChild(userNameElement);

    const nameElement = document.createElement("p")
    nameElement.textContent = `Full Name: ${fullName.toUpperCase()}`;
    customerProfile.appendChild(nameElement);

    const emailElement = document.createElement("p")
    emailElement.textContent = `Email: ${email}`;
    customerProfile.appendChild(emailElement);

    const numberElement = document.createElement("p")
    numberElement.textContent = `Number: ${number}`;
    customerProfile.appendChild(numberElement);

    const descriptionElement = document.createElement("p")
    descriptionElement.textContent = `description: ${description}`;
    customerProfile.appendChild(descriptionElement);


}
