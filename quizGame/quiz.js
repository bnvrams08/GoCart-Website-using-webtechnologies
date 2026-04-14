let questionBook=[
    {
        id:"qa-1",
        question:"What is the full form of Js?",
        options:["Java Selenium","Java Support","Java Selectors","JavaScript"],
        correctAnwser:"JavaScript",
    },
    {
        id:"qa-2",
        question:"What is the full form of DOM?",
        options:["Domain Object Model","Document Object Model","Document Object Manipulation","Design Object Module"],
        correctAnwser:"Document Object Model",
    },
    {
        id:"qa-3",
        question:"What is the full form of BOM?",
        options:["Browser Object Melenium","Box Object Module","Browser Object Module","Browser Oriented Module"],
        correctAnwser:"Browser Object Module",
    },
    {
        id:"qa-4",
        question:"What is the full form of TDZ?",
        options:["Temporary Dead Zone","Temporal Dead Zone","Time Dead Zone","Total Dead Zone"],
        correctAnwser:"Temporal Dead Zone",
    },{
        id:"qa-5",
        question:"What is the full form of ES?",
        options:["Ecma Selenium","Ecma Support","Eca Script","EcmaScript"],
        correctAnwser:"EcmaScript",
    },
];
let questionElement=document.getElementById("question");
let optionElement=document.getElementById("option");
let scoreElement=document.getElementById("score")
let currentQuestion=0;
let score=0;
function displayQuestion(){
    let {id,question,options,correctAnwser}=questionBook[currentQuestion];
    questionElement.textContent=question;
    options=shuffleQuestion([...options])
    options.map((opt,i)=>{
        let btn=document.createElement("button")
        btn.textContent=opt;
        btn.setAttribute("class","optionButtons")
        optionElement.append(btn);
        btn.addEventListener("click",()=>{
            if(opt==correctAnwser){
                btn.style.backgroundColor="green";
            score+=1;}
        else{
            score-=0.25;
        btn.style.backgroundColor="red"}
            // console.log(score);
           
            scoreElement.textContent=`Score:${score}/${questionBook.length}`;
            let allbtn=document.querySelectorAll(".optionButtons");
            allbtn.forEach((b)=>b.disabled=true)
            setTimeout(()=>{
                 nextQuestion();
            },1010) 
        })
    })    
}
displayQuestion()
function nextQuestion(){
    currentQuestion++;
    optionElement.textContent=" ";
    if(currentQuestion==questionBook.length){
        questionElement.textContent="Quiz completed Successfully!!!🥳🥳🥳🥳🥳";
    }
    else{
        displayQuestion();
    }
}
function shuffleQuestion(arr){
 for(let i=arr.length-1;i>0;i--){
    let j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]]
 } 
 return arr; 
}