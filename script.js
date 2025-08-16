const imgs=document.querySelectorAll('.headers ul img');
const prev_but=document.querySelector('.control-prev');
const next_but=document.querySelector('.control-next');
let n=0;
function changeslide(){
    for(let i=0;i<imgs.length;i++){
        imgs[i].style.display='none';
    }
    imgs[n].style.display='block';
}
changeslide();
prev_but.addEventListener('click',(e)=>{
    if(n!=0){
        n--;
    }
    else{
        n=imgs.length-1;
    }
    changeslide();
})
next_but.addEventListener('click',(e)=>{
    if(n<imgs.length-1){
        n++;
    }
    else{
        n=0;}
    changeslide();
})
const scroll=document.querySelectorAll('.products');
for(const item of scroll){
    item.addEventListener('wheel',(evt)=>{
        evt.preventDefault();
        item.scrollLeft+=evt.deltaY*2;
    })
}