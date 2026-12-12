const heading = document.getElementById("heading")

heading.innerHTML = "Sangeeth";
heading.style.color = "red"
heading.style.backgroundColor = "black"
heading.style.padding = "10px"
heading.style.width = "120px"


const paragraph = document.getElementsByClassName("para")

console.log(paragraph[0].innerHTML)
console.log(paragraph[0].textContent)
console.log(paragraph[0].innerText)

// paragraph[1].innerHTML = "Java"
// paragraph[1].style.border = "1px solid red"
// paragraph[1].style.backgroundColor = "blue"
// paragraph[1].innerHTML = "Java"
// paragraph[1].innerHTML = "Java"

// paragraph[0].innerText = "Springboot"
// paragraph[2].textContent = "Hibernate"


// const para = document.querySelector(".para");
// console.log(para);


// const para1 = document.querySelectorAll(".para")
// console.log(para1);


// const btn = document.querySelector("button");

// // addEventListener - event , function 
// btn.addEventListener("click", function click(){
//    console.log("Hello")
// })

// const input = document.querySelector('input')
// input.addEventListener("change", (e) =>{
//         console.log(e.target.value)
// })

// const h2 = document.querySelector('#head');

// h2.addEventListener("mousever" ,function(){
//     h2.style.color = "red"
// });

// h2.addEventListener("mouseout" ,function(){
//     h2.style.color = "black"
// });

const product = "Iphone"
const model = "16 pro"
const price = "100000"

console.log(`
    product : ${product}
    model : ${model}
    price = ${price}
    `)


const fruits = ['Mango', "banana", "Orange", "Kiwi", "Avocado"]

const [first, second, ...third] = fruits;

console.log(first)
console.log(third)