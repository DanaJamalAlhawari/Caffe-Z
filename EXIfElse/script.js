
// EX1//////////////////////////////


let username = prompt("welcome to Caffe Z  enter your name please");
alert ( "hello "+  username + " we are happy to serve you")






let gender = prompt("please tell us you gender: male or female ") .toLowerCase();

if( gender==="male"){
alert("welcome Mr "+ username+" to our caffe" );
}
else if(gender==="female"){
alert("welcome Ms "+ username+" to our caffe" );
}
else{
  alert  ("welcom to our caffe");
}

let typeofdrink = prompt( "What type of drink would you prefer us to serve, Hot or Cold?").toLowerCase();

if( typeofdrink==="hot")
    {
   alert ("your drink will be Hot") ;
}

else if(typeofdrink==="cold")
{
    alert ("your drink will be Cold");
}
// else 
//     {
//     alert("please rewrite your answer , Hot or Cold " );
    
// }
let order=prompt("please write your order");
alert("your "+order+ " is getting prepared");

console.log(username,order);






