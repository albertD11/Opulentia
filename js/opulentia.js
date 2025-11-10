
// ========== EMAILJS INIT ==========
emailjs.init("6VhIuHuyipGRvfPC6"); // ← your public key


// ========== MOBILE MENU TOGGLE ==========
const menuBtn = document.querySelector('#menuToggle');
const navMenu = document.querySelector('.nav-menu');

if(menuBtn){
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });
}


// ========== SMOOTH SCROLL LINKS ==========
document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        if (href.startsWith('#')) {
            e.preventDefault();
            const section = document.querySelector(href);
            if(section){
                section.scrollIntoView({behavior:'smooth'});
            }
        }
    });
});


// ========== CHAT BUTTONS open about contact section ==========
document.querySelectorAll('.chatBtn, input[value="Chat us"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = "about.html#section2";
    });
});


// ========== SIMPLE SLIDESHOW (section2 house cards) ==========
let slideIndex = 0;
function nextSlide(){
    const slides = document.querySelectorAll('#div1 img');
    slides.forEach(img => img.style.display = 'none');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].style.display='block';
}
setInterval(nextSlide,3000);


// ========== CONTACT FORM EMAILJS SEND ==========
const form = document.getElementById("contactForm");

if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();

    const params = {
      fullName : document.getElementById("fullName").value,
      email    : document.getElementById("email").value,
      phone    : document.getElementById("phone").value,
      budget   : document.getElementById("budget").value,
      city     : document.getElementById("city").value,
      property : document.getElementById("property").value,
      message  : document.getElementById("message").value
    };

    emailjs.send("service_qnqwh4s","template_12dy8tn", params)
    .then(() => {
      alert("Sent ✅ We will contact you shortly.");
      form.reset();
    })
    .catch((err) => {
      console.log(err);
      alert("Error sending ❌ check console");
    });
  });
}
