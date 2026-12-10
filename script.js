// // Mobile Menu Toggle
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

// Contact Form -> Google Sheet
const scriptURL = "PASTE_YOUR_WEB_APP_URL_HERE";
const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("msg");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.innerHTML = "Sending...";

    fetch(scriptURL, { method: "POST", body: new FormData(form) })
      .then((response) => response.json())
      .then((data) => {
        if (data.result === "success") {
          msg.innerHTML = "Message sent successfully";
          form.reset();
        } else {
          msg.innerHTML = "Something went wrong. Try again.";
        }
        setTimeout(() => {
          msg.innerHTML = "";
        }, 5000);
      })
      .catch(() => {
        msg.innerHTML = "Something went wrong. Try again.";
      });
  });
} Menu Toggl
