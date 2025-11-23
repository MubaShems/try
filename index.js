for (var i=0; i<document.querySelector(".drum").clientHeight; i++){
    document.querySelectorAll(".drum")[i].addEventListener("click", function() {
var buttonPressed = this.textContent;
  playAudio(buttonPressed)
})
document.addEventListener("keypress", function(e){
    playAudio(e.key)
    console.log(e)
})

}
function playAudio(key){
    
switch (key){
 case "M":
    var audio = new Audio("./sounds/crash.mp3");
audio.play()
break;
case "U":
    var audio = new Audio("./sounds/kick-bass.mp3");
audio.play()
break;
case "B":
    var audio = new Audio("./sounds/snare.mp3");
audio.play()
break;
default :
break;
    
}
}
