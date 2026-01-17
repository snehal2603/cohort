var a=0;
var button = document.querySelector('#inc');
var h2=document.querySelector('h2');
button.addEventListener('click', function(){
    a++;
    h2.innerHTML=a;
    console.log(a);
});
var button = document.querySelector('#decrease');
var h2=document.querySelector('h2');
button.addEventListener('click', function(){
    a--;
    h2.innerHTML=a;
    console.log(a);
});
