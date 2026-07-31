/* =====================================
   Fiiii Love Website - JavaScript
   Interactive animations + effects
===================================== */



// ---------- Screen Controller ----------


const screens = {

    loading: document.getElementById("loadingScreen"),
    landing: document.getElementById("landing"),
    questions: document.getElementById("questions"),
    verification: document.getElementById("verification"),
    letter: document.getElementById("letter"),
    envelope: document.getElementById("envelopeSection"),
    final: document.getElementById("final")

};



function showScreen(screen){

    Object.values(screens).forEach(s => {

        s.classList.add("hidden");
        s.classList.remove("active");

    });


    screens[screen].classList.remove("hidden");

    screens[screen].classList.add("active");

}





// ---------- Loading ----------


window.onload = () => {


    setTimeout(()=>{

        showScreen("landing");

    },3000);


};








// ---------- Floating Hearts ----------


function createHeart(){


    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML=["❤️","💗","💖","💕","💘"]
    [Math.floor(Math.random()*5)];


    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=
    (15+Math.random()*30)+"px";


    heart.style.animationDuration=
    (4+Math.random()*6)+"s";


    document
    .querySelector(".hearts")
    .appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },10000);


}


setInterval(createHeart,300);







// ---------- Start Button ----------


document
.getElementById("startBtn")
.onclick=()=>{

    showScreen("questions");

};









// ---------- Questions ----------



const questions=[

"Are you the cutest girl in the whole universe?",

"Do you know how much Rayyan loves you?",

"Who is Rayyan's favourite person?",

"Should Rayyan spoil you even more?",

"Are you the best girlfriend ever?"

];



let questionIndex=0;


const questionText=
document.getElementById("questionText");


const yesBtn=
document.getElementById("yesBtn");


const noBtn=
document.getElementById("noBtn");


const questionNumber=
document.getElementById("currentQuestion");



let yesScale=1;



function nextQuestion(){


    questionIndex++;


    if(questionIndex>=questions.length){

        startVerification();

        return;

    }



    questionText.innerText=
    questions[questionIndex];


    questionNumber.innerText=
    questionIndex+1;



    yesScale+=0.15;

    yesBtn.style.transform=
    `scale(${yesScale})`;

}




yesBtn.onclick=()=>{

    nextQuestion();

};





// ---------- Evil NO Button ----------


function moveNoButton(){


    noBtn.style.left=
    Math.random()*120-60+"px";


    noBtn.style.top=
    Math.random()*80-40+"px";



    noBtn.style.transform=
    `rotate(${Math.random()*360}deg)
     scale(${0.5+Math.random()*0.5})`;



}



noBtn.onmouseover=moveNoButton;

noBtn.onclick=moveNoButton;









// ---------- Verification ----------



function startVerification(){


    showScreen("verification");


    const card=
    document.querySelector(".verification-card");


    setTimeout(()=>{

        card.classList.add("show");


    },300);



    setTimeout(()=>{


        showScreen("letter");

        startLetter();



    },6000);


}









// ---------- Typewriter Letter ----------


const letterText=`

Happy Girlfriend's Day, Fiiii ❤️


You are the best thing that has ever happened to me.


You're everything I've ever dreamed of.


I love you.


I always will.


And I will never...


EVER...


EVERRR...


EVERRRRRR...


Stop loving you. ❤️


Thank you for choosing me.


Thank you for loving me.


Thank you for being you.

`;




function startLetter(){


    const box=
    document.getElementById("typewriterText");


    let i=0;


    function type(){


        if(i<letterText.length){


            box.innerHTML+=letterText.charAt(i);

            i++;

            setTimeout(type,45);


        }

        else{


            setTimeout(()=>{

                showScreen("envelope");

            },3000);


        }


    }


    type();


}









// ---------- Envelope ----------


const envelope=
document.getElementById("envelope");


const secret=
document.getElementById("secretMessage");



envelope.onclick=()=>{


    envelope.classList.add("open");


    setTimeout(()=>{

        secret.classList.add("show");


    },800);



    setTimeout(()=>{

        showScreen("final");


    },6000);


};









// ---------- Final Celebration ----------



document
.querySelectorAll(".love-btn")
.forEach(btn=>{


    btn.onclick=()=>{


        document
        .getElementById("finalMessage")
        .classList.remove("hidden");



        fireworks();


        confetti();


    };


});









// ---------- Confetti ----------



function confetti(){



    for(let i=0;i<150;i++){


        let piece=
        document.createElement("div");


        piece.className="confetti";


        piece.style.left=
        Math.random()*100+"%";


        piece.style.background=
        randomColor();



        piece.style.animationDuration=
        (2+Math.random()*3)+"s";


        document
        .getElementById("confettiContainer")
        .appendChild(piece);



        setTimeout(()=>{

            piece.remove();

        },5000);


    }


}








// ---------- Fireworks ----------



function fireworks(){


    for(let i=0;i<15;i++){


        setTimeout(()=>{


            let fire=
            document.createElement("div");


            fire.className="firework";


            fire.style.left=
            Math.random()*100+"%";


            fire.style.top=
            Math.random()*70+"%";


            fire.style.background=
            randomColor();



            document
            .getElementById("fireworksContainer")
            .appendChild(fire);



            setTimeout(()=>{

                fire.remove();

            },1000);



        },i*150);



    }


}







function randomColor(){

    const colors=[

        "#ff005d",
        "#ff7eb3",
        "#ffffff",
        "#ffd700",
        "#ff4081"

    ];


    return colors[
    Math.floor(Math.random()*colors.length)
    ];

}