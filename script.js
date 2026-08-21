const input=document.getElementById("inputBox");
const buttons=document.querySelectorAll("button");
let str='';
for(let i=0; i<buttons.length; i++){
    let buttons_ele=buttons?.[i];
    buttons_ele.addEventListener('click',(e)=>{
        let innerHTML=e.target.innerHTML;
        if(innerHTML=="AC"){
            str='';
        }
        else if(innerHTML=="DEL"){
            str=str.substring(0,str.length-1);
        }
        else if(innerHTML=="="){
            str=eval(str);
        }
        else{
            str+=e.target.innerHTML;
        }
                
        input.value=str;
    });
}

// const input = document.getElementById("inputBox");
// const buttons = document.querySelectorAll("button");

// for (let i = 0; i < buttons.length; i++) {
//     let btn = buttons[i];
//     btn.addEventListener('click', (e) => {
//         const val = e.target.innerHTML;

//         if (val === "AC") {
//             input.value = "";                          // Clear all
//         } else if (val === "DEL") {
//             input.value = input.value.slice(0, -1);   // Remove last character
//         } else if (val === "=") {
//             try {
//                 input.value = eval(input.value);       // Evaluate expression
//             } catch {
//                 input.value = "Error";
//             }
//         } else {
//             input.value += val;                        // Append digit/operator
//         }
//     });
// }