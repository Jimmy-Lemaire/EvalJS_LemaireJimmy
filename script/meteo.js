//Le fichier JS pour la partie Météo


//API METEO
const cardMeteo= document.querySelector(".cardMeteo")
const btnCharger=document.getElementById("btnCharger")

const info = document.createElement("div")
info.style.height = "300px";
info.style.width = "200px";
info.style.marginTop = "16px";
info.style.marginBottom = "16px";
info.style.border = "3px,solid,grey";
info.style.paddingTop = "16px";
info.style.paddingLeft = "12px";
info.style.paddingRight = "12px";
info.style.paddingBottom = "24px";

cardMeteo.appendChild(info);
cardMeteo.insertBefore(info, btnCharger);

function addInfo(text){
    info.innerHTML=text
};

function bouton() {
    btnCharger.classList.add("button_cardMeteo")
};

btnCharger.addEventListener("mousedown", function () {
    btnCharger.style.backgroundColor = "rgb(255,128,0)";
});
btnCharger.addEventListener("mouseup", function () {
    btnCharger.style.backgroundColor = "cornflowerblue";
});

btnCharger.addEventListener("click", function () {
    const apiMeteo = async () => {
        return await fetch("https://prevision-meteo.ch/services/json/toulouse")
            .then(response => {
                return response.json()
            });
    }
    apiMeteo().then(json => {
        addInfo(`${json.current_condition.condition}
        ${json.current_condition.tmp}°C
        ${json.fcst_day_0.tmin}°C
        ${json.fcst_day_0.tmax}°C`);
    });
});

