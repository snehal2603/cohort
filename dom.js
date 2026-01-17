var img = document.querySelector('img');
var span = document.querySelector('h2 span');
var body = document.querySelector('body');

img.addEventListener('mouseenter', function () {
    span.innerHTML = 'click the nice pics';
    body.style.background = 'linear-gradient(black, red)';
});

img.addEventListener('mouseleave', function () {
    span.innerHTML = 'WOW';
    body.style.background = 'black'; // or any color you want
    
});
