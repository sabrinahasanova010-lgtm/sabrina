let p = document.getElementById("demo");
console.log(p.innerText);


let btn = document.getElementById("btn");
btn.addEventListener("click",function(){
    for (let i=0; i<10; i++)
console.log(i);
})

let hoverBtn = document.getElementById('hoverBtn')

hoverBtn.addEventListener('mouseover',function(){
    hoverBtn.style.backgroundColor = 'lightgreen'
    hoverBtn.innerText = 'Sichqon ustida!'
})

hoverBtn.addEventListener('mouseover',function(){
    hoverBtn.style.backgroundColor ='pink'
    hoverBtn.innerText= 'Ustiga keliing'
})

let nameInput = document.getElementById('nameInput')
let prewiev = document.getElementById('prewiev')

nameInput.addEventListener('input',function(){
    prewiev.innerText = 'Salom,' + nameInput.value
})

// amaliy topshiriq 
function addListItem() {
    let list = document.getElementById("myList");
    let li = document.createElement("li");
    li.textContent = "yangi element";
    list.appendChild(li);
}

// 2 misol
function checkNumber(){
    let num = document.getElementById("numberinput").value;
    let result = document.getElementById("result");
    if (num === ""){
        result.textContent = "Avval son kiriting!"
        return;
    }
    if (num % 2===0){
        result.textContent = "Bu son Juft.";
    }else{
        result.textContent = "Bu son toq"
    }
}

// 3 misol

function changeBg(color){
    document.body.style.backgroundColor = color;
}

// 4 misol

document.getElementById("textInput").addEventListener("input", function() {
    
    document.getElementById("liveText").textContent = this.value;
});





