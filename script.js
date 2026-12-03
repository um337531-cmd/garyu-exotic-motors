const header = document.querySelector(".top-header");
header.classList.add("show");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document
  .querySelectorAll(".main-nav, .home-lambo, .home-ferrari")
  .forEach((element) => {
    observer.observe(element);
  });

function startSlideshow(selector){
  const images=document.querySelectorAll(selector);
  if(images.length === 0)return;
  let currentIndex= 0;
  let isPaused=false;
  images[currentIndex].classList.add("active");
  setInterval(()=>{
    if(isPaused) return;
    images[currentIndex].classList.remove("active");
    currentIndex++;
    if(currentIndex === images.length){
      currentIndex = 0;
    }
    images[currentIndex].classList.add("active");
  }, 3000);
  const section=images[0].closest(
    ".body-kit, .wheels, .paint, .interior"
  );
  const button=section?.querySelector(".slideshow-toggle");
  if(button){
    button.addEventListener("click",()=>{
    isPaused=!isPaused;
    button.textContent=isPaused
    ?"再開"
    :"一時停止";
  });
 }
}

startSlideshow(".body-kit img");
startSlideshow(".wheels img");
startSlideshow(".paint img");
startSlideshow(".interior img");

const charCount = document.getElementById("char-count");
const messageInput = document.querySelector('textarea[name="message"]');
messageInput.addEventListener("input", () => {
  const currentLength = messageInput.value.length;
  const remaining = messageInput.maxLength - currentLength;
  charCount.textContent = "残り" + remaining + "文字";
  if (remaining <= 50) {
    charCount.style.color = "red";
  } else {
    charCount.style.color = "white";
  }
});

document.documentElement.classList.add("js-ready");

