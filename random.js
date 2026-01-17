var box = document.querySelector('#box');
var btn = document.querySelector('button');
var main=document.querySelector('main');
var arr=[{team:'MI',primary:'BLUE', secondary:'gold',fullname:'MUMBAI INDIANS',leader:'HARDIK PANDYA'},{team:'CSK',primary:'yellow', secondary:'Blue',fullname:'Chnneai superkings',leader:'Ruturaj Gaikwad'},{team:'RCB',primary:'red', secondary:'black',fullname:'Royal challengers bengalurur',leader: 'virat kholi'},{team:'Dc',primary:'blue', secondary:'red',fullname:'Delhi Capitals',leader: 'Axar patel'},{team:'RR',primary:'pink', secondary:'blue',fullname:'Rajasthan royals',leader: 'Sanju Samthann'},{team:'PK',primary:'red', secondary:'silver',fullname:'punjab Kings',leader: 'Shikhar Dhawan'}]
btn.addEventListener('click', function(){
      var a = Math.floor(Math.random()*256);
      var b = Math.floor(Math.random()*256);
      var c= Math.floor(Math.random()*256);
      box.style.backgroundColor=`rgb(${a},${b},${c})`;
      var d = Math.floor(Math.random()*arr.length);
    box.innerHTML=
    `<h2>${arr[d].team}</h2> 
    <p>${arr[d].fullname}</p>
    <p>${arr[d].leader}</p>`;
    document.body.style.background =`linear-gradient(135deg, ${arr[d].primary}, ${arr[d].secondary})`;


}) 

