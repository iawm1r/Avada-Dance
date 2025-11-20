window.onload = () => {
  let backgrounds = [
    "image/Dance_1.png",
    "image/Dance2.png",
    "image/Dance3.png",
  ];
  let currengeBg = 0;
  const header = document.getElementById("myHeader");
  header.style.backgroundImage = `url("${backgrounds[currengeBg]}")`;
  header.style.backgroundSize = "cover";
  header.style.backgroundRepeat = "no-repeat";
  setInterval(() => {
    currengeBg = (currengeBg + 1) % backgrounds.length;
    header.style.backgroundImage = `url("${backgrounds[currengeBg]}")`;
  }, 5000);
};

const menuItems = [
  {
    text: "Home",
    link: "link.html",
  },
  {
    text: "About",
    link: "about.html",
  },
  {
    text: "Student Stories",
    link: "student.html",
  },
  {
    text: "Classes",
    link: "classes.html",
  },
  {
    text: "News",
    link: "news.html",
  },
  {
    text: "Contact",
    link: "contact.html",
  },
  {
    images: "image/logo.png",
  },
  {
    images2: "image/sidebar_picture.png",
  },
];
const menuMain = document.getElementById("mainMenu");
const menuSide = document.getElementById("SideMenu");
const flexBox = document.getElementById("flexBox");
const flexside = document.getElementById("flexSide");
const pictureSideBar = document.getElementById("pictureSideBar");
menuItems.forEach((items) => {
  if (items.images) {
    const image = document.createElement("img");
    image.src = items.images;
    image.style.marginRight = "20px";
    image.style.marginLeft = "20px";
    flexBox.appendChild(image);
  }
  const a = document.createElement("a");
  a.textContent = items.text;
  a.href = items.link;
  menuMain.appendChild(a);
  if (items.images) {
    const image = document.createElement("img");
    image.src = items.images;
    flexside.appendChild(image);
  }
  if (items.text) {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${items.link}"class="text-decoration-none  d-block py-2">${items.text}</a>`;
    menuSide.appendChild(li);
  }
  if (items.images2) {
    const image2 = document.createElement("img");
    image2.src = items.images2;
    pictureSideBar.appendChild(image2);
  }
});
const sidebar = document.getElementById("sidebar");
const openBtn = document.getElementById("openMenuBtn");
openBtn.addEventListener("click", (e) => {
  e.stopPropagation()
  sidebar.classList.toggle("active");
});
document.addEventListener("click", (e) => {
  if (!sidebar.contains(e.target) && !openBtn.contains(e.target)) 
    sidebar.classList.remove("active");
});
const slider = document.getElementById("scroll_bar");
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  slider.style.cursor = "grabbing";
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
  e.preventDefault();
});

slider.addEventListener("mouseleave", () => {
  isDown = false;
  slider.classList.remove("active");
});

slider.addEventListener("mouseup", () => {
  isDown = false;
  slider.classList.remove("active");
});

slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});
const button = document.getElementById("button");
const text = document.getElementById("text");
const email = document.getElementById("email");
const form = document.getElementById("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (text.value.trim() === "") {
    text.style.border = "2px solid red";
    text.style.boxShadow = "0px 2px 5px red";
  } else if (email.value.trim() === "") {
    email.style.border = "2px solid red";
    email.style.boxShadow = "0px 2px 5px red";
  } else {
    window.location.href = "login.html";
  }
});
const parent = document.getElementById("parent");
const input_insert = document.getElementById("input_insert");
const box_error = document.getElementById("boxError");
const p = document.getElementById("textError");
parent.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input_insert.value.trim() === "") {
    box_error.classList.add("box_error");
    p.textContent =
      "There was an error trying to send your message. Please try again later.";
    p.classList.add("text_error");
    box_error.style.display = "block";
    p.style.display = "block";
  } else {
    box_error.style.display = "none";
    window.location.href = "login.html";
  }
});
