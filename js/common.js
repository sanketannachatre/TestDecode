/* ==========================================
   BACKEND URL
========================================== */

const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbyGlxkYE0Jits6Aw3yjZe74jUdg-4fY7oz4-vW2LLITzfKQ9wfU-xVAxRQkulRyiTwzGg/exec";
function setButtonLoading(button, text) {
    button.disabled = true;
    button.dataset.originalText = button.innerHTML;
    button.innerHTML = "⏳ " + text;
}

function resetButton(button) {
    button.disabled = false;
    button.innerHTML = button.dataset.originalText;
}

function setButtonSuccess(button, text) {
    button.innerHTML = "✓ " + text;
}
/* ==========================================
   BUTTON UTILITIES
========================================== */

function startButtonLoading(button,text){

    if(button.dataset.loading==="true"){

        return false;

    }

    button.dataset.loading="true";

    button.dataset.originalText=
    button.innerHTML;

    button.disabled=true;

    button.style.pointerEvents="none";

    button.innerHTML="⏳ "+text;

    return true;

}

function stopButtonLoading(button){

    button.dataset.loading="false";

    button.disabled=false;

    button.style.pointerEvents="auto";

    button.innerHTML=
    button.dataset.originalText;

}

function finishButtonLoading(button,text){

    button.dataset.loading="false";

    button.disabled=true;

    button.innerHTML="✓ "+text;

}