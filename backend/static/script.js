const inputMessage = document.getElementById("inputMessage");
const sendButton = document.getElementById("sendButton");
const chatbox = document.getElementById("chatbox");



async function sendMessage() {
    const message= inputMessage.value.trim();

    if(!message){
        return;
    }

    appendMessage(message,"user");
    inputMessage.value="";
    
    sendButton.disabled = true; // disable send button while waiting for response

    try{
        const response = await fetch("/chat",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"},
            body:JSON.stringify({message})
        })
        if(!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        // data.reply
        appendMessage(data.reply,"bot");
        
    } catch (error){
        appendMessage("Error: Could not retrieve response from server.","bot");
}
    finally{
        sendButton.disabled = false; // re-enable send button
        inputMessage.focus(); // focus back to input field
    }
}
// append message function to add new messages to chatbox ,seperate css for user and bot messages
                    // sender:user|bot
function appendMessage(text,sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);

    const textBubble = document.createElement("span");
    textBubble.classList.add("text-bubble");
    textBubble.innerText = text;


    // if sender is bot we have to add logo image before text bubble
    if(sender=="bot"){
        const iconImg = document.createElement("img");
        iconImg.src = "/static/logo.jpg";
        iconImg.alt = "logo";
        iconImg.classList.add("bot-chat-logo");
        msgDiv.appendChild(iconImg);
    }
    msgDiv.appendChild(textBubble);
    chatbox.appendChild(msgDiv);

    // if we have many messages automatically scroll to the bottom
    chatbox.scrollTop = chatbox.scrollHeight;
}
    
// Event listener for send button
sendButton.addEventListener("click", sendMessage);

// Event listener for Enter key press in input field
inputMessage.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }

});