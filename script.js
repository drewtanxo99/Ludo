

let image= document.querySelector("#dice")



image.addEventListener("click",()=>{
    let b = Math.random()*6;
    c=Math.ceil(b)
    console.log(c)
    
    // if(c==2){
    //     image.setAttribute('src','./ludo/dice2.png')
    // }else if(c==3){
    //     image.setAttribute('src','./ludo/dice3.png')
    // }else if (c==4){
    //      image.setAttribute('src','./ludo/dice4.png')
    // }else if (c==5){
    //      image.setAttribute('src','./ludo/dice5.png')
    // }else if (c==6){
    //      image.setAttribute('src','./ludo/dice6.png')
    // }else{
    //      image.setAttribute('src','./ludo/dice1.png')
    // }

    image.setAttribute('src','./ludo/dice'+c+'.png');
})

