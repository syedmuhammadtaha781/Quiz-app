let qustion_section = document.querySelector(".inner-container");
let next_btn = document.getElementById("next");
let many_questions = [
    {q : "Which tag is used to add a link in HTML?", o_1 : "&lt;img&gt;" , o_2 : "&lt;a&gt;" , o_3 : "&lt;div&gt;" , o_4 : "&lt;link&gt;" , correct : "&lt;a&gt;"},
];
let i = 0;
console.log(many_questions[i].q);
console.log(many_questions[i].o_1);
console.log(many_questions[i].o_2);

qustion_section.innerHTML = `
<h4 id="qustion">${many_questions[i].q}</h4> 
<div><input type="radio" name="option" id="o" value="${many_questions[i].o_1}"><span>${many_questions[i].o_1}</span></div>
<div><input type="radio" name="option" id="o" value="${many_questions[i].o_2}"><span>${many_questions[i].o_2}</span></div>
<div><input type="radio" name="option" id="o" value="${many_questions[i].o_3}"><span>${many_questions[i].o_3}</span></div>
<div><input type="radio" name="option" id="o" value="${many_questions[i].o_4}"><span>${many_questions[i].o_4}</span></div>
`
let 
if (condition) {
    
}
next_btn.addEventListener("click",()=>{
    i = i + 1;
})
