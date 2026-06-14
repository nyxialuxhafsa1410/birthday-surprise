let percent = document.querySelector(".percent");
let count = 0;

let interval = setInterval(() => {
    count++;
    percent.textContent = count + "%";

    if(count >= 100){
        clearInterval(interval);

        setTimeout(() => {
            window.location.href = "/page4";
        }, 500);
    }
}, 32);