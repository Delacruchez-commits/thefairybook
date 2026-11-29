function login(){
    document.querySelector(".login").innerHTML = `
     <div class="loginbox">
            <button class="close" onclick="closeLogin()">X</button>
            <h3>Login The Fairy Tails</h3>

            <form onsubmit="checkLogin(event)">
                <input type="text" id="username" placeholder="Enter username" required>
                <input type="password" id="password" placeholder="Enter password" required>
                <button type="submit">Log in</button>
            </form>

            <p id="message"></p>
        </div>
    `;
}
function checkLogin(){
    

    let username = document.querySelector("#username").value;
    let password = document.querySelector("#password").value;

    if(username === "admin" && password === "1234"){
        document.querySelector("#message").textContent = "Login successful! ";
        document.querySelector("#message").style.color = "green";
    }else{
        document.querySelector("#message").textContent = "Invalid username or password!";
        document.querySelector("#message").style.color = "red";
    }
}

function closeLogin(){
    document.querySelector(".login").innerHTML = "";
}