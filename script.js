/*==================================================
        DOM ELEMENTS
==================================================*/

const loader = document.getElementById("loader");
const app = document.getElementById("app");

const ringtone = document.getElementById("ringtone");
const bgMusic = document.getElementById("bgMusic");

const phone = document.querySelector(".phone");

const time = document.getElementById("time");
const timer = document.querySelector(".timer");

const incomingScreen = document.getElementById("incomingScreen");
const connectingScreen = document.getElementById("connectingScreen");
const videoScreen = document.getElementById("videoScreen");
const finalScreen = document.getElementById("finalScreen");

const acceptBtn = document.getElementById("acceptBtn");
const declineBtn = document.getElementById("declineBtn");
const continueBtn = document.getElementById("continueBtn");


/*==================================================
        LOADER
==================================================*/

window.addEventListener("load",()=>{

    const startBtn=document.getElementById("startBtn");
const startScreen=document.getElementById("startScreen");

startBtn.addEventListener("click",()=>{

    // Unlock browser audio
    ringtone.play().then(()=>{

        ringtone.pause();
        ringtone.currentTime=0;

    }).catch(()=>{});

    startScreen.style.display="none";

    loader.classList.remove("hidden");

    setTimeout(()=>{

        loader.style.opacity="0";

        loader.style.transition=".8s";

        setTimeout(()=>{

            loader.style.display="none";

            app.classList.remove("hidden");

            startCalling();

        },800);

    },2500);

});

});


/*==================================================
        LIVE CLOCK
==================================================*/

function updateTime(){

    const now=new Date();

    let h=now.getHours();
    let m=now.getMinutes();

    h=h<10?"0"+h:h;
    m=m<10?"0"+m:m;

    time.innerHTML=`${h}:${m}`;

}

updateTime();

setInterval(updateTime,1000);


/*==================================================
        CALL TIMER
==================================================*/

let totalSeconds=0;

let timerInterval;

function startTimer(){

    timerInterval=setInterval(()=>{

        totalSeconds++;

        const minutes=Math.floor(totalSeconds/60);

        const seconds=totalSeconds%60;

        timer.innerHTML=

        `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

    },1000);

}

function stopTimer(){

    clearInterval(timerInterval);

}


/*==================================================
        RINGTONE
==================================================*/

function playRingtone(){

    ringtone.currentTime=0;

    ringtone.play().catch(()=>{

    });

}

function stopRingtone(){

    ringtone.pause();

    ringtone.currentTime=0;

}


/*==================================================
        BACKGROUND MUSIC
==================================================*/

function playMusic(){

    bgMusic.volume=.35;

    bgMusic.play().catch(()=>{

    });

}

function stopMusic(){

    bgMusic.pause();

}


/*==================================================
        PHONE VIBRATION
==================================================*/

let vibrationInterval;

function startVibration(){

    vibrationInterval=setInterval(()=>{

        phone.classList.add("vibrate");

        setTimeout(()=>{

            phone.classList.remove("vibrate");

        },250);

    },900);

}

function stopVibration(){

    clearInterval(vibrationInterval);

}


/*==================================================
        START CALL
==================================================*/

function startCalling(){

    playRingtone();

    startVibration();

    startTimer();

}


/*==================================================
        SHOW SCREEN
==================================================*/

function showScreen(screen){

    document

    .querySelectorAll(".screen")

    .forEach(s=>{

        s.classList.remove("active");

    });

    screen.classList.add("active");

}


/*==================================================
        SMALL CLICK EFFECT
==================================================*/

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("mousedown",()=>{

        btn.style.transform="scale(.94)";

    });

    btn.addEventListener("mouseup",()=>{

        btn.style.transform="";

    });

});


/*==================================================
        DECLINE BUTTON SHAKE
==================================================*/

declineBtn.addEventListener("click",()=>{

    declineBtn.classList.add("shake");

    setTimeout(()=>{

        declineBtn.classList.remove("shake");

    },450);

});


/*==================================================
        PART 3A COMPLETE
==================================================*/

/*==================================================
        PART 3B
        SCREEN TRANSITIONS
==================================================*/


/*------------------------------------------
    ACCEPT BUTTON
------------------------------------------*/

acceptBtn.addEventListener("click",()=>{

    stopTimer();

    stopRingtone();

    stopVibration();

    acceptBtn.disabled=true;

    acceptBtn.style.pointerEvents="none";

    showConnecting();

});


/*------------------------------------------
    CONNECTING SCREEN
------------------------------------------*/

function showConnecting(){

    showScreen(connectingScreen);

    connectingScreen.classList.add("fade-in");

    let dots=0;

    const heading=

    connectingScreen.querySelector("h2");

    heading.innerHTML="Connecting";

    const dotAnimation=setInterval(()=>{

        dots++;

        heading.innerHTML=

        "Connecting"+".".repeat(dots%4);

    },500);


    setTimeout(()=>{

        clearInterval(dotAnimation);

        openCamera();

    },3500);

}



/*------------------------------------------
    CAMERA OPENING EFFECT
------------------------------------------*/

function openCamera(){

    const flash=document.createElement("div");

    flash.style.position="fixed";

    flash.style.left="0";

    flash.style.top="0";

    flash.style.width="100vw";

    flash.style.height="100vh";

    flash.style.background="#fff";

    flash.style.opacity="0";

    flash.style.zIndex="999999";

    flash.style.transition=".35s";

    document.body.appendChild(flash);

    requestAnimationFrame(()=>{

        flash.style.opacity="1";

    });

    setTimeout(()=>{

        flash.style.opacity="0";

    },220);

    setTimeout(()=>{

        flash.remove();

        showMemory();

    },650);

}



/*------------------------------------------
    MEMORY SCREEN
------------------------------------------*/

function showMemory(){

    showScreen(videoScreen);

    videoScreen.classList.add("zoomIn");

    startMemoryEffects();

    // Hide message and button
    document.querySelector(".message-card").style.opacity = "0";
    document.querySelector(".message-card").style.transform = "translateY(60px)";

    continueBtn.style.opacity = "0";
    continueBtn.style.pointerEvents = "none";

    // Wait 5 seconds while showing only the photo
    setTimeout(() => {

        // Show message card
        document.querySelector(".message-card").style.opacity = "1";
        document.querySelector(".message-card").style.transform = "translateY(0)";

        // Start typing after the card appears
        setTimeout(() => {

            typeMessage();

        }, 700);

    }, 5000);

}



/*------------------------------------------
    CONTINUE BUTTON
------------------------------------------*/

continueBtn.addEventListener("click",()=>{

    videoScreen.classList.remove("active");

    finalScreen.classList.add("active");

    finalScreen.classList.add("zoomIn");

    createCelebration();

});


/*------------------------------------------
    SIMPLE SCREEN FADE
------------------------------------------*/

function fadeScreen(screen){

    screen.style.opacity="0";

    setTimeout(()=>{

        screen.style.opacity="1";

    },500);

}



/*------------------------------------------
    OPTIONAL DOUBLE CLICK
------------------------------------------*/

const memoryPhoto=document.querySelector(".memory-photo");

memoryPhoto.addEventListener("dblclick",()=>{

    memoryPhoto.style.transform="scale(1.18)";

    setTimeout(()=>{

        memoryPhoto.style.transform="scale(1.08)";

    },500);

});


/*==================================================
        PART 3B END
==================================================*/

/*==================================================
        PART 3C
        TYPING + HEARTS + SPARKLES
==================================================*/


/*------------------------------------------
        MESSAGE
------------------------------------------*/

const message = `

Years passed...

But destiny had another plan.

One simple video call
became one of the most beautiful
memories of my life.

I still remember
how happy I was
to finally see your smile.

Distance suddenly
didn't feel so far anymore.

Thank you for
answering that call...

Happy Birthday
Madam Jee ❤️

`;


/*------------------------------------------
        TYPE WRITER
------------------------------------------*/

const typingBox =
document.getElementById("typingText");

let typingIndex = 0;

function typeMessage(){

    typingBox.innerHTML="";

    typingIndex=0;

    typeNext();

}

function typeNext(){

    if(typingIndex < message.length){

    typingBox.innerHTML += message.charAt(typingIndex);

    typingIndex++;

    setTimeout(typeNext,38);

}
else{

    continueBtn.style.opacity = "1";
    continueBtn.style.pointerEvents = "auto";
    continueBtn.style.transform = "translateX(-50%) translateY(0)";

}

}


/*------------------------------------------
        HEARTS
------------------------------------------*/

const heartsContainer =
document.getElementById("hearts");

function createHeart(){

    const heart =
    document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=
    Math.random()*100+"vw";

    heart.style.fontSize=
    (18+Math.random()*22)+"px";

    heart.style.animationDuration=
    (4+Math.random()*4)+"s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

let heartInterval;

function startHearts(){

    heartInterval=

    setInterval(createHeart,350);

}

function stopHearts(){

    clearInterval(heartInterval);

}


/*------------------------------------------
        SPARKLES
------------------------------------------*/

function createSparkle(){

    const sparkle=
    document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=

    Math.random()*100+"vw";

    sparkle.style.top=

    Math.random()*100+"vh";

    sparkle.style.animationDuration=

    (1+Math.random()*2)+"s";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },2500);

}

let sparkleInterval;

function startSparkles(){

    sparkleInterval=

    setInterval(createSparkle,500);

}

function stopSparkles(){

    clearInterval(sparkleInterval);

}


/*------------------------------------------
        MUSIC FADE
------------------------------------------*/

function fadeMusic(){

    bgMusic.volume=0;

    bgMusic.play();

    let volume=0;

    const fade=

    setInterval(()=>{

        volume+=0.05;

        if(volume>=0.35){

            volume=0.35;

            clearInterval(fade);

        }

        bgMusic.volume=volume;

    },300);

}


/*------------------------------------------
        START EFFECTS
------------------------------------------*/

function startMemoryEffects(){

    fadeMusic();

    startHearts();

    startSparkles();

}


/*------------------------------------------
        STOP EFFECTS
------------------------------------------*/

function stopMemoryEffects(){

    stopHearts();

    stopSparkles();

}


/*------------------------------------------
        SMALL PHOTO EFFECT
------------------------------------------*/

const photo=

document.querySelector(".memory-photo");

photo.addEventListener("mousemove",(e)=>{

    const x=e.offsetX/photo.clientWidth;

    const y=e.offsetY/photo.clientHeight;

    photo.style.transform=

    `scale(1.08)
     rotateY(${(x-.5)*6}deg)
     rotateX(${(.5-y)*6}deg)`;

});

photo.addEventListener("mouseleave",()=>{

    photo.style.transform="scale(1.05)";

});


/*==================================================
        PART 3C END
==================================================*/

/*==================================================
        PART 3D
        FINAL CELEBRATION
==================================================*/


/*------------------------------------------
        CELEBRATION
------------------------------------------*/

function createCelebration(){

    stopMemoryEffects();

    launchConfetti();

    birthdayTyping();

}


/*------------------------------------------
        FINAL MESSAGE
------------------------------------------*/

const birthdayMessage=

`May your smile always shine as beautifully
as it did on our very first video call.

Thank you for becoming one of the most
beautiful chapters of my life.

Happy Birthday Madam Jee ❤️`;

function birthdayTyping(){

    const para=

    finalScreen.querySelector("p");

    para.innerHTML="";

    let i=0;

    const typing=setInterval(()=>{

        para.innerHTML+=birthdayMessage.charAt(i);

        i++;

        if(i>=birthdayMessage.length){

            clearInterval(typing);

        }

    },35);

}



/*------------------------------------------
        CONFETTI
------------------------------------------*/

const canvas=document.getElementById("confetti");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

const confetti=[];

for(let i=0;i<180;i++){

    confetti.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height-canvas.height,

        r:Math.random()*8+4,

        dx:(Math.random()-.5)*3,

        dy:Math.random()*4+2,

        color:`hsl(${Math.random()*360},90%,65%)`

    });

}

function drawConfetti(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    confetti.forEach(c=>{

        ctx.beginPath();

        ctx.fillStyle=c.color;

        ctx.arc(c.x,c.y,c.r,0,Math.PI*2);

        ctx.fill();

        c.x+=c.dx;

        c.y+=c.dy;

        if(c.y>canvas.height){

            c.y=-20;

            c.x=Math.random()*canvas.width;

        }

    });

}

let confettiAnimation;

function launchConfetti(){

    confettiAnimation=

    setInterval(drawConfetti,16);

}



/*------------------------------------------
        WINDOW RESIZE
------------------------------------------*/

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

});



/*------------------------------------------
        SECRET SURPRISE
------------------------------------------*/

let tap=0;

document.querySelector(".memory-photo")

.addEventListener("dblclick",()=>{

    tap++;

    if(tap>=1){

        alert(

`❤️ Secret Memory ❤️

I still remember every second
of this video call.

It will always be one of
my favourite memories.`

        );

    }

});



/*------------------------------------------
        CONTINUE BUTTON EFFECT
------------------------------------------*/

continueBtn.addEventListener("mouseenter",()=>{

    continueBtn.style.boxShadow=

    "0 0 30px rgba(255,80,140,.6)";

});

continueBtn.addEventListener("mouseleave",()=>{

    continueBtn.style.boxShadow="";

});



/*------------------------------------------
        AUTO START HEARTS
------------------------------------------*/

window.addEventListener("load",()=>{

    setTimeout(()=>{

        createHeart();

    },4000);

});



/*------------------------------------------
        END
------------------------------------------*/

console.log(

"%cMade with ❤️ for Madam Jee",

"font-size:20px;color:#ff4081;font-weight:bold;"

);