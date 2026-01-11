
let username = prompt("welcome to Caffe Z  enter your name please");
alert ( "hello "+  username + " we are happy to serve you")

//ex3
function enterGender()
{
    let gender = prompt("please tell us you gender: male or female ") .toLowerCase();
    while(gender !== "male" && gender !== "female")
    {
        alert("wrong enter ! please enter again")
        gender = prompt("please tell us you gender: male or female ") .toLowerCase();
        if( gender==="male"){
            alert("welcome Mr "+ username+" to our caffe" );
        }
        else if(gender==="female"){
            alert("welcome Ms "+ username+" to our caffe" );
        }
    }
    return gender;
}





gender=enterGender();


let typeofdrink = prompt( "What type of drink would you prefer us to serve, Hot or Cold?").toLowerCase();

if( typeofdrink==="hot")
    {
   alert ("your drink will be Hot") ;
}

else if(typeofdrink==="cold")
{
    alert ("your drink will be Cold");
}

let order=prompt("please write your order");
alert("your "+order+ " is getting prepared");

let answers= [username,gender,typeofdrink,order]
for(let i=0; i<answers.length;i++){
    console.log(answers[i])
}
