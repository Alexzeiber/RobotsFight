
/* Codigo CSS Modificado Anterior

#screenMap {
    background-color: rebeccapurple;
    background-image: url("../src/Sprites/Mapas/img.png");
    background-repeat: no-repeat;
    background-size: contain;
    height: 516px;
    width: 432px;
    position: relative;
    text-align: center;
    padding-top: 50px;
    padding-right: 500px;
}


background-image: url("../src/Sprites/Mapas/img.png");


#button1Map1 {
    bottom: 85px;
    left: 85px;
    right: 125px;
}
#button2Map1 {
    top: 60px;
    right: 30px;
}
#button3Map1 {
    top: 60px;
    left: 230px;
}
#button4Map1 {
    bottom: 320px;
    left: 455px;
}
#button5Map1 {
    bottom: 315px;
    left: 575px;
}

#button6Map1 {
    bottom: 150px;
    left: 465px;
}


*/

/* +++++ Set up +++++ */
const LIMITLEVEL = 10
let level = 0;
let scrap = 0
let hp = 1000
let at = 0
let df = 0
let actualMap = 1
let levelHealth = 0;
let levelDefense = 0;
let levelAttack = 0;
let levelSpeed = 0;
let robot;

window.onload = function() {
    ShowScreen("screenPlay")
    //ShowScreen("screenMap")
}
// ----- Set up ----- //


// Mostrar creditos

function showCredits(){
    window.Credits.showModal()
}

function hideCredits(){
    window.Credits.close()
}

/* +++++ Moverse entre pantallas +++++ */
function ShowScreen(divId) {
    let screenPlay = document.getElementById("screenPlay");
    let screenMain = document.getElementById("screenMain");
    let screenSelectPlayers = document.getElementById("screenSelectPlayers");
    let screenMap = document.getElementById("screenMap");
    let screenCombat = document.getElementById("screenCombat");
    let screenWorkshop = document.getElementById("screenWorkshop");

    // Ocultar todo
    screenMain.style.display = "none";
    screenSelectPlayers.style.display = "none";
    screenMap.style.display = "none";
    screenCombat.style.display = "none";
    screenWorkshop.style.display = "none";

    switch(divId){
        // Pagina Inicial
        case "screenPlay":
            screenPlay.style.display = "block";
            let particles = document.getElementById("particles-js");
            particles.style.display = "none";
            break;
        // Ir a Menu
        case "screenMain":
            screenMain.style.display = "block";
            break;
        // Ir al Selector de personajes
        case "screenSelectPlayers":
            screenSelectPlayers.style.display = "block";
            break;
        // Ir al Mapa 1
        case "screenMap":
            screenMap.style.display = "block";
            UpdateMap();
            break;
        // Ir a Combate
        case "screenCombat":
            screenCombat.style.display = "block";
            break;
        // Ir al Taller
        case "screenWorkshop":
            UpdateUpgrades()
            screenWorkshop.style.display = "block";
            break;
    }
}
// ----- Moverse entre pantallas ----- //

/* +++++ Activar o desactivar musica +++++ */
const soundtrack = new Audio("src/Sounds/Soundtrack.mp3");
const buttonsSounds = new Audio("src/Sounds/buttonsSounds.mp3");
const buttonsOverSounds = new Audio("src/Sounds/buttonsOverSounds.mp3");
const overLevels = new Audio("src/Sounds/overLevels.mp3")
const startLevels = new Audio("src/Sounds/startLevels.mp3"); 
const soundsBack = new Audio("src/Sounds/soundsBack.mp3");
const workShop = new Audio("src/Sounds/workShop.mp3");
const gameOver = new Audio("src/Sounds/gameOver.mp3");
const youWin = new Audio("src/Sounds/youWin.mp3");
const attack = new Audio("src/Sounds/attack.mp3");
const defense = new Audio("src/Sounds/defense.mp3");
const specialAttack = new Audio("src/Sounds/specialAttack.mp3");

const buttonsYW = document.querySelectorAll("youWin");
const buttonsGO = document.querySelectorAll("gameOver");
const buttonsWS = document.querySelectorAll("workShop");
const ButtonsOL = document.querySelectorAll("overLevels");
const buttonsSL = document.querySelectorAll("startLevels");
const buttonsBack = document.querySelectorAll("soundsBack");
const buttonsOver = document.querySelectorAll("buttonsOverSounds");
const buttons = document.querySelectorAll("button");

attack.forEach(attack => {
    attack.addEventListener("click", () => {
        audio.play();
    });
});
defense.forEach(defense => {
    defense.addEventListener("click", () => {
        audio.play();
    });
});
atSpecial.forEach(atSpecial => {
    atSpecial.addEventListener("click", () => {
        audio.play();
    });
});


buttonsGO.forEach(buttonsGOBN => {
    buttonsGOBN.addEventListener("click", () => {
        audio.play();
    });
});

buttonsWS.forEach(upgradeAdd => {
    upgradeAdd.addEventListener("click", () => {
        audio.play();
    });
});

ButtonsOL.forEach(mapItems => {
    mapItems.addEventListener("mouseover", () => {
        audio.play();
    });
});


buttonsSL.forEach(mapItems => {
    mapItems.addEventListener("click", () => {
        audio.play();
    });
});

buttonsBack.forEach(buttonBack => {
    buttonBack.addEventListener("click", () => {
        audio.play();
    });
});

buttons.forEach(button => {
    button.addEventListener("click", () => {
        audio.play();
    });
});

buttonsOver.forEach(button => {
    button.addEventListener("mouseover", () => {
        audio.play();
    });
});

function PlayMusic(){
    if(soundtrack.paused){
        soundtrack.loop=true
        soundtrack.play()
    }else{
        soundtrack.pause()
    }
}
// ----- Activar o desactivar musica ----- //

// +++++ Iniciar Juego +++++ //
function playGame(){
    buttonsSounds.play()
    let button = document.getElementById("buttonPlay");
    let screenPlay = document.getElementById("screenPlay");
    button.style.opacity = 0;
    setTimeout(() => {
        ShowScreen("screenMain")
        let particles = document.getElementById("particles-js");
        particles.style.display = "block"
        screenPlay.style.opacity = 0
        PlayMusic()
    },1000)
    setTimeout(() => {
        screenPlay.style.display = "none"
    },1900)
    
    
    /*
    PlayMusic()
    
    
    */
}
// ----- Iniciar Juego ----- //


/* +++++ Seleccion de personajes +++++ */
function SelectRobot(robotSelected){
    robot = robotSelected
    let imagePlayer = document.getElementById("robotPlayer")
    let AnimatePlayer = document.getElementById("AnimatePlayer")
    switch (robotSelected){
        case 'rojo':
                at = 200
                df = 30
                imagePlayer.setAttribute("src", "src/Sprites/Player1Back.png")
                AnimatePlayer.setAttribute("src", "src/Sprites/Animations/Player1Back.gif")
                break
                case 'verde':
                    at = 125
                    df = 120
                    imagePlayer.setAttribute("src", "src/Sprites/Player2Back.png")
                    AnimatePlayer.setAttribute("src", "src/Sprites/Animations/Player2Back.gif")
                break
                case 'azul':
                    at = 80
                    df = 80
                    imagePlayer.setAttribute("src", "src/Sprites/Player3Back.png")
                    AnimatePlayer.setAttribute("src", "src/Sprites/Animations/Player3Back.gif")
            break
    }
    ShowScreen('screenMap')
}
// ----- Seleccion de personajes ----- //

/* +++++ Actualizar mapas +++++ */
function UpdateMap(){
    switch(actualMap){
        case 1:
            // Aca se va a poner todo lo necesario para que los mapas cambien(Estetica)
        break;
    }
}
// ----- Actualizar mapas ----- //

/* +++++ Seleccionar batalla +++++ */
function SelectBattle(numBattle){
    // Escoje el enemigo a enfrentar de acuerdo al parametro que se le pase

    let imageEnemy = document.getElementById("Enemy")
    let AnimateEnemy = document.getElementById("AnimateEnemy");
    level = numBattle
    switch(numBattle){
        case 1:
            imageEnemy.setAttribute("src", "src/Sprites/Enemies/Enemy1.png")
            AnimateEnemy.setAttribute("src", "src/Sprites/Animations/minivillano1.gif")
            playerDamage=50
            a=1
        break;
        case 2:
            imageEnemy.setAttribute("src", "src/Sprites/Enemies/Enemy2.png")
            AnimateEnemy.setAttribute("src", "src/Sprites/Animations/Enemy2.gif")
            playerDamage=100
            e=2
        break;
        case 3:
            imageEnemy.setAttribute("src", "src/Sprites/Enemies/Enemy3.png")
            AnimateEnemy.setAttribute("src", "src/Sprites/Animations/Enemy3.gif")
            playerDamage=150
            i=3
        break;
        case 4:
            imageEnemy.setAttribute("src", "src/Sprites/Enemies/Enemy4.png")
            AnimateEnemy.setAttribute("src", "src/Sprites/Animations/Enemy4.gif")
            playerDamage=200
            o=3
        break;
        case 5:
            imageEnemy.setAttribute("src", "src/Sprites/Enemies/Enemy5.png")
            AnimateEnemy.setAttribute("src", "src/Sprites/Animations/Enemy5.gif")
            playerDamage=250

        
        break;
        case 6:
            imageEnemy.setAttribute("src", "src/Sprites/Enemies/Boss1.png")
            AnimateEnemy.setAttribute("src", "src/Sprites/Animations/Boss1.gif")
            playerDamage=500

        break;
    }
    resetIndicators()
    updateIndicators()
    ShowScreen("screenCombat");
}
// ----- Seleccionar batalla ----- //

/* +++++ Ganar Chatarra +++++ */
function AddScrap(){
    scrap += 1500
    console.log("Chatarra Añadida: " + scrap)
}
/* ----- Ganar Chatarra ----- */

/* +++++ Chequear Precio de Mejora +++++*/
function CalculatePrice(skill){
    return (100 + (skill * 100))
}


function CheckUpgradesPrices(){
    
    let buttonH = document.getElementById('upgradeAddHealth')
    let buttonHDisable = document.getElementById('upgradeAddHealthDisable')
    let buttonD = document.getElementById('upgradeAddDefense')
    let buttonDDisable = document.getElementById('upgradeAddDefenseDisable')
    let buttonA = document.getElementById('upgradeAddAttack')
    let buttonADisable = document.getElementById('upgradeAddAttackDisable')
    // Habilitar botones si hay chatarra suficiente
    console.log("Vida precio: " + CalculatePrice(levelHealth) + "; Chatarra disponible: " + scrap)
    console.log("Ataque precio: " + CalculatePrice(levelHealth) + "; Chatarra disponible: " + scrap)
    console.log("Defensa precio: " + CalculatePrice(levelHealth) + "; Chatarra disponible: " + scrap)

    console.log(scrap < CalculatePrice(levelHealth))
    console.log(scrap < CalculatePrice(levelDefense))
    console.log(scrap < CalculatePrice(levelAttack))
    if(scrap >= CalculatePrice(levelHealth)){
        buttonH.style.display = "block";
        buttonHDisable.style.display = "none";
    }
    else{
        buttonH.style.display = "none";
        buttonHDisable.style.display = "block";
    }

    if(scrap >= CalculatePrice(levelDefense)){
        buttonD.style.display = "block";
        buttonDDisable.style.display = "none";
    }
    else{
        buttonD.style.display = "none";
        buttonDDisable.style.display = "block";
    }

    if(scrap >= CalculatePrice(levelAttack)){
        buttonA.style.display = "block";
        buttonADisable.style.display = "none";
    }
    else{
        buttonA.style.display = "none";
        buttonADisable.style.display = "block";
    }
    
    // Actualizar precio
    let priceHealth = document.getElementById('priceUpgradeHealth')
    let priceDefense = document.getElementById('priceUpgradeDefense')
    let priceAttack = document.getElementById('priceUpgradeAttack')
    
    if(levelHealth < 10){
        priceHealth.innerHTML = "Precio: " + CalculatePrice(levelHealth)
    }
    else{
        priceHealth.innerHTML = "Precio: MAX"
    }

    if(levelDefense < 10){
        priceDefense.innerHTML = "Precio: " + CalculatePrice(levelDefense)
    }
    else{
        priceDefense.innerHTML = "Precio: MAX"
    }
    
    if(levelAttack < 10){
        priceAttack.innerHTML = "Precio: " + CalculatePrice(levelAttack)
    }
    else{
        priceAttack.innerHTML = "Precio: MAX"
    }
}
// ----- Chequear Precio de Mejora -----//

/* +++++ Mejorar +++++ */
function Upgrade(skillToUpdate){
    switch(skillToUpdate){
        case "levelHealth":
            if(levelHealth < LIMITLEVEL){
                scrap -= CalculatePrice(levelHealth)
                levelHealth++;
            }
            if(levelHealth == LIMITLEVEL){
                let button = document.getElementById('upgradeAddHealth')
                button.setAttribute('disabled',true)
            }
            break;
        case "levelDefense":
            if(levelDefense < LIMITLEVEL){
                scrap -= CalculatePrice(levelDefense)
                levelDefense++;
            }
            if(levelDefense == LIMITLEVEL){
                let button = document.getElementById('upgradeAddDefense')
                button.setAttribute('disabled',true)
            }
            break;
        case "levelAttack":
            if(levelAttack < LIMITLEVEL){
                scrap -= CalculatePrice(levelAttack)
                levelAttack++;
            }
            if(levelAttack == LIMITLEVEL){
                let button = document.getElementById('upgradeAddAttack')
                button.setAttribute('disabled',true)
            }
            break;
    }
    console.log("Vida: " + (levelHealth * 50))
    UpdateUpgrades()
}
// ----- Mejorar ----- //

/* +++++ Actualizar Mejorar +++++ */
function UpdateUpgrades(){
    let upgradeHealthIndicator = document.getElementById("upgradeHealthIndicator")
    let upgradeDefenseIndicator = document.getElementById("upgradeDefenseIndicator")
    let upgradeAttackIndicator = document.getElementById("upgradeAttackIndicator")
    //let xpIndicator = document.getElementById("xpIndicator")
    let scrapIndicator = document.getElementById("scrapIndicator")
    
    upgradeHealthIndicator.innerHTML = UpdateUpgradeIndicator(levelHealth)
    upgradeDefenseIndicator.innerHTML = UpdateUpgradeIndicator(levelDefense)
    upgradeAttackIndicator.innerHTML = UpdateUpgradeIndicator(levelAttack)

    //xpIndicator.innerHTML = "XP: " + xp
    scrapIndicator.innerHTML = "Chatarra: " + scrap

    CheckUpgradesPrices()
}

function UpdateUpgradeIndicator(level, limit = 10){
    let html = ""
    for(let i = 1; i<= limit; i++){
        if(i <= level){
            html = html + '<div class="levelOn"></div>'
        }
        else{
            html = html + '<div class="levelOff"></div>'
        }
    }
    return html
}
// ----- Actualizar Mejorar ----- //

function NextLevel(){
    if (level < 6){
        let screenTransition = document.getElementById("screenTransition");
        let screenCombat = document.getElementById("screenCombat");
        Reintentar()
        screenTransition.style.display = "block"
        screenCombat.style.display = "none"
            screenTransition.style.opacity = 1
        setTimeout(() => {
            //ShowScreen("screenWorkshop")
            SelectBattle(level+1);
            screenTransition.style.opacity = 0
        },1000)
        setTimeout(() => {
            screenTransition.style.display = "none"
        },1900)
    }
}