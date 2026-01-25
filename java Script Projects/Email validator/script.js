let result = {

    "tag": "",
    "free": true,
    "role": false,
    "user": "akshaykumar",
    "email": "akshaykumar@gmail.com",
    "score": 0.64,
    "state": "deliverable",
    "domain": "gmail.com",
    "reason": "valid_mailbox",
    "mx_found": true,
    "catch_all": null,
    "disposable": false,
    "smtp_check": true,
    "did_you_mean": "",
    "format_valid": true

};

document.getElementById("submitBtn").addEventListener("click", async(e) => {
    e.preventDefault()
    console.log("clicked")
    resultCont.innerHTML= `<img class="load" width="50px" src="loading.svg" alt="">
`
    let key = "ema_live_X1CZEGcpmPD1cbB7ZtWbRTR3QemkYR6QP4Y74aGV"

    let email = document.getElementById("email").value;
    

    let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`
    let res= await fetch(url)
    let result=await res.json()
    let str = ``
    for (let key of Object.keys(result)) {
        if(result[key]!=="" && result[key]!==" "){
        str += `<div>${key}:${result[key]}</div>`
        }

    }
    console.log(str);
    document.getElementById("resultCont").innerHTML = str;

})



