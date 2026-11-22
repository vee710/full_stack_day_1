//step-1 : create a new element 
const newCard = document.createElement("div");

//step-2 : set the required content 
// newCard.innerText = "yoo!";
// console.log(newCard);
newCard.className = "card";
newCard.innerHTML =`<img
src="https://cloud-computing-lectures-likhilesh-abcdxyz.s3.ap-sout
h-1.amazonaws.com/likhi-laptop.jpg" />
<div class="product-info">
<h4>Macbook Pro M1 - 2022</h4>
<p>Price: $1100</p>
<p>Rating: 4.9⭐️ </p>`

//step-3 : attach it to the DOM tree
   //part-1 : find the parent element 
const parent = document.getElementById("root");

   //part-2 : push the newly created element inside the parent element
   //append.child(preffered), prepend.child, insertBefore, insertAfter
parent.appendChild(newCard);



