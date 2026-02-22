const loanData = {
home:{interest:"Typical Interest: 8% - 10%",blog:"Home loans offer lower rates and tenure up to 30 years."},
car:{interest:"Typical Interest: 9% - 12%",blog:"Car loans finance new or used vehicles."},
education:{interest:"Typical Interest: 8% - 13%",blog:"Education loans support higher studies."},
personal:{interest:"Typical Interest: 11% - 18%",blog:"Personal loans are unsecured loans."}
};

window.addEventListener("DOMContentLoaded",()=>{
document.getElementById("interestInfo").innerText=loanData.home.interest;
document.getElementById("blogContent").innerText=loanData.home.blog;
});

document.querySelectorAll(".tabs button").forEach(btn=>{
btn.addEventListener("click",()=>{
document.querySelectorAll(".tabs button").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
let type=btn.dataset.loan;
document.getElementById("interestInfo").innerText=loanData[type].interest;
document.getElementById("blogContent").innerText=loanData[type].blog;
});
});

document.querySelector(".calculate").addEventListener("click",calculateEMI);

function calculateEMI(){

let P=parseFloat(document.getElementById("amount").value);
let r=parseFloat(document.getElementById("interest").value)/12/100;
let n=parseFloat(document.getElementById("tenure").value)*12;

if(!P||!r||!n){alert("Enter all fields");return;}

let emi=(P*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
let total=emi*n;
let totalInterest=total-P;

document.getElementById("result").innerHTML=`
<h3>Monthly EMI: ₹ ${emi.toFixed(2)}</h3>
<p>Total Payment: ₹ ${total.toFixed(2)}</p>
<p>Total Interest: ₹ ${totalInterest.toFixed(2)}</p>
`;

generateSchedule(P,r,n,emi);
}

function generateSchedule(P,r,n,emi){

let balance=P;
let table="<table id='emiTable'><tr><th>Month</th><th>EMI</th><th>Principal</th><th>Interest</th><th>Balance</th></tr>";

for(let i=1;i<=n;i++){
let interest=balance*r;
let principal=emi-interest;
balance-=principal;

table+=`<tr>
<td>${i}</td>
<td>${emi.toFixed(2)}</td>
<td>${principal.toFixed(2)}</td>
<td>${interest.toFixed(2)}</td>
<td>${balance>0?balance.toFixed(2):0}</td>
</tr>`;
}

table+="</table>";
document.getElementById("schedule").innerHTML=table;
}

/* REAL EXCEL EXPORT */
document.querySelector(".excel-btn").addEventListener("click",()=>{

let table=document.getElementById("emiTable");

if(!table){
alert("Calculate EMI first");
return;
}

let data=[];

let rows=table.querySelectorAll("tr");

rows.forEach(row=>{
let rowData=[];
row.querySelectorAll("th,td").forEach(cell=>{
rowData.push(cell.innerText);
});
data.push(rowData);
});

let worksheet=XLSX.utils.aoa_to_sheet(data);
let workbook=XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook,worksheet,"Amortization");

XLSX.writeFile(workbook,"Amortization_Schedule.xlsx");

});

/* WhatsApp */
document.querySelector(".share-btn").addEventListener("click",()=>{
let result=document.getElementById("result").innerText;
if(!result){alert("Calculate EMI first");return;}
let msg=encodeURIComponent(result);
window.open(`https://wa.me/?text=${msg}`);
});