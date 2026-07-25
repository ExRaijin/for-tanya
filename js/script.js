// ======================================
// OPERATION TANYA V3
// Script.js - Part 1
// ======================================

// ---------- Elements ----------
const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const website = document.getElementById("website");
const music = document.getElementById("music");

const book = document.getElementById("book");
const cover = document.querySelector(".book-cover");

const pageTitle = document.getElementById("pageTitle");
const pageMedia = document.getElementById("pageMedia");
const pageBody = document.getElementById("pageBody");
const rightPage = document.querySelector(".rightPage");

const nextButton = document.getElementById("nextPage");
const prevButton = document.getElementById("prevPage");

// ---------- State ----------
let currentPage = 0;
let bookOpened = false;
let typingTimer = null;

// ======================================
// Intro
// ======================================

startButton.addEventListener("click", () => {

    music.play();

    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";
        website.style.display = "block";

    }, 1000);

});

// ======================================
// Open Book
// ======================================
cover.addEventListener("click", () => {

    if(bookOpened) return;

    bookOpened = true;

    book.classList.add("open");

   setTimeout(()=>{

    loadPage(currentPage);


},900);

});
// ======================================
// Renderer
// ======================================

function loadPage(pageIndex){

    const page = pages[pageIndex];

    clearPage();

    pageTitle.textContent = page.title;

    renderMedia(page);

    renderContent(page);

    renderDecorations(page);


    updateButtons();
    document.getElementById("pageNumber").textContent =
    `Page ${currentPage + 1} / ${pages.length}`;

}
// ======================================
// Page Decorations
// ======================================

function renderDecorations(page){

    pageDecorations.innerHTML = "";

    // ❤️ LOVE LETTER
    if(page.type==="letter"){

        pageDecorations.innerHTML=`

        <span class="decor" style="top:40px;left:40px;">🌸</span>

        <span class="decor" style="top:90px;right:45px;">❤️</span>

        <span class="decor" style="bottom:70px;left:50px;">💌</span>

        <span class="decor" style="bottom:35px;right:40px;">🌷</span>

        `;

    }

    // 📷 MARSHALL
    else if(page.type==="photo"){

        pageDecorations.innerHTML=`

        <span class="decor" style="top:35px;left:35px;">📸</span>

        <span class="decor" style="top:120px;right:40px;">🎞️</span>

        <span class="decor" style="bottom:40px;left:40px;">⭐</span>

        <span class="decor" style="bottom:80px;right:35px;">📷</span>

        `;

    }

    // 🐈 CAESAR
    else if(page.type==="cat"){

        pageDecorations.innerHTML=`

        <span class="decor" style="top:35px;left:35px;">🐾</span>

        <span class="decor" style="top:120px;right:50px;">🐾</span>

        <span class="decor" style="bottom:70px;left:45px;">🧶</span>

        <span class="decor" style="bottom:40px;right:35px;">🐟</span>

        `;

    }

    // ❤️ ENDING
    else{

        pageDecorations.innerHTML=`

        <span class="decor" style="top:40px;left:35px;">✨</span>

        <span class="decor" style="top:120px;right:40px;">❤️</span>

        <span class="decor" style="bottom:70px;left:50px;">🌹</span>

        <span class="decor" style="bottom:35px;right:40px;">⭐</span>

        `;

    }

}


// ======================================
// Clear Page
// ======================================

function clearPage(){

    clearTimeout(typingTimer);

    pageMedia.innerHTML = "";

    pageBody.innerHTML = "";

    pageBody.scrollTop = 0;

}
// ======================================
// Render Media
// ======================================

function renderMedia(page){

    // No image
    if(!page.image && !page.images)
        return;

    if(page.image){

    pageMedia.innerHTML = `
       <div class="polaroid">

    <div class="tape left"></div>

    <div class="tape right"></div>

    <img src="${page.image}" alt="">

    <span>${page.caption}</span>

</div>
    `;

}

    // Multiple Images
    else if(page.images){

        pageMedia.innerHTML = "";

        page.images.forEach((image,index)=>{

            const names=["Caesar","The Gremlin"];

            pageMedia.innerHTML += `
               <div class="polaroid">

    <div class="tape left"></div>

    <div class="tape right"></div>

    <img src="${image}" alt="">

    <span>${names[index] || ""}</span>

</div>
            `;

        });

    }

}
// ======================================
// Render Content
// ======================================

function renderContent(page){

    // Letter pages
    if(page.type === "letter" || page.type === "ending"){

        typeWriter(page.content);

        return;

    }

    // Normal pages
    pageBody.innerHTML = `
        <p class="placeholder">
            ${page.content.replace(/\n/g,"<br>")}
        </p>
    `;

}

// ======================================
// Update Buttons
// ======================================

function updateButtons(){

    // Previous button
    prevButton.disabled = currentPage === 0;

    // Next button text
    if(currentPage === pages.length - 1){

        nextButton.textContent = "Finish ❤️";

    }else{

        nextButton.textContent = "Next ➜";

    }

}
// ======================================
// Typewriter
// ======================================

function typeWriter(text){

    clearTimeout(typingTimer);

    pageBody.innerHTML = `
        <p class="placeholder" id="typingText"></p>
    `;

    const typingText = document.getElementById("typingText");

    let index = 0;

    function type(){

        if(index >= text.length){
            return;
        }

        typingText.textContent += text.charAt(index);

        index++;

        typingTimer = setTimeout(type, 28);

    }

    type();

}
// ======================================
// Navigation
// ======================================

nextButton.addEventListener("click", () => {

    if(currentPage >= pages.length - 1)
        return;

    rightPage.classList.add("flipping");

    setTimeout(() => {

        currentPage++;

        loadPage(currentPage);

        rightPage.classList.remove("flipping");

    }, 400);

});

prevButton.addEventListener("click", () => {

    if(currentPage <= 0)
        return;

    rightPage.classList.add("flipping");

    setTimeout(() => {

        currentPage--;

        loadPage(currentPage);

        rightPage.classList.remove("flipping");

    }, 400);

});
// ======================================
// Love Timer
// ======================================

const timerText = document.getElementById("timerText");

// December 25, 2025
// 5:51 PM India Standard Time (IST)
const anniversary = new Date("2025-12-25T17:41:00+05:30");

function updateLoveTimer(){

    const now = new Date();

    let difference = now - anniversary;

    if(difference < 0){
        difference = 0;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    difference %= 1000 * 60 * 60 * 24;

    const hours = Math.floor(difference / (1000 * 60 * 60));

    difference %= 1000 * 60 * 60;

    const minutes = Math.floor(difference / (1000 * 60));

    difference %= 1000 * 60;

    const seconds = Math.floor(difference / 1000);

 timerText.innerHTML = `
    <div class="timerLabel">Together for</div>

    <div class="timerValue">${days}</div>
    <div class="timerUnit">Days</div>

    <div class="timerRow">
        <div>
            <span>${hours}</span>
            <small>Hours</small>
        </div>

        <div>
            <span>${minutes}</span>
            <small>Minutes</small>
        </div>

        <div>
            <span>${seconds}</span>
            <small>Seconds</small>
        </div>
    </div>

    <div class="timerSince">
        Since<br>
        25 Dec 2025 • 5:41 PM IST
    </div>
`;

}

updateLoveTimer();

setInterval(updateLoveTimer,1000);
