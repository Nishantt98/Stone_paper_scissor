let userScore = 0;
let compScore = 0;
// let drawScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")
const userscorep = document.querySelector("#user-score")
const compscorep = document.querySelector("#comp-score")
// const drawscorep = document.querySelector("#draw-score")



const drawgame = ()=>{
    console.log("game was draw")
    msg.innerText = "Match is Draw.Try Again"
    msg.style.backgroundColor = "black";

}

const showwinner =(userwin,userchoice,compchoice) =>{
    if(userwin){
        msg.innerText = `You Win. Your ${userchoice} beats ${compchoice}`;
        userScore++;
        userscorep.innerText = userScore
        console.log("Congratulation..You Win")
        msg.style.backgroundColor = "green";
    }
    else{
        msg.innerText = `You Lose. ${compchoice} beats Your ${userchoice}`;
        compScore++;
        compscorep.innerText = compScore
        console.log("Oops..You Lose")
        msg.style.backgroundColor = "red";
    }

    

}

const playgame = (userchoice) =>{
    console.log("user choice=",userchoice)
    //generate computer number
    const compchoice = getcomputerchoice();
    console.log("comp choice = ",compchoice)

    if(userchoice === compchoice)
    {
        drawgame();
        
    }else
    {
        let userwin = true;
        if(userchoice === "Rock")
        {
            userwin = compchoice === "Paper"? false: true;
        }
        else if(userchoice === "Scissors"){
            userchoice = compchoice === "Scissors"?false:true;
        }
        else{
            userwin = compchoice === "Rock"?false:true;
        }
        showwinner(userwin,userchoice,compchoice)
    }
}


const getcomputerchoice = () =>
{
    //rock paper scissors
    const options = ["Rock","Paper","Scissors"]
    const randomid = Math.floor(Math.random()*3)
    return options[randomid]
}
 choices.forEach((choice) =>{
    console.log(choice)
    choice.addEventListener("click",()=>{
        let userchoice = choice.getAttribute("id")
        // console.log(choiceid)
        // console.log("choice was cliked",userchoice)
        playgame(userchoice)
    })
 })