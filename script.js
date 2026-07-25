// =====================
// PASSWORD SYSTEM
// =====================


window.onload=function(){


setTimeout(()=>{


document
.getElementById("loadingScreen")
.classList.add("hidden");


document
.getElementById("passwordScreen")
.classList.remove("hidden");


},3500);



}





function checkPassword(){


let pass =
document.getElementById("passwordInput").value;



if(pass==="260703"){



document
.getElementById("passwordScreen")
.classList.add("hidden");



document
.getElementById("accessScreen")
.classList.remove("hidden");

// Start background music
let music = document.getElementById("bgMusic");

music.volume = 0.5;

music.play()
.then(()=>{
    console.log("Music started ❤️");
})
.catch(error=>{
    console.log("Music blocked:", error);
});

createButterflies();



setTimeout(()=>{


showIntro();


},4500);
 


}


else{


document.getElementById("error").innerHTML=
"Wrong password 💔";


}


}




// =====================
// BUTTERFLIES
// =====================


function createButterflies(){



let container=
document.getElementById("butterflies");



for(let i=0;i<15;i++){


let butterfly=
document.createElement("div");



butterfly.className="butterfly";

butterfly.innerHTML="🦋";



butterfly.style.left=
Math.random()*100+"%";



butterfly.style.animationDelay=
Math.random()*3+"s";



container.appendChild(butterfly);



}



}

function fallingStars(){

for(let i=0;i<70;i++){

let star=document.createElement("div");

star.className="star";

star.innerHTML="✦";

star.style.left=Math.random()*100+"vw";

star.style.animationDuration=
(4+Math.random()*4)+"s";

star.style.animationDelay=
Math.random()*3+"s";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},9000);

}

}



// =====================
// CINEMATIC INTRO
// =====================


function showIntro(){


document
.getElementById("accessScreen")
.classList.add("hidden");



document
.getElementById("introScreen")
.classList.remove("hidden");
fallingStars();



let text=

`Some people enter our lives...

and quietly become our favourite memories.

Today is about celebrating one beautiful soul...

Hey Mah Kavs ❤️`;



typeWriter(text);



}


// =====================
// ENVELOPE SYSTEM
// =====================


function openSurprise(){


document
.getElementById("introScreen")
.classList.add("hidden");



document
.getElementById("envelopeScreen")
.classList.remove("hidden");

}




function openEnvelopeAnimation(){


let envelope =
document.querySelector(".envelope");



envelope.classList.add("open");

setTimeout(()=>{

goToLetter();

},1800);



}


function goToLetter(){

document
.getElementById("envelopeScreen")
.classList.add("hidden");

document
.getElementById("letterScreen")
.classList.remove("hidden");

let message =

`Hey Kavss! ❤️
Happie B'dayyy Babieee !!🥳💖
Cheers to 23 🥂✨
Some people come into our lives
and slowly become a beautiful part
of our story.
One such soul is you, my Kavss (●'◡'●)
I'm always grateful for your presence in my life.

Thank you for all the laughs,
the random talks,
laughable rants together,
the unforgettable memories,
and all the little moments
that made life brighter and meaningful.

I hope your smile stays forever,
(and stay by my side too 😘....will promise to do the same!)
your dreams come true,
and this year brings you
everything you deserve.

Keep shining always ✨
With lots of love ❤️
        ~Chandy💜`;


let i=0;


let box=document
.getElementById("letterText");


function type(){

if(i<message.length){


box.innerHTML += message.charAt(i);

i++;


setTimeout(type,45);


}

else{


document
.getElementById("galleryButton")
.classList.remove("hidden");


}


}



type();



// create petals

createPetals();


}
function createPetals(){


let paper=document
.querySelector(".paper");


for(let i=0;i<15;i++){


let petal=document.createElement("div");


petal.className="petal";


petal.innerHTML="🌸";


petal.style.left =
Math.random()*100+"%";


petal.style.animationDelay =
Math.random()*5+"s";


paper.appendChild(petal);


}


}

/* =========================
PHOTO POPUP
========================= */

const cards = document.querySelectorAll(".photoCard img");

const popup = document.getElementById("imagePopup");

const popupImage = document.getElementById("popupImage");

const closePopup = document.getElementById("closePopup");

cards.forEach(card=>{

    card.onclick=()=>{

        popup.classList.remove("hidden");

        popupImage.src=card.src;

    }

});

closePopup.onclick=()=>{

    popup.classList.add("hidden");

};
// =====================
// MEMORY GALLERY
// =====================

function showGallery(){

    document
    .getElementById("letterScreen")
    .classList.add("hidden");

    document
    .getElementById("galleryScreen")
    .classList.remove("hidden");

}
// =====================
// SHOW SCRAPBOOK
// =====================

function showScrapbook(){

    document
    .getElementById("galleryScreen")
    .classList.add("hidden");

    document
    .getElementById("scrapbookScreen")
    .classList.remove("hidden");

    currentPage = 0;

    updateBook();

}

/* =====================
SCRAPBOOK
===================== */

let currentPage = 0;

const pages = document.querySelectorAll(".scrapPage");

function updateBook(){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    pages[currentPage].classList.add("active");

}

function nextPage(){

    if(currentPage < pages.length-1){

        currentPage++;

        updateBook();

    }
    else{

        showAwards();

    }

}

function previousPage(){

    if(currentPage>0){

        currentPage--;

        updateBook();

    }

}

/* =====================
AWARD ANIMATION
===================== */

function showAwards(){

    document
    .getElementById("scrapbookScreen")
    .classList.add("hidden");

    document
    .getElementById("awardScreen")
    .classList.remove("hidden");

   
    const cards =
    document.querySelectorAll(".awardCard");

    cards.forEach((card,index)=>{

        card.style.opacity="0";

        setTimeout(()=>{

            card.style.opacity="1";

            card.style.animation="flipIn .8s ease";

        },index*300);

    });

}

/* =====================
CAKE
===================== */

function showCake(){

document
.getElementById("awardScreen")
.classList.add("hidden");

document
.getElementById("cakeScreen")
.classList.remove("hidden");

// createButterflies();

}

function blowCandle(){

    // Flame disappears
    document
    .getElementById("flame")
    .style.display = "none";

    // Wait a little before celebration
    setTimeout(()=>{

        // Butterflies
        //createButterflies();

        // Fireworks
        fireworks();

        // Confetti
        confetti();

        // Birthday Message
        document
        .getElementById("wishMessage")
        .classList.remove("hidden");

    },800);

    // Show button later
    setTimeout(()=>{

        document
        .getElementById("finalButton")
        .classList.remove("hidden");

    },3000);

}

function confetti(){

for(let i=0;i<80;i++){

let piece=document.createElement("div");

piece.innerHTML="🎊";

piece.style.position="fixed";

piece.style.left=Math.random()*100+"vw";

piece.style.top="-20px";

piece.style.fontSize=(15+Math.random()*20)+"px";

piece.style.transition="all 3s linear";

document.body.appendChild(piece);

setTimeout(()=>{

piece.style.top="110vh";

piece.style.transform="rotate(720deg)";

},50);

setTimeout(()=>{

piece.remove();

},3200);

}

}

// typing effect
function typeWriter(text){

    const target = document.getElementById("typingText");

    target.innerHTML = "";

    let i = 0;

    function type(){

        if(i >= text.length) return;

        const ch = text[i];

        if(ch === "\n"){

            target.appendChild(document.createElement("br"));

        }

        else if(ch === " "){

            target.appendChild(document.createTextNode(" "));

        }
        else{

            const span = document.createElement("span");

            span.className = "typingLetter";

            span.textContent = ch;

            target.appendChild(span);

    }

        i++;

        setTimeout(type,70);

    }

    type();

}

/* =====================
FINAL LETTER
===================== */

function showFinalLetter(){

    document
    .getElementById("cakeScreen")
    .classList.add("hidden");

    document
    .getElementById("finalScreen")
    .classList.remove("hidden");

    // Lower music volume for a calmer ending
    const music = document.getElementById("bgMusic");

    if(music){

        music.volume = 0.25;

    }

    const message =

`Hey Kavs ❤️

If you've reached this page...

thank you for taking this little journey with me.
Some gifts are wrapped in paper.
This one was wrapped in memories,
late-night ideas,
music,
photos,
and countless lines of code.

I really wanna thank you for being a part of my life.
You may not realize it, but your presence has made a difference in mine.
Maybe I don't say it enough, but I truly love you ...always!🩷
You mean so much to me and I hope the future holds nothing 
but happiness, love, and success for you.
Hope you know how much i love you ....if you don't you can always run to me !
No matter what, I'll always be here for you, 
cheering you on and supporting you in everything you do.
I hope our future is filled with our shared dreams, laughter,
 and countless more memories together.

Every click,
every transition,
every little detail...
was made with one thought—
to make you smile.
No matter where life takes us,
I hope this birthday reminds you
how loved,
how appreciated,
and how special you truly are.

Love you KAVSS! 😘
Happie B'Dayyy Kavsss!!! 🎀💃🎊
Keep smiling.
Always. 🩷`;

    let i = 0;

    const target =
    document.getElementById("finalMessage");

    target.innerHTML = "";

    function type(){

        if(i < message.length){

            target.innerHTML += message.charAt(i);

            i++;

            setTimeout(type,32);

        }

        else{

            document
            .getElementById("hugButton")
            .classList.remove("hidden");

        }

    }

    type();

}

/* =====================
ONE LAST HUG
===================== */

function showHug(){

    document
    .getElementById("finalScreen")
    .classList.add("hidden");

    document
    .getElementById("hugScreen")
    .classList.remove("hidden");

    const video =
    document.getElementById("hugVideo");
    video.onended = () => {

        document
        .getElementById("finishButton")
        .classList.remove("hidden");

    };

    // Lower the background music while the video plays
    const music =
    document.getElementById("bgMusic");

    if(music){

        music.volume = 0.15;

    }

    video.play().catch(()=>{});

    const message =

`If I could...
I'd probably end this website
with a real hug.
So until I can...
here's one last memory.

Thank you for every laugh,
every conversation,
every moment,
and every memory.
Once again , Saengil Chukha Hamnida Kavs ❤️
SARANGHAE 💖
~Chandy💜`;

    let i = 0;

    const target =
    document.getElementById("hugMessage");

    target.innerHTML = "";

    function type(){

        if(i < message.length){

            target.innerHTML += message.charAt(i);

            i++;

            setTimeout(type,32);

        }
        else{

        }

    }

    type();

}

function endExperience(){

const music =
document.getElementById("bgMusic");

const video =
document.getElementById("hugVideo");

if(video){

video.pause();

}

if(music){

let volume = music.volume;

const fade = setInterval(()=>{

volume -= 0.02;

music.volume = Math.max(volume,0);

if(volume<=0){

music.pause();

clearInterval(fade);

}

},150);

}

document.body.style.transition="2s";
document.body.style.opacity="0";

setTimeout(()=>{

document.body.innerHTML=`

<div style="

height:100vh;

display:flex;

justify-content:center;

align-items:center;

flex-direction:column;

background:black;

color:white;

font-family:'Dancing Script';

text-align:center;

">

<h1 style="font-size:70px;">🤍</h1>

<p style="font-size:36px;line-height:1.8;">

Until our next memory...

❤️

</p>

</div>

`;

document.body.style.opacity="1";

},2200);

}