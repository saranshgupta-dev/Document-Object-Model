console.log(document.childNodes); // <!DOCTYPE html> , html(complete html)
console.log(document.body); // complete html body select kar liya
console.log(document.body.childNodes); // NodeList(6) [text, main, text, comment, text, script]
console.log(document.body.children); // HTMLCollection(2) [main, script]
// console.log(document);
// console.log('hello');

// through javascript div ka color change kiya 
// box.style.backgroundColor = 'yellow'
// box.style.backgroundColor = 'pink'
// box.style.padding = '20px'
// box.style.display = 'flex'
// box.style.alignItems = 'center'
// box.style.gap = '160px'

// Changing of HTML 
// const h1 = document.querySelector('.head2') 
// // Various ways to change content of a tag 
// // h1.textContent = 'Saransh Developer'
// // h1.innerHTML = 'Gupta Ji'
// // h1.innerText = 'Jai Shree Mahakal'
// console.log(h1);

// method : 01 long way : text change 
// let body = document.querySelector('body') // complete body ko single line mai change kiya  
// body.innerHTML = 'The Power of innerHTML'
// console.log(body);
// method : 02 Shortely : text change 
// document.body.innerHTML = 'Byyyyyy HTML Body'
// document.body.textContent = 'This is Handling By me'
// document.body.innerText = 'Third Changes of HTML Body' 

// console.log(document); // pura html show ho raha hai 
// console.log(document.body); // html ke body ko select kiya 
// const box = document.querySelector('#box')
// // box.innerHTML = 'Hey' // pure box mai sirf Hey  ho gya or sab kuch remove ho gya 
// console.log(box);

// this is universal selector from all tags we select class , id , or tag name 
// const h1 = document.querySelector("h1") // using tag name
// const h1 = document.querySelector('#head3') // using id
// const h1 = document.querySelector('.head5') // using class name 
// console.log(h1);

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
// const h1 = document.getElementById('head3')  
// console.log(h1);  // kisi element ko oske id se select karna o/p : returns Object 
// // ye  multiple element select karne ke liya  => jiske class name same ho 
// const hey = document.getElementsByClassName('head2')
// console.log(hey);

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