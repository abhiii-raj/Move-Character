let inp = document.querySelector("input");

inp.addEventListener("keydown", function(event){
    if(event.key == "ArrowUp"){
        console.log("Character is moving up.");
    }
    else if(event.key == "ArrowDown"){
        console.log("Character is moving down.");
    }
    else if(event.key == "ArrowLeft"){
        console.log("Character is moving left.");
    }else{
        console.log("Character is moving right");
    }
});