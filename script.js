var mailBox = document.getElementById("mail");
var pwdBox = document.getElementById("pwd");
var err1 = document.getElementById("err1");
var err2 = document.getElementById("err2");
var okText = document.getElementById("okText");
var myForm = document.getElementById("myForm");

var mFlag = false;
var pFlag = false;

function showGreen() {
    if (mFlag == true && pFlag == true) {
        okText.innerText = "All good to go!";
    } else {
        okText.innerText = "";
    }
}

function checkMail() {
    var text = mailBox.value;
    if (text.length > 3 && text.indexOf("@") != -1 && text.indexOf(".") != -1) {
        err1.style.display = "none";
        mFlag = true;
    } else {
        err1.style.display = "block";
        mFlag = false;
    }
    showGreen();
}
