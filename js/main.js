let btn = document.getElementById('btn')

window.onscroll=function(){
    if(scrollY  >= 400){
        btn.style.display = 'block'
    }else {
        btn.style.display = 'none'
    }
}

btn.onclick = function (){
    scroll({
        left:0,
        top:0,
        behavior:'smooth'
    })
}



if (localStorage.length >0) {

        document.body.style.background = localStorage.Color

}
function setColor (Color) {
    localStorage.setItem('color',Color)
    document.body.style.background = Color
}