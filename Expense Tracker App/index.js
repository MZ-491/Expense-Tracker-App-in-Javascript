
const state = {
    earnings : 0,
    expense : 0,
    net : 0,
    transactions: [
        
      ],
}

const formEl = document.getElementById('form-container');

const rendertransaction = () =>{
    const transactionscontainer = document.getElementById('transactions');
    const netEl = document.getElementById('net');
    const earningEl = document.querySelector('.earnings');
    const expenseEl = document.querySelector('.expenses');

    const transactions = state.transactions;
    let earning = 0;
    let expense = 0;
    let net = 0;
    transactionscontainer.innerHTML = " ";


    transactions.forEach((transaction)=>{
        const {id , amount, text, type} = transaction;
        const isCredit = type === "credit" ? true : false;
        const sign = isCredit ? "+" : "-";
        
        const transactionsEl = `
    
         <div class="cash" id="${id}">
                    <div class="content1">
                        <p>${text}</p>
                        <p>${sign} $ ${amount}</p>
                    </div>
                    <div class="btn ${isCredit ? "credit" : "debit"}">
                    ${isCredit ? "C" : "D"}</div>
                </div>
        `

        earning += isCredit ? amount : 0;
        expense += !isCredit ? amount : 0;
        net = earning - expense;
    
        transactionscontainer.insertAdjacentHTML('afterbegin', transactionsEl);

    });


    earningEl.innerHTML = `$ ${earning}`;
    expenseEl.innerHTML = `$ ${expense}`;
    
     netEl.innerHTML = `$ ${net}`;

}


const performTransactions = (e) =>{
    e.preventDefault();

    const isEarn = e.submitter.id === "earnings" ? true : false;


    const formdata = new FormData(formEl);
    const tData = {};

    formdata.forEach((value, key) =>{
        tData[key] = value;
    });

    let {text, amount} = tData;
    const transaction = {
         id : Math.floor(Math.random () * 1000),
         text : text,
         amount : +amount,
         type : isEarn ? "credit" : "debit",
     }

     state.transactions.push(transaction);
     rendertransaction();
     formEl.reset();
}

rendertransaction();
formEl.addEventListener('submit', performTransactions);

