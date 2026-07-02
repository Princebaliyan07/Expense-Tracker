document.addEventListener("DOMContentLoaded",()=>{
   const expenseform =document.getElementById("expense-form");
   const expenseNameinput =document.getElementById("expense-name");
   const expenseAmount =document.getElementById("expennse-amount");
   const expenseList=document.getElementById("expense-list");
   const totalAmountdisplay =document.getElementById("total-amount");


   let expense=JSON.parse(localStorage.getItem('expense')) || []  // add JSON here beacude on refreshing the page data can get from the local storage if it have or from the array 
   let totalamount=totalExpenseamount();
   renderexpense();  // if local storage have data befre render it then do other 
   
expenseform.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=expenseNameinput.value.trim();  
    const amount=parseFloat(expenseAmount.value.trim()); //give the value in string always so change it 
    
     const isNameValid = name !== "" && isNaN(Number(name));   //input expense me number n ho only string or text
    if(isNameValid && !isNaN(amount)) {   //codnn that name not should be empty and amount should not be an not a number if that all staisfies then add to array 
        if(amount<0){
            return alert("Invalid amount. Please enter a positive value.");
        }
    const newExpense={
        id:Date.now(),
        name:name,
        amount:amount,
    }
    expense.push(newExpense);  //push in arry
    saveexpenseTolocal();    //save to local storage also
    renderexpense();
    updatetotal()
    //clear input..
    expenseNameinput.value="";
    expenseAmount.value="";
  } 
  else{
    alert("Expense name must contain only letters. Numbers are not allowed");
  }
})


// Save to local Storage...
    function  saveexpenseTolocal(){
        localStorage.setItem('expense' ,JSON.stringify(expense))
    }

   function totalExpenseamount(){  //adding the array by reduce method 
    return expense.reduce((sum,expense)=>(sum+expense.amount),0)
   }
   function updatetotal(){
    totalAmount=totalExpenseamount()
    totalAmountdisplay.textContent=totalAmount.toFixed(2);
   }

   function renderexpense(){
    expenseList.innerHTML=""  //cleared out html
    expense.forEach(expense =>{
       const li= document.createElement('li')
        li.innerHTML=`
          <span>${expense.name} - $${expense.amount}</span>
            <button data-id="${expense.id}">
                Delete
            </button>
        `;
        expenseList.appendChild(li);
    })
   }
   // Delete button works.....
   expenseList.addEventListener('click',(e)=>{
    if(e.target.tagName=="BUTTON"){
        const expenseId=parseInt(e.target.getAttribute('data-id'))
        expense=expense.filter(expense=>expense.id!==expenseId)
        saveexpenseTolocal();
        renderexpense();
        updatetotal();
    }
   })
})