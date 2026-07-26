const verifyForm =
document.getElementById("verifyForm");

if(verifyForm){

verifyForm.addEventListener(
"submit",

async function(e){

e.preventDefault();

const rollNumber =
document.getElementById("verifyRoll").value;

try {

const response =
await fetch(
"http://localhost:5000/verify",
{

method: "POST",

headers: {
"Content-Type":
"application/json"
},

body: JSON.stringify({
rollNumber: rollNumber
})

}

);

const result =
await response.json();

if(result.success){

alert(
"Certificate Verified Successfully"
);

console.log(result.data);

} else {

alert(
"Certificate Not Found"
);

}

} catch(error){

console.log(error);

alert(
"Verification Failed"
);

}

}

);

}