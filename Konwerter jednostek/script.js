let typ=document.querySelector("#kategorie");
let z=document.querySelector("#konwertuj_z");
let na=document.querySelector("#konwertuj_na");
let wartosc=document.querySelector("#podane");
let reset=document.querySelector("#reset");
let licz=document.querySelector("#przelicz");
let polewyniku=document.querySelector("#dol");
function aktualizuj(){
    let wybrany=typ.value;
    let opcje="";
    if(wybrany==="dlugosc"){
        opcje='<option value="centymetr">Centymetr</option><option value="decymetr">Decymetr</option><option value="metr">Metr</option><option value="kilometr">Kilometr</option><option value="mila">Mila</option><option value="stopa">Stopa</option><option value="cal">Cal</option>';
    }
    else if(wybrany==="masa"){
        opcje='<option value="gram">Gram</option><option value="kilogram">Kilogram</option><option value="funt">Funt</option><option value="ton">Ton</option><option value="uncja">Uncja</option>';
    }
    else if(wybrany==="temperatura"){
        opcje='<option value="celsjusz">Celsjusz</option><option value="fahrenheit">Fahrenheit</option><option value="kelwin">Kelwin</option>';
    }
    else if(wybrany==="cisnienie"){
        opcje='<option value="bar">Bar</option><option value="paskal">Paskal</option>';
    }
    else if(wybrany==="predkosc"){
        opcje='<option value="kmh">Kmh</option><option value="mph">Mph</option>';
    }
    else if(wybrany==="objetosc"){
        opcje='<option value="centymetrszescienny">Centymetr sześcienny</option><option value="decymetrszescienny">Decymetr sześcienny(litr)</option><option value="metrszescienny">Metr sześcienny</option>';
    }
    else{
        opcje='<option value="centymetrkwadratowy">Centymetr kwadratowy</option><option value="decymetrkwadratowy">Decymetr kwadratowy</option><option value="metrkwadratowy">Metr kwadratowy</option><option value="ar">Ar</option><option value="hektar">Hektar</option><option value="kilometrkwadratowy">Kilometr kwadratowy</option>';
    }
    z.innerHTML=opcje;
    na.innerHTML=opcje;
}
const przeliczniki={
    dlugosc:{centymetr:0.01, decymetr:0.1, metr:1, kilometr:1000, mila:1609.34, stopa:0.3048, cal:0.0254},
    masa:{gram:1, kilogram:1000, funt:453.59, ton:1000000, uncja:28.35},
    cisnienie:{paskal:1, bar:100000},
    predkosc:{kmh:1, mph:1.60934},
    objetosc:{centymetrszescienny:0.001, decymetrszescienny:1, metrszescienny:1000},
    powierzchnia:{metrkwadratowy:1, centymetrkwadratowy:0.0001, decymetrkwadratowy:0.01, ar:100, hektar:10000, kilometrkwadratowy:1000000}
}
function przelicz(){
    let kategoria=typ.value;
    let wartoscinputa=parseFloat(wartosc.value);
    let jednostkaz=z.value;
    let jednostkana=na.value;
    if(isNaN(wartoscinputa)||wartoscinputa===0){
        alert("Podaj prawidłową liczbę!");
        return;
    }
    let wynik;
    if(kategoria==="temperatura"){
        wynik=konwertujTemperature(wartoscinputa, jednostkaz, jednostkana);
    } 
    else{
        let baza=wartoscinputa*przeliczniki[kategoria][jednostkaz];
        wynik=baza/przeliczniki[kategoria][jednostkana];
    }
    polewyniku.innerHTML=`<strong>Wynik:</strong>${" "}${wynik.toFixed(4)}${" "}${jednostkana}`;
}
function konwertujTemperature(w,z,na){
    let celsjusz;
    if(z==="celsjusz") celsjusz=w;
    else if(z==="fahrenheit") celsjusz=(w-32)*5/9;
    else if(z==="kelwin") celsjusz=w-273.15;
    
    if(na==="celsjusz") return celsjusz;
    if(na==="fahrenheit") return(celsjusz*9/5)+32;
    if(na==="kelwin") return celsjusz+273.15;
}
function resetuj(){
    wartosc.value="";
    polewyniku.innerHTML="";
    typ.selectedIndex=0;
    aktualizuj();
}
typ.addEventListener("change", aktualizuj);
licz.addEventListener("click", przelicz);
reset.addEventListener("click", resetuj);
aktualizuj();
