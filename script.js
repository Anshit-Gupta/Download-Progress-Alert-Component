let bar= document.querySelector("#red");
let counter=document.querySelector("#precentage")
let count=0;
let down=document.querySelector("h2");

setTimeout(function(){
  document.querySelector("#alert").style.display="none";
},3050)

let interval=setInterval(function()
{ if(count<=99)
  {
      count++;
      bar.style.width=`${count}%`;
      counter.textContent=`${count}%`;
   }
   else{
    clearInterval(interval);
    down.textContent="downloded";
   }

},30)