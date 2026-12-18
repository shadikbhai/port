document.querySelectorAll('.contact button').forEach(function(b){b.addEventListener('click',function(){
var s=b.previousElementSibling;
function sel(){var r=document.createRange();r.selectNodeContents(s);var x=getSelection();x.removeAllRanges();x.addRange(r);b.textContent='Selected'}
try{navigator.clipboard.writeText(s.textContent).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)},sel)}catch(e){sel()}
})});
