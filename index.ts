const checkPali = ()=>{
    const inputElem = document.getElementById('wordInput') as HTMLInputElement | null;
    let inp = "";

    if (inputElem){
        inp = inputElem.value.trim();
        let reversed = inp.split('').reverse().join('')
        if (inp === reversed) {
            alert ('It is palindrome')
        } else{
            alert ('not palindrome')
        }
    }
}





    
// const checked = {
//     name: paliInput;
// }


// function isPalindrome(){
//     let palindromeInput = document.getElementById("wordInput")

//     let checked= {note: palindromeInput }
//     palindromecheck.push(checked);
//     console.log(palindromecheck);

//     document.getElementById("wordInput") ="";


    







interface paliTable{
    word:string;
    isPalindrome:boolean;
}

let historyItems: paliTable[]=[]

    const input = document.getElementById("wordInput") as HTMLInputElement;
    const checkBtn = document.getElementById("checkPali") as HTMLButtonElement;
    const result = document.getElementById("show") as HTMLDivElement;
    const del = document.getElementById("delBtn") as HTMLButtonElement;
    const paliTable = document.getElementById("paliTable") as HTMLTableSectionElement

    function isPalindrome(word: string): boolean {

        const cleaned = word.replace(/\s+/g,"")
        const reversed = cleaned.split("").reverse().join("");
        return cleaned === reversed;
    }

    checkBtn.addEventListener("click", () => {
        const word = input.value.trim();
        if (word === "") {
        result.innerHTML = `<p>Please enter a word </p>`;
        return;
        }

    const item = document.createElement("div");
    item.className = "d-flex justify-content-between align-items-center mt-2 p-2 border w-50";
    const text = document.createElement("span");
    text.textContent = isPalindrome(word)
    ? `"${word}" is a palindrome `
    : `"${word}" is not a palindrome `;


    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "btn btn-sm btn-danger";
    delBtn.onclick = () => {
    result.removeChild(item);
    };

    item.appendChild(text);
    item.appendChild(delBtn);
    result.appendChild(item);

    input.value = "";
});

    
    //     if (isPalindrome(word)) {
    //     result.innerHTML = `<p>"${word}" is a <b>Palindrome </b></p>`;
    //     } else {
    //     result.innerHTML = `<p>"${word}" is <b>Not a Palindrome </b></p>`;
    //     }

    //     // del.addEventListener("click", ()=>{
    //     //     result.innerHTML = ""
    //     // })


    // });




    // interface HistoryItem {
    //     word: string;
    //     isPalindrome: boolean;
    //     }
        
    //     let historyItems: HistoryItem[] = [];
        
    //     window.onload = () => {
    //     const input = document.getElementById("wordInput") as HTMLInputElement;
    //     const checkBtn = document.getElementById("checkBtn") as HTMLButtonElement;
    //     const historyTable = document.getElementById("historyTable") as HTMLTableSectionElement;
            
    //     function isPalindrome(word: string): boolean {
    //         const cleaned: string = word.replace(/[^a-z0-9]/gi, "").toLowerCase();
    //         const reversed: string = cleaned.split("").reverse().join("");
    //         return cleaned === reversed;
    //     }
        
    //     function renderTable() {
    //         historyTable.innerHTML = history
    //         .map((item, index) => {
    //             return `
    //             <tr>
    //                 <td>${index + 1}</td>
    //                 <td>${item.word}</td>
    //                 <td>${item.isPalindrome ? "✅ Palindrome" : "❌ Not Palindrome"}</td>
    //                 <td><button class="btn btn-danger btn-sm" data-index="${index}">Delete</button></td>
    //             </tr>
    //             `;
    //         })
    //         .join("");
            
    //       // Attach delete listeners
    //         document.querySelectorAll<HTMLButtonElement>("#historyTable button").forEach((btn) => {
    //         btn.addEventListener("click", () => {
    //             const idx = Number(btn.dataset.index);
    //             history.splice(idx, 1);
    //             renderTable();
    //         });
    //         });
    //     }
        
    //     checkBtn.addEventListener("click", () => {
    //         const word = input.value.trim();
    //         if (word === "") return;
            
    //         const result = isPalindrome(word);
    //         history.push({ word, isPalindrome: result });
    //         input.value = "";
    //         renderTable();
    //     });
    //     };
        
    
    
