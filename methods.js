// // const students =[
// //     {id:1, name:'Alice',grade:'A'},
// //     {id:2, name:'Bob',grade:'B'},
// //     {id:3, name:'Carol',grade:'C'},
// //     {id:4, name:'lice',grade:'A'},
// //     {id:5,name:'Jon',grade:'B'},
// //      {id:6, name:'Aarol',grade:'D'},
// //     {id:7, name:'Slice',grade:'A'},
// //     {id:8,  name:'Bone',grade:'B'},
// //     {id:9, name:'Car',grade:'D'},
// //     {id:10,name:'crol',grade:'C'},
    
// // ];
// // const grades=students.filter(g =>g.grade==='D');
// // console.log(grades);



// const students =[
//     {id:1, name:'Alice',grade:'A'},
//     {id:2, name:'Bob',grade:'B'},
//     {id:3, name:'Carol',grade:'C'},
//     {id:4, name:'lice',grade:'A'},
//     {id:5,name:'Jon',grade:'B'},
//      {id:6, name:'Aarol',grade:'D'},
//     {id:7, name:'Slice',grade:'A'},
//     {id:8,  name:'Bone',grade:'B'},
//     {id:9, name:'Car',grade:'D'},
//     {id:10,name:'crol',grade:'C'},
    
// ];
// const grades=students.find(g =>g.grade==='A');
// console.log(grades);



// let fruits = ["grapes", "mango", "banana", "apple"];

// let [fruit1,...remainingFruits] = fruits;

// console.log(fruit1); 
// console.log(remainingFruits);



// let user ={names:"Tonystark",age:37,city:"NYC"};
//     let iron={name: "iron man",sal :35000,country:"USA"};
//     let allinone={...user,...iron}
//     let copyfun={...user};
//     copyfun.age=33;
//     console.log(copyfun);
//     console.log(user);

    // console.log(allinone);
    

    // function calculate(a,b,c,d){
    //     return a+b+c+d;
    // }
    // const numbers =[1,2,3,4]
    // const results = calculate(...numbers);
    // console.log(results);


    // let arr =[10,11,0,11,105,101,109]
    // let largest =Math.max(...arr);
    // let smallest=Math.min(...arr);
    // console.log(largest);
    // console.log(smallest);

// console.log('hey');
// setTimeout(() => {
//     console.log('hello');
// }, 10000);
// console.log('step 3');





// function greet(name, callback){
//     console.log('Hello ' + name);
//     callback();
// }
// function sayGoodbye(){
//     console.log('Goodbye!');
// }
//  greet('Alice', sayGoodbye)


const p1 = fetch('https://jsonplaceholder.typicode.com/users');
const p2 = fetch('https://jsonplaceholder.typicode.com/posts');
const p3 = fetch('https://jsonplaceholder.typicode.com/comments');

// Promise.all → all must succeed
Promise.all([p1, p2, p3])
  .then(responses => {
    // Convert all responses to JSON
    return Promise.all(responses.map(res => res.json()));
  })
  .then(([users, posts, comments]) => {
    console.log(" All data loaded!");

    console.log("Users:", users.length);
    console.log("Posts:", posts.length);
    console.log("Comments:", comments.length);
  })
  .catch(err => {
    console.log(" One failed:", err);
  });
