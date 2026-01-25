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

