
//Api key = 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
const apikey = "YOUR API KEY";
document.addEventListener("DOMContentLoaded",()=>{
    const send = document.getElementById("send");
    const beginingContainer = document.getElementById("begining-container");
    let removedBeginingContainer = false;
    const chatContainer = document.getElementById("chat-container");
    const theme = document.getElementById("theme");
    const del = document.getElementById("delete");
    theme.addEventListener("click",()=>{
        document.querySelector("body").classList.toggle("light-mode");
    });


    
    send.addEventListener("click",()=>{
        const msgContainer = document.querySelector(".input-bar");
        console.log(msgContainer.value);
        const msg = msgContainer.value;
        msgContainer.value = '';
        if(msg.length != 0){
            if(!removedBeginingContainer){
                beginingContainer.remove();
                removedBeginingContainer = true;
                chatContainer.classList.remove('css1');
                chatContainer.classList.add('css2');
            }
            displayOutgoingMsg(msg);
        }
    });

    function displayOutgoingMsg(msg){
        console.log(msg);
        const outgoingtMsg = document.createElement("div");
        outgoingtMsg.classList.add("outgoing-msg");
        const imageContainer = document.createElement("div");
        imageContainer.classList.add("profile-img-container");
        const image = document.createElement("img");
        image.classList.add("profile-img");
        image.setAttribute("src","user.jpg");

        const msgDiv = document.createElement("div");
        msgDiv.classList.add("msg");
        const p = document.createElement("p");
        p.textContent = msg;
        msgDiv.appendChild(p);
        imageContainer.appendChild(image);
        outgoingtMsg.appendChild(imageContainer);
        outgoingtMsg.appendChild(msgDiv);
        chatContainer.appendChild(outgoingtMsg);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        displayIncomingMsg(msg);
    }

    function displayIncomingMsg(msg){
        const incomingMsg = document.createElement("div");
        incomingMsg.classList.add("incoming-msg");
        const imageContainer = document.createElement("div");
        imageContainer.classList.add("profile-img-container");
        const image = document.createElement("img");
        image.classList.add("profile-img");
        image.setAttribute("src","chatbot.jpg");
        imageContainer.appendChild(image);
        incomingMsg.appendChild(imageContainer);

        const loader = document.createElement("div");
        loader.setAttribute("id","loader4");
        const cir1 = document.createElement("div");
        const cir2 = document.createElement("div");
        const cir3 = document.createElement("div");

        cir1.setAttribute("id","circle1");
        cir2.setAttribute("id","circle2");
        cir3.setAttribute("id","circle3");
        loader.appendChild(cir1);
        loader.appendChild(cir2);
        loader.appendChild(cir3);
        incomingMsg.appendChild(loader);
        chatContainer.appendChild(incomingMsg);
        
        fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${apikey}`,
              "HTTP-Referer": "<YOUR_SITE_URL>", // Optional. Site URL for rankings on openrouter.ai.
              "X-Title": "<YOUR_SITE_NAME>", // Optional. Site title for rankings on openrouter.ai.
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              "model": "deepseek/deepseek-r1:free",
              "messages": [
                {
                  "role": "user",
                  "content": msg
                }
              ]
            })
        }).then(resolve => resolve.json(),reject=>reject)
        .then(data=>{
            let output = data.choices?.[0]?.message?.content;
            console.log(output);
            loader.remove();
            const msgDiv = document.createElement("div");
            msgDiv.classList.add("msg");
            const p = document.createElement("p");
            p.innerHTML = output
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")  // bold text
            .replace(/\n-/g, "<br>•")                          // bullets
            .replace(/\n/g, "<br>");                           // newlines

            msgDiv.appendChild(p);
            incomingMsg.appendChild(msgDiv);
            const span = document.createElement("span");
            span.setAttribute("id","clipboard");
            span.classList.add("material-symbols-outlined");
            span.innerHTML="content_copy";
            span.addEventListener("click",()=>{
                const item = p.textContent;
                navigator.clipboard.writeText(item);
                span.innerHTML = "done";
                setTimeout(()=>{
                    span.innerHTML = "content_copy";
                },1000);
            });
            incomingMsg.appendChild(span);
            chatContainer.scrollTop = chatContainer.scrollHeight;
        },()=>{
            console.log("error");
        });
    }

    del.addEventListener("click",()=>{
        window.location.reload();
    });
});