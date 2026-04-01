// function createwallet(intialBalance){
//     let balance = intialBalance;
//     return{
//         deposit:(amt) => {balance += amt;return balance;},
//         withdraw: (amt) => {balance -= amt;return balance;},
//         getBal:()=> balance
//     };
// }
// const wallet = createwallet(1000);
// wallet.deposit(500)
// console.log(wallet.getBal());
// wallet.withdraw(1000)
// // console.log(wallet.getBal())
 
function applyoperation(a,b,operation){
    return operation(a,b);
}
const add =(x,y)=>x+y;
const substract =(x,y)=>x-y;
const multiply =(x,y)=>x*y;
console.log(5,4,add);