const main = document.querySelector('main')
// 3box create karna hai main ke andar we have style already hai 
const box1 = document.createElement('div')
const box2 = document.createElement('div')
const box3 = document.createElement('div')
box1.textContent = 'BOX1'
box2.textContent = 'BOX2'
box3.textContent = 'BOX3'

box1.classList.add('box')
box2.classList.add('box')
box3.classList.add('box')
main.append(box1,box2)
// it's nothing today 02 january code pushing By Me Saransh Gupta 
// main.prepend(box3) // using prepend box3(blue) sabse pehle insert ho jayega
// main.before(box2) // box2(yellow) main element ke pehle a gya
// box1.before(box2) // box2 ko box1 ke pehle add kiya 
// box2.after(box1) // yaha box2 sabse pehle or box2 ke bad box1 a jayega 
// main.replaceChild(box3,box1) //Old API : box1  ki place mai box3 a gya
// main.replaceWith(box3,box2,box1) // main ko remove karke oske place mai ye box3 box2 box1 de dega same size mai
// box1.replaceWith(box3) // box1 ki place mai box3 a jayega 
// main.replaceChild(box3,box2) // (box3(stable rahega), box2(remove ho jayega))
// main.replaceChild(box2,box3) // box2(stable rahega) , box3(remove ho jayega)
// parent.replaceChild(newChild, oldChild);
main.appendChild(box3) // ye parent ke end child mai add karta hai 
main.appendChild(box2)// yes box2 last mai a gya like parent ka end child ban gya  

box2.style.backgroundColor = 'yellow'
box3.style.backgroundColor = 'blue'

// insertBefore : select , color change , change places
// const box1 = document.querySelector('.box1')
// const box2 = document.querySelector('.box2')
// const box3 = document.querySelector('.box3')

// box2.style.backgroundColor = 'yellow'
// box3.style.backgroundColor = 'blue'

// Pehle Red , Yellow , blue tha 
// main.insertBefore(box2,box1) // ab Yellow , Red , blue ho gya
// main.insertBefore(box3,box1) // Now Yellow , blue , Red 

// creating , inserting and removing elements from DOM  
// insertion => appendChild() & append()
// const main = document.querySelector('main')
// Element create kiya 
// let create = document.createElement('footer')
// let span = document.createElement('span')
// let div = document.createElement('div')
// span.innerHTML = 'Hey This is <i>ME</i>' // use innerHTMl when you want to use element 
// // Problem : two Element  ek sath add nhi ho rahe DOM mai
// // main.appendChild(create,span) // main ke last mai add kiya in DOM 
// // Solution : esliye use append() to add two element in DOM 
// main.append(span,create,div) // work same add element in DOM(append is new keyword)
// main.removeChild(create) // yaha footer element remove kar dia

// input.value(property current state) vs input.getAttribute('value')
// const inpu = document.querySelector('input')
// const btn = document.querySelector('button')

// // agar mujhe HTML input element ki value chahiye in Console so use EventListeners
// btn.addEventListener('click',()=>{
//     // inpu.value mai live wala text ata hai 
//     console.log(inpu.value); // return text of input written in value 
//     // it return value attribute mai stored text bas ata hai 
//     console.log(inpu.getAttribute('value')); // return text of input written in value 
// })

// (Custom attribute ese bana sakte)with data * name - less usefull in modern development
// const userCard = document.querySelector('#user_card')
// console.log(userCard.getAttribute('data-user-id')); // output : 123
// // dataset is single keyword
// userCard.dataset.userId = '456' // attribute ki value change kar di yaha par
// console.log(userCard.getAttribute('data-user-id')); // output : 456

// const h3 = document.querySelector('#S123')
// h3.setAttribute('data-Chupa','tu-lege')

// mujhe pata karna hai ki mere h3 mai kitne attributes relaye karte hai 
// const h3 = document.querySelector('#S123')
// //  let response = h3.getAttribute('class')
// h3.setAttribute('width','200px')
// h3.setAttribute('id','h301')
// console.log(h3.getAttribute('width')); // yes output : 200px 
// h3.setAttribute('class','c4')
// h3.removeAttribute('class') // yaha class attribute ko directely remove kardia
// console.log(h3.hasAttribute('width')); // true 
// console.log(h3.hasAttribute('class')); // false kyoki class attribute remove kar dia
// console.log(response);

// attributes and properties 
// - setAttribute, getAttribute, removeAttribute, hasAttribute
// with data * name 
// input.value(property current state) vs input.getAttribute('value')

// Method : 02 Creating Bulb 
// const bulb = document.querySelector('.bulb')
// const btn = document.querySelector('button')

// btn.addEventListener('click',()=>{
//     // bulb.classList.add('lightUp')  // add sirf add karta hai class ko
//     if(bulb.classList.toggle('lightUp')){
//       btn.textContent = 'OFF'
//     }else{
//         btn.textContent = 'ON'
//     }  
// })

// Method : 01 Creating Bulb 
// const Bulb = document.querySelector('.bulb') //yaha bulb select kiya
// const btn = document.querySelector('button')

// let flag = true
// btn.addEventListener('click',()=>{
//     if(flag){
//         Bulb.style.backgroundColor = 'yellow'
//         btn.textContent = 'OFF'
//         flag = false
//     }else{
//         Bulb.style.backgroundColor = 'transparent'
//         btn.textContent = 'ON'
//         flag = true
//     }
// })

// const div = document.querySelector('#div') // id se element select kiya 
// div.classList.add('saransh') // ab osko class = 'saransh' de diya

// toggle class 
// const h1 = document.querySelector('h1')
// // const toggle = h1.classList.toggle('heading') // only class likha Not ClassName
// const toggle = h1.classList.toggle('head') // class mai ye word add kardia

// i have to change my class or Replace 
// const h1 = document.querySelector('h1') 
// const replaceClass = h1.classList.replace('heading','ChangeHead')
// console.log(replaceClass);
// console.log(h1); // yes class name change ho gya

// i have to add new word or existing class name 
// const h1 = document.querySelector('h1') // first element select kiya
// const change  = h1.classList.toggle('Okey') // existing class name mai new word add kar dia
// console.log(change);

// const h1 = document.querySelector('.head') // class name se select kiya 
// const remove = h1.classList.remove('head') // or class ka name hi remove kar dia 
// console.log(remove);

// is my h1 has class 
// const h1 = document.querySelector('.head')  // tag define kiya using it's class name 
// const isClass = h1.classList.contains('head')
// console.log(isClass); // output : true

// const h1 = document.querySelectorAll('h1')  // sabhi h1 tags select kiya
// const isClass = h1[1].classList.contains('head') //jisme [1]index h1 mai check kiya ye class hai ya nhi
// console.log(isClass); // output : true

// here first h1 ko select kiya 
// const h1 = document.querySelector('h1') // tag name se 
// const h1 = document.querySelector('#head1') //  id name se
// const h1 = document.querySelector('.head') //  class name se
// h1.textContent = 'Hey I am changed'
// h1.style.color = 'blue'
// console.log(h1);

// changing the text of h1 element 
// const h1 = document.querySelector('h1')
// const main = document.body.querySelector('main')
// // styleing apply kiya 
// main.style.backgroundColor = 'green'
// h1.style.color = 'yellow'
// h1.style.fontSize = '50px'
// h1.style.fontFamily = 'cursive'

// console.log(body.innerText);
// console.log(body.innerHTML);
// console.log(body.textContent);

// text or content print kiya 
// console.log(body.innerHTML); // complete Body : HTML elements ke sath content deta hai 
// console.log(body.textContent); // sirf text deta hai same as HTML
// console.log(body.innerText); // text deta hai but format karke 

// h1.textContent = 'manipulating or changing the content of specific tag '
// h1.innerHTML = 'this content change with <b>innerHTML</b>'
// h1.innerHTML = 'changes text <i>i am italic</i>'
// h1.innerText = 'this changes through <i>innerText</i>'

// const main = document.body.querySelector('main')
// console.log(main.childNodes);
// console.log(main.children);

// console.log(document.childNodes); // <!DOCTYPE html> , html(complete html)
// console.log(document.body); // complete html body select kar liya
// console.log(document.body.childNodes); // NodeList(6) [text, main, text, comment, text, script]
// console.log(document.body.children); // HTMLCollection(2) [main, script]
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