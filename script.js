let input = document.getElementById("inputBox");
let button = document.querySelectorAll("button");
let AC = document.querySelector(".AC");
let DEL = document.querySelector(".DEL");
let Equal = document.querySelector(".Equal");




let string = ""
let arr = Array.from(button);
arr.forEach(button => {
    button.addEventListener('click',(e)=>{
        gsap.to(button, {scale: 0.9, duration: 0.1, onComplete: () => {
            gsap.to(button, {scale: 1, duration: 0.1});
        }});
       if(e.target.innerHTML == "="){
        string = eval(string);
        input.value = string;
       } else if(e.target.innerHTML == "DEL"){
         string = string.slice(0,-1)
         input.value = string;
        }else{

            string += e.target.innerHTML;
            input.value = string;
        }
    AC.addEventListener('click', ()=>{
        input.value = "";
        string = "";
    })
    
    
})
    button.addEventListener('mouseenter', () => {
        gsap.to(button, {scale: 1.1, duration: 0.1});
    });
    button.addEventListener('mouseleave', () => {
        gsap.to(button, {scale: 1, duration: 0.1});
    });
})


