let ID;
let x;
let charAtIndex1;
let charAtIndex2;
let charAtIndex3;
let charAtIndex4;
let charAtIndex5;
let charAtIndex6;

document.getElementById("submitButton").onclick = function(){
    ID = document.getElementById("textBox").value;
    console.log(ID);
    charAtIndex1 = ID.at(0);
    charAtIndex2 = ID.at(1) + ID.at(2);
    charAtIndex3 = ID.at(3) + ID.at(4);
    charAtIndex4 = ID.at(5) + ID.at(6);
    charAtIndex5 = ID.at(8);

    if(charAtIndex1 == `3`){
        document.write(`Year : `);
        document.write(`20`);
        x = `20`;
        
    }
    else if(charAtIndex1 == `2`){
        document.write(`19`);
        x = `19`;
    }
    document.write(charAtIndex2);
    document.write("<br>");

    document.write(`Month : `);
    document.write(charAtIndex3);
    document.write("<br>");

    
    document.write(`Day : `);
    document.write(charAtIndex4);
    document.write("<br>");

    
    document.write(`DOT : `);
    document.write(x+charAtIndex2+`\\`+charAtIndex3+`\\`+charAtIndex4);
    document.write("<br>");

    if(charAtIndex5==`1`){
        document.writeln(`Cairo`);
    }
    
    else if(charAtIndex5==`2`){
        document.writeln(`Giza`);
    }
    
    else{
        document.writeln(`not in the system`);
    }
    document.write();
}