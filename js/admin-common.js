/* ==========================================
   DECODE SSB ADMIN COMMON
========================================== */

/* ==========================================
   BACKEND URL
========================================== */

const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbyGlxkYE0Jits6Aw3yjZe74jUdg-4fY7oz4-vW2LLITzfKQ9wfU-xVAxRQkulRyiTwzGg/exec";
window.addEventListener("pageshow", function(event){

    if(event.persisted){

        window.location.reload();

    }

});
window.addEventListener("pageshow", function(event){

    if(event.persisted){

        window.location.reload();

    }

});


/* ==========================================
   SESSION FUNCTIONS
========================================== */

function getAdminToken(){

    return sessionStorage.getItem(
        "adminToken"
    );

}

function isAdminLoggedIn(){

    return getAdminToken() !== null;

}

async function requireAdminLogin(){

    const token =
    getAdminToken();

    if(!token){

        window.location.replace(
            "login.html"
        );

        return;

    }

    try{

        const response =
        await fetch(

            WEB_APP_URL +

            "?action=validateSession&token=" +

            encodeURIComponent(token)

        );

        const result =
        await response.json();

        if(!result.success){

            sessionStorage.removeItem(
                "adminToken"
            );

            window.location.replace(
                "login.html"
            );

            return;

        }

        startAutoLogout();

    }
    catch(error){

        console.error(error);

        sessionStorage.removeItem(
            "adminToken"
        );

        window.location.replace(
            "login.html"
        );

    }

}

/* ==========================================
   ADMIN POST REQUEST
========================================== */

async function adminPost(data){

    try{

        data.token =
        getAdminToken();

        const response =
        await fetch(

            WEB_APP_URL,

            {

                method:"POST",

                body:JSON.stringify(data)

            }

        );

        const result =
        await response.json();

        if(

            result &&

            result.message === "Unauthorized Access"

        ){

sessionStorage.removeItem(
    "adminToken"
);

            alert(
                "Your session has expired. Please login again."
            );

            window.location.replace(
                "login.html"
            );

            return null;

        }

        return result;

    }
    catch(error){

        console.error(error);

        alert(
            "Unable to connect to the server."
        );

        return null;

    }

}

/* ==========================================
   ADMIN GET REQUEST
========================================== */

async function adminGet(action){

    try{

        const token =
        getAdminToken();

        const response =
        await fetch(

            WEB_APP_URL +

            "?action=" +

            encodeURIComponent(action) +

            "&token=" +

            encodeURIComponent(token)

        );

        const result =
        await response.json();

        if(

            result &&

            result.message === "Unauthorized Access"

        ){

sessionStorage.removeItem(
    "adminToken"
);

            alert(
                "Your session has expired. Please login again."
            );

            window.location.replace(
                "login.html"
            );

            return null;

        }

        return result;

    }
    catch(error){

        console.error(error);

        alert(
            "Unable to connect to the server."
        );

        return null;

    }

}

/* ==========================================
   LOGOUT
========================================== */

function logout(){

sessionStorage.removeItem(
    "adminToken"
);

    window.location.replace(
        "login.html"
    );

}

/* ==========================================
   AUTO LOGOUT
========================================== */

const AUTO_LOGOUT_TIME =
30 * 60 * 1000;

let logoutTimer = null;

function startAutoLogout(){

    resetAutoLogout();

    [

        "click",

        "mousemove",

        "keydown",

        "scroll",

        "touchstart"

    ].forEach(event=>{

        document.addEventListener(

            event,

            resetAutoLogout,

            true

        );

    });

}

function resetAutoLogout(){

    clearTimeout(logoutTimer);

    logoutTimer = setTimeout(()=>{

sessionStorage.removeItem(
    "adminToken"
);

        alert(
            "Session expired. Please login again."
        );

        window.location.replace(
            "login.html"
        );

    },AUTO_LOGOUT_TIME);

}

/* ==========================================
   BUTTON UTILITIES
========================================== */

function startButtonLoading(button,text){

    if(button.dataset.loading==="true"){

        return false;

    }

    button.dataset.loading="true";

    button.dataset.originalText =
    button.innerHTML;

    button.disabled = true;

    button.style.pointerEvents = "none";

    button.innerHTML =
    "⏳ " + text;

    return true;

}

function stopButtonLoading(button){

    button.dataset.loading = "false";

    button.disabled = false;

    button.style.pointerEvents = "auto";

    if(button.dataset.originalText){

        button.innerHTML =
        button.dataset.originalText;

    }

}

function finishButtonLoading(
button,
text,
keepDisabled = true
){

    button.dataset.loading = "false";

    button.innerHTML = "✓ " + text;

    if(keepDisabled){

        button.disabled = true;

    }
    else{

        button.disabled = false;

        button.style.pointerEvents = "auto";

    }

}