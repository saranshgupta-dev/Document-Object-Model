// Selection on an Element
// here manipulating the element here 
// let hey = document.querySelector('h1') // querySelector only select first tag 
// hey.textContent = 'hey....'
// console.dir(hey)
// it can select all tags : jitne bhi h1  honge sab ko select karta hai 
// let hey  = document.querySelectorAll('h1') // NodeList(4)[h1,h1,h1] it feels like array 
// console.log(hey); // ye live nhi chalta Reload karna padta hai
// let h1 = document.getElementsByTagName('h1') // HTMLCollection(4) [h1, h1, h1, h1]
// console.log(h1); // this is working live instant load ho jata hai 

// for single elements 
const h1 = document.getElementById('head3')  
console.log(h1);  // kisi element ko oske id se select karna o/p : returns Object 
// ye  multiple element select karne ke liya  => jiske class name same ho 
const hey = document.getElementsByClassName('head2')
console.log(hey);

// manipulating the Element 
// hey.textContent = 'manipulating the elements'
// hey.innerHTML = 'Wagina chahiye '
// hey.outerText = 'third mehtod of manipulating ' // it seems like p tag text
// console.log(hey);
// console.dir(hey)

// let hey = {
//     name:'saransh',
//     age :23
// }
// console.log(hey);
// console.dir(hey)

// console.log(document);