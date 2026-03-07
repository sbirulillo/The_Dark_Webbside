let meno = document.querySelector("#meno");
let piu = document.querySelector("#piu");

piu.addEventListener("click",function(){
    let output = document.querySelector("#output");
    let risultato = Number(output.innerText) + 1;
    output.innerText = risultato;
});
meno.addEventListener("click",function(){
    let output = document.querySelector("#output");
    let risultato = Number(output.innerText) - 1;

    if (risultato < 0){
    risultato = 0;
    }
        output.innerText = risultato;
});


