/* Consegna

Inseriamo in pagina l’immagine della lampadina spenta che trovate in allegato e accanto un bottone con la scritta “Accendi”.

Al click del bottone, la lampadina dovrà accendersi (dovremo quindi utilizzare l’immagine della lampadina accesa, sempre in allegato)

BONUS

Facciamo accendi e spegni:

Al primo click la lampadina si accende e nel bottone compare la scritta "Spegni"
Al secondo click la lampadina si spegne e nel bottone compare la scritta "Accendi"
E così via...

Per fare questo bonus potremmo aver bisogno di del metodo string.includes() */





/* DEVO CREARE DUE COSTANTI CHE RICHIAMINO IN JS GLI ELEMENTI HTML SUI QUALI AGIRE */
const lampadina = document.getElementById("lampadina");
const toggle = document.getElementById("toggle");

/* Devo sapere quando user clicca sul bottone */

toggle.addEventListener("click", function () { /* Selezionando il bottone con il relativo id, posso aggiungere .addEventListener per "ascoltare" il click. */
    //lampadina.src = "./img/yellow_lamp.png"; // PROVA DI LOGICA
    //toggle.innerText = "Clicca per spegnere!"; // PROVA DI LOGICA
    if (lampadina.src.includes("white_lamp")) { /* Per fare "Accendi/Spegni" ho bisogno di una condizione che verifichi lo stato degli elementi e ne cambi la condizione al click */
        
        lampadina.src = "./img/yellow_lamp.png"; /* Se lampadina è spenta nella valutazione iniziale, qui l'accende */
        toggle.innerText = "Clicca per spegnere!";/* e qui cambia lo stato del toggle di conseguenza */
    } else { /* OPPURE!!! */
        
        lampadina.src = "./img/white_lamp.png"; /* Se lampadina è accesa nella valutazione precedente, qui la spegne */
        toggle.innerText = "Clicca per accendere!";/* e qui cambia lo stato del toggle di conseguenza */
    }


    console.log("Click registrato!")/* DEBUG */
})

