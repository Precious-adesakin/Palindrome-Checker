var checkPali = function () {
    var inputElem = document.getElementById('wordInput');
    var inp = "";
    if (inputElem) {
        inp = inputElem.value.trim();
        var reversed = inp.split('').reverse().join('');
        if (inp === reversed) {
            alert('It is palindrome');
        }
        else {
            alert('not palindrome');
        }
    }
};
var historyItems = [];
var input = document.getElementById("wordInput");
var checkBtn = document.getElementById("checkPali");
var result = document.getElementById("show");
var del = document.getElementById("delBtn");
var paliTable = document.getElementById("paliTable");
function isPalindrome(word) {
    var cleaned = word.replace(/\s+/g, "");
    var reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
}
checkBtn.addEventListener("click", function () {
    var word = input.value.trim();
    if (word === "") {
        result.innerHTML = "<p>Please enter a word </p>";
        return;
    }
    // create a container div for each result
    var item = document.createElement("div");
    item.className = "d-flex justify-content-between align-items-center mt-2 p-2 border w-50";
    // show text
    var text = document.createElement("span");
    text.textContent = isPalindrome(word)
        ? "\"".concat(word, "\" is a palindrome ")
        : "\"".concat(word, "\" is not a palindrome ");
    // delete button
    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "btn btn-sm btn-danger";
    delBtn.onclick = function () {
        result.removeChild(item);
    };
    // append to container
    item.appendChild(text);
    item.appendChild(delBtn);
    // add to result section
    result.appendChild(item);
    // clear input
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
