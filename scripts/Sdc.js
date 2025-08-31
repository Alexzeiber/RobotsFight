let Enemy = document.getElementById('Enemy');
let codeEnemy=0
function AnimateEnemies(){
    AnimateEnemy.style.display='block'
    Enemy.style.display='none'
    setTimeout(AnimatePlayers,1000)
    setTimeout(hide,2000)
}
function AnimatePlayers(){
    AnimatePlayer.style.display='block'
    robotPlayer.style.display='none'
   setTimeout(hide,2000)
}
function hide(){
      AnimatePlayer.style.display='none'
     robotPlayer.style.display='block'
    AnimateEnemy.style.display='none'
    Enemy.style.display='block'
}

function hideButtons(){
    document.getElementById("attack").style.display='none'
    document.getElementById("defense").style.display='none'
    document.getElementById("atSpecial").style.display='none'

    setTimeout(showButtons,2000)

}

function showButtons(){
    document.getElementById("attack").style.display='block'
    document.getElementById("defense").style.display='block'
    document.getElementById("atSpecial").style.display='block'
}

function Reintentar(){
    window.TryAgain.close()
    window.Winner.close()
    document.getElementById("attack").disabled=false
    document.getElementById("atSpecial").disabled=false
    //Reiniciar variables a su valor original
    resetIndicators()
    updateIndicators()
    }

function Volver(param_div_id)
{
    x =document.getElementById('screenMap')
    y = document.getElementById('screenCombat')
    if(param_div_id == 'screenMap'){
        x.style.display = 'block';
        y.style.display = 'none';}

    Reintentar()
}

function Next(codeEnemy){
    let a
    if (a = 1){
    SelectBattle(2)
    a=3
    }
 else if (e=2) {
        SelectBattle(3)
    } 
    else if (i=3) {
        SelectBattle(4)
    }
    else if (o=4) {
        SelectBattle(5)
    } 
    else if (codeEnemy=5){
        SelectBattle(6)
    }
Reintentar()
}

//Variables a usar//
let PlayerHp = 1000 + (levelHealth * 50)
let PlayerEp = 500 + (levelDefense * 25)
let EnemyHp = 1000
let enemyDamage = 100 + (levelAttack * 25)
let playerDamage = 50 
let enemySpecialDamage = 250 + (levelAttack * 50)

//Botones//
document.getElementById("attack").addEventListener("click",attackPlayer);
document.getElementById("defense").addEventListener("click",defensePlayer);
document.getElementById("atSpecial").addEventListener("click",atSpecialPlayer);

//Funciones//


function attackEnemy(){
    if(EnemyHp<1000){
        PlayerHp = PlayerHp - playerDamage
        updateIndicators()
    //Alerta Perdiste//
    if(PlayerHp<=0){
        window.TryAgain.showModal()
    }
    }
}

function attackEnemy2(){
    if(PlayerHp>0){
        PlayerHp = PlayerHp - playerDamage
        updateIndicators()
    }
    //Alerta Perdiste//
    if(PlayerHp<=0){
        window.TryAgain.showModal()
    }
    
}
//Botón ataque//

function attackPlayer(){
    //Botón ataque//
    EnemyHp = EnemyHp - enemyDamage
    updateIndicators()
    //Alerta ganaste//
    if(EnemyHp<=0){
        window.Winner.showModal()
        AddScrap()
    }
    //Ataque, turno enemigo//
    setTimeout(attackEnemy,2000)
    attackEnemy
    //Desgaste de energia//
    PlayerEp = PlayerEp - 100
    updateIndicators()
    //Desactivar botón ataque//
    if(PlayerEp<=0){
        document.getElementById("attack").disabled=true
    }
    if(PlayerEp<=250){
        document.getElementById("atSpecial").disabled=true
    }

    AnimateEnemies()
    hideButtons()
}
//Botón defensa//
function defensePlayer(){
    //Aumentar energia//
    PlayerEp = PlayerEp + 100 + (levelDefense * 25)
    updateIndicators()
    if(PlayerEp>=100){
        document.getElementById("attack").disabled=false
    } 
    if(PlayerEp>=250){
        document.getElementById("atSpecial").disabled=false
    }
    //Ataque, turno enemigo//
    setTimeout(attackEnemy2,2000)
    setTimeout(AnimatePlayers, 1000)
    attackEnemy2
    hideButtons()


}
//Boton At.Special//
function atSpecialPlayer(){
    EnemyHp = EnemyHp - enemySpecialDamage
    updateIndicators()
     //Alerta ganaste//
    if(EnemyHp<=0){
        window.Winner.showModal()
        AddScrap()
    }
    //Desgaste de energia//
    PlayerEp = PlayerEp - 250
    updateIndicators()
    //Desactivar boton ataque//
    if(PlayerEp<=0){
        document.getElementById("attack").disabled=true
    }
    if(PlayerEp<=250){
        document.getElementById("atSpecial").disabled=true
    }
    //Ataque, turno enemigo//
    setTimeout(attackEnemy,2000)
    attackEnemy
    AnimateEnemies()
    hideButtons()
}

function resetIndicators(){
    PlayerHp = 1000 + (levelHealth * 100)
    PlayerEp = 500 + (levelDefense * 25)
    EnemyHp = 1000
    enemyDamage = 100 + (levelAttack * 25)
    enemySpecialDamage = 250 + (levelAttack * 50)
}

function updateIndicators(){
    document.getElementById('PlayerHp').innerHTML ="PS: " + PlayerHp
    document.getElementById('PlayerEp').innerHTML = "PE: " + PlayerEp
    document.getElementById('EnemyHp').innerHTML = "PS: " + EnemyHp
}