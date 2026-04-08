let numButtonClicks = 0;
function buttonClicked(){
    alert("i am bello ali kumo a website designer");
    numButtonClicks = numButtonClicks + 1;
    document.getElementById("mainDiv").textContent =
        "Button Clicked times: " + numButtonClicks;
