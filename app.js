let frases=["f1", "f2","f3"];
    
    function geradorMensagem(){
    let indiceGerado= Math.floor(Math.random()*(frases.length));
    let fraseGerada= frases[indiceGerado];
    document.querySelector("#saída").textContent=fraseGerada;
    
    
    
    }