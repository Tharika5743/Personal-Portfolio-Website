// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});

// About Section Tabs (Skills / Experience / Education)
function opentab(tabname, event) {
  const tablinks = document.getElementsByClassName("tab-links");
  const tabcontents = document.getElementsByClassName("tab-contents");

  for (let tablink of tablinks) {
    tablink.classList.remove("active-link");
  }
  for (let tabcontent of tabcontents) {
    tabcontent.classList.remove("active-tab");
  }

  event.currentTarget.classList.add("active-link");
  document.getElementById(tabname).classList.add("active-tab");
}

// GOOGLE SHEETS CONTACT FORM

const scriptURL = "https://script.google.com/macros/s/AKfycbyw7iD4NQ8lkSjaZPphgTEzoTcc0gw6WqdxgTv2UhEqloStEhxzjx8ga55TolToNyQ8QQ/exec";

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

if (contactForm) {

    contactForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.innerText = "Sending...";

        formStatus.innerText = "Sending your message...";

        const formData = new FormData(contactForm);

        try {

            await fetch(scriptURL, {
                method: "POST",
                mode: "no-cors",
                body: new URLSearchParams(formData)
            });

            formStatus.innerText =
                "Message Sent Successfully!";

            formStatus.style.color = "green";

            contactForm.reset();

        } catch (error) {

            console.error(error);

            formStatus.innerText =
                "Something went wrong. Please try again.";

            formStatus.style.color = "red";

        }

        submitBtn.disabled = false;
        submitBtn.innerText = "Submit";

    });
  console.log("Contact script loaded");

}
