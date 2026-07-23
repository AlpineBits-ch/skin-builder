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

        let value=hex.value
            .replace("#","")
            .toUpperCase();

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


document
    .getElementById("variation")
    .addEventListener("input",updateExport);

document
    .getElementById("pattern")
    .addEventListener("input",updateExport);



function getHex(id){

    return document
        .getElementById(id+"Hex")
        .value
        .replace("#","")
        .toUpperCase();

}



//
// SATURATION BUDGET
//

function hexToHSV(hex){

    hex = hex.replace("#","");

    const r=parseInt(hex.substring(0,2),16)/255;
    const g=parseInt(hex.substring(2,4),16)/255;
    const b=parseInt(hex.substring(4,6),16)/255;


    const max=Math.max(r,g,b);
    const min=Math.min(r,g,b);

    let h=0;
    let s=0;

    const v=max;

    const d=max-min;


    if(max !== 0){
        s=d/max;
    }


    if(d !== 0){

        switch(max){

            case r:
                h=(g-b)/d+(g<b?6:0);
                break;

            case g:
                h=(b-r)/d+2;
                break;

            case b:
                h=(r-g)/d+4;
                break;
        }

        h/=6;
    }


    return {
        h:h*360,
        s:s,
        v:v
    };
}



function checkSaturationBudget(){

    let highSaturation = 0;


    fields.forEach(f=>{

        const color=getHex(f[0]);

        if(color.length !== 6)
            return;


        const hsv=hexToHSV(color);


        if(hsv.s >= 0.75){
            highSaturation++;
        }

    });


    const warning=document.getElementById("warning");
    const output=document.getElementById("output");
    const copy=document.getElementById("copy");


    //
    // HARD LIMIT
    //
    if(highSaturation >= 6){

        warning.innerHTML =
            "This skin has to high saturation and cannot be exported.";

        warning.className="danger";


        output.value="";
        output.style.display="none";

        copy.disabled=true;


        return false;
    }



    //
    // SOFT WARNING
    //
    if(highSaturation >= 4){

        warning.innerHTML =
            "This skin appears to have a high saturation, you can apply but it might get flagged for review and be removed.";

        warning.className="warn";


        output.style.display="block";
        copy.disabled=false;


        return true;
    }



    //
    // NORMAL
    //
    warning.innerHTML="";
    warning.className="hidden";


    output.style.display="block";
    copy.disabled=false;


    return true;

}


function updateExport(){

    const parts=[];


    fields.forEach(f=>{

        parts.push(
            `${f[0]}=${getHex(f[0])}`
        );

    });


    parts.push(
        `var=${document.getElementById("variation").value}`
    );


    parts.push(
        `pat=${document.getElementById("pattern").value}`
    );


    const allowed = checkSaturationBudget();


    if(allowed){

        document.getElementById("output").value =
            "!skin import " + parts.join(" ");

    }
    else{

        document.getElementById("output").value="";

    }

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