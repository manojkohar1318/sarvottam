/*=========================================
 SarvottamMedia Main JavaScript
=========================================*/

// =====================
// Sticky Header
// =====================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 100) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});

// =====================
// Mobile Menu
// ===================== 


const menuBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});

// =====================
// Close Menu
// =====================

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});

// =====================
// Scroll To Top
// =====================

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollTopBtn.style.display="flex";

    }else{

        scrollTopBtn.style.display="none";

    }

});

scrollTopBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// =====================
// Counter Animation
// =====================

const counters=document.querySelectorAll(".counter");

const speed=150;

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const increment=target/speed;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(updateCounter,10);

}else{

counter.innerText=target;

}

}

updateCounter();

});
/*=========================================
SCROLL REVEAL ANIMATION
=========================================*/

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.2
});

document.querySelectorAll(".section,.service-card,.portfolio-item,.testimonial,.process-card,.why-card")
.forEach(el=>{
    el.classList.add("fade-up");
    observer.observe(el);
});

document.querySelectorAll('.slider').forEach(slider => {

    const slides = slider.querySelectorAll('.slide');
    let index = 0;

    setInterval(() => {

        slides[index].classList.remove('active');

        index = (index + 1) % slides.length;

        slides[index].classList.add('active');

    }, 3000);

});



/*=========================================
FAQ ACCORDION
=========================================*/

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

item.addEventListener("click",()=>{

item.classList.toggle("active");

});

});

/*=========================================
SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

/*=========================================
PORTFOLIO FILTER
=========================================*/

const filterButtons=document.querySelectorAll(".portfolio-filter button");

filterButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

filterButtons.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

});

});

/*=========================================
ACTIVE NAVIGATION
=========================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){

link.classList.add("active");

}

});

});

/*=========================================
IMAGE LIGHTBOX
=========================================*/

document.querySelectorAll(".portfolio-item img").forEach(image=>{

image.addEventListener("click",()=>{

const popup=document.createElement("div");

popup.className="lightbox";

popup.innerHTML=`
<img src="${image.src}">
`;

document.body.appendChild(popup);

popup.onclick=()=>popup.remove();

});

});

/*=========================================
AUTO TESTIMONIAL SLIDER
=========================================*/

let testimonials=document.querySelector(".testimonial-slider");

let scrollAmount=0;

setInterval(()=>{

if(!testimonials) return;

scrollAmount+=380;

if(scrollAmount>=testimonials.scrollWidth){

scrollAmount=0;

}

testimonials.scrollTo({

left:scrollAmount,

behavior:"smooth"

});

},4000);

// Initialize EmailJS
(function () {
    emailjs.init({
        publicKey: "YpqDVxxDm8WZkaisU"
    });
})();

// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const submitBtn = contactForm.querySelector("button[type='submit']");

    // Save original button text
    const originalText = submitBtn.innerHTML;

    // Show loading
    submitBtn.innerHTML = "Sending...";
    submitBtn.disabled = true;

    emailjs.sendForm(
        "service_9vwdw6s",
        "template_fu3yafe",
        contactForm
    )
    .then(function () {

        alert("✅ Thank you! Your message has been sent successfully.");

        contactForm.reset();

        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

    })
    .catch(function (error) {

        console.error(error);

        alert("❌ Failed to send message. Please try again later.");

        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

    });

});