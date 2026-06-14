const photoWorld = document.getElementById("photoWorld");

const photos = [];

// 20 photos × 2 repeats
for(let i = 1; i <= 20; i++){

    photos.push(`/static/images/final${i}.jpg`);
    photos.push(`/static/images/final${i}.jpg`);
    photos.push(`/static/images/final${i}.jpg`);
    photos.push(`/static/images/final${i}.jpg`);

}

let lastPhoto = "";
const usedPositions = [];

function createPhoto(){

    if(photos.length === 0) return;

    let index;
    let selected;

    do{
        index = Math.floor(Math.random() * photos.length);
        selected = photos[index];
    }
    while(selected === lastPhoto && photos.length > 1);

    lastPhoto = selected;

    photos.splice(index,1);

    const img = document.createElement("img");
    img.src = selected;
    img.className = "floating-photo";

    let x, y;
    let valid = false;

    while(!valid){

        x = Math.random() * 94;
        y = Math.random() * 90;

        // center bubble area avoid
        if(
            x > 30 && x < 70 &&
            y > 30 && y < 70
        ){
            continue;
        }

        valid = true;

        for(let p of usedPositions){

            let dx = Math.abs(x - p.x);
            let dy = Math.abs(y - p.y);

            if(dx < 5 && dy < 5){
                valid = false;
                break;
            }
        }
    }

    usedPositions.push({x,y});

    img.style.left = x + "vw";
    img.style.top = y + "vh";

    photoWorld.appendChild(img);
}

let interval = setInterval(() => {

    createPhoto();

    if(photos.length === 0){
        clearInterval(interval);
    }

}, 250);