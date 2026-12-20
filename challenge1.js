function challenge1(width, hight){
    let rectangleString = '';

    if(width<=0 || hight<=0){
        return rectangleString;
    }
    for(let i=0; i<width; i++){
        for(let j=0; j<hight; j++){
            rectangleString+='*';
        }
        rectangleString+='\n';
    }
    return rectangleString;
}
console.log(challenge1(3,4));