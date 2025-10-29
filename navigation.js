let kuch = document.querySelector(".kuch");
let fn = function(this){
    this.addClassList(".clickTime");

}

kuch.addEventListener("click",function(){
    addClassList(".clickTime");
    
})