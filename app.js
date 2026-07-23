const fields = [
    ["body","Body"],
    ["marks","Markings"],
    ["flank","Flank"],
    ["belly","Underbelly"],
    ["detail","Detail1"],
    ["eyes","Eyes"],
    ["male","Male Display"],
    ["teeth","Teeth"],
    ["mouth","Mouth"],
    ["claws","Claws"]
];

const defaults = [
    "#808080",
    "#808080",
    "#808080",
    "#808080",
    "#808080",
    "#ffffff",
    "#808080",
    "#ffffff",
    "#ff8080",
    "#505050"
];

const container = document.getElementById("colors");

fields.forEach((f,i)=>{

    const row=document.createElement("div");
    row.className="row";

    const label=document.createElement("label");
    label.innerText=f[1];

    const picker=document.createElement("input");
    picker.type="color";
    picker.id=f[0]+"Color";
    picker.value=defaults[i];

    const hex=document.createElement("input");
    hex.type="text";
    hex.id=f[0]+"Hex";
    hex.value=defaults[i].substring(1).toUpperCase();

    picker.addEventListener("input",()=>{
        hex.value=picker.value.substring(1).toUpperCase();
        updateExport();
    });

    hex.addEventListener("input",()=>{

        let value=hex.value.replace("#","").toUpperCase();

        if(/^[0-9A-F]{6}$/.test(value)){
            picker.value="#"+value;
        }

        updateExport();

    });

    row.appendChild(label);
    row.appendChild(picker);
    row.appendChild(hex);

    container.appendChild(row);

});

document.getElementById("variation").addEventListener("input",updateExport);
document.getElementById("pattern").addEventListener("input",updateExport);

function getHex(id){
    return document
        .getElementById(id+"Hex")
        .value
        .replace("#","")
        .toUpperCase();
}

function updateExport(){

    const parts=[];

    fields.forEach(f=>{
        parts.push(`${f[0]}=${getHex(f[0])}`);
    });

    parts.push(`var=${document.getElementById("variation").value}`);
    parts.push(`pat=${document.getElementById("pattern").value}`);

    document.getElementById("output").value =
        "!skin import " + parts.join(" ");

}

document.getElementById("copy").onclick=()=>{

    navigator.clipboard.writeText(
        document.getElementById("output").value
    );

    const b=document.getElementById("copy");

    const old=b.innerText;

    b.innerText="Copied!";

    setTimeout(()=>{
        b.innerText=old;
    },1000);

};

updateExport();