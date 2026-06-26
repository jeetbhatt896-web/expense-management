let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function saveData(){
localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);
}

function addTransaction(){

let title =
document.getElementById("title").value;

let amount =
Number(document.getElementById("amount").value);

let date =
document.getElementById("date").value;

let type =
document.getElementById("type").value;

if(!title || !amount || !date){
alert("Fill all fields");
return;
}

transactions.push({
title,
amount,
date,
type
});

saveData();

alert("Added Successfully");

location.reload();
}

function dashboard(){

let income=0;
let expense=0;

transactions.forEach(t=>{

if(t.type==="income")
income+=t.amount;
else
expense+=t.amount;

});

let balance=income-expense;

if(document.getElementById("totalIncome"))
document.getElementById("totalIncome").innerHTML=
"₹"+income;

if(document.getElementById("totalExpense"))
document.getElementById("totalExpense").innerHTML=
"₹"+expense;

if(document.getElementById("balance"))
document.getElementById("balance").innerHTML=
"₹"+balance;

}

dashboard();

function loadTransactions(){

let table =
document.getElementById("transactionTable");

if(!table) return;

transactions.forEach(t=>{

table.innerHTML += `
<tr>
<td>${t.title}</td>
<td>₹${t.amount}</td>
<td>${t.type}</td>
<td>${t.date}</td>
</tr>
`;

});

}

loadTransactions();

function filterMonth(month){

let income=0;
let expense=0;

transactions.forEach(t=>{

let d=new Date(t.date);

if(d.getMonth()===month){

if(t.type==="income")
income+=t.amount;
else
expense+=t.amount;

}

});

document.getElementById("monthlyResult").innerHTML=
`
<div class="result">
Income : ₹${income}<br><br>
Expense : ₹${expense}<br><br>
Balance : ₹${income-expense}
</div>
`;

}

function filterYear(year){

let income=0;
let expense=0;

transactions.forEach(t=>{

let d=new Date(t.date);

if(d.getFullYear()===year){

if(t.type==="income")
income+=t.amount;
else
expense+=t.amount;

}

});

document.getElementById("yearlyResult").innerHTML=
`
<div class="result">
Income : ₹${income}<br><br>
Expense : ₹${expense}<br><br>
Balance : ₹${income-expense}
</div>
`;


}
function loadTransactions() {

    let table = document.getElementById("transactionTable");

    if (!table) return;

    table.innerHTML = "";

    transactions.forEach((t, index) => {

        table.innerHTML += `
        <tr>
            <td>${t.title}</td>
            <td>₹${t.amount}</td>
            <td>${t.type}</td>
            <td>${t.date}</td>
            <td>
                <button onclick="deleteTransaction(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}
function deleteTransaction(index) {

    if (confirm("Are you sure you want to delete this record?")) {

        transactions.splice(index, 1);

        localStorage.setItem(
            "transactions",
            JSON.stringify(transactions)
        );

        loadTransactions();
        dashboard();
    }
}
function clearAll() {

    if (confirm("Delete all transactions?")) {

        localStorage.removeItem("transactions");

        transactions = [];

        loadTransactions();
        dashboard();
    }
}