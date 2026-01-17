var btn=document.querySelector('button');
var h2= document.querySelector('h2');
var inner=document.querySelector('.inner');
var grow=0;
btn.addEventListener('click',function(){
     btn.style.pointerEvents='none';
     var num =50+ Math.floor(Math.random()*50)

    var int = setInterval(()=>{
            grow++;
            h2.innerHTML = grow + '%';
            inner.style.width = grow+'%';
    },num)

    setTimeout(()=>{
           clearInterval(int);
           btn.innerHTML='downloaded';
           btn.style.opacity= '0.5';
           console.log("downloaded in ", num/10,'seconds');
            
    },num*100)
    
    
})