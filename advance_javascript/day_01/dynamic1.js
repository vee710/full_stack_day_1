const product = [
    {
        title: "Macbook Pro M5 - 2026",
        price: "$1100",
        rating: 4.9,
    },
    {
        title: "Macbook Pro M4 - 2026",
        price: "$800",
        rating: 5.0,
    },
    {
        title: "Macbook Pro M3 - 2026",
        price: "$900",
        rating: 4.5,
    },
];

const newCard = document.createElement("div");

newCard.className = "card";

newCard.innerHTML = `
<img src="https://cloud-computing-lectures-likhilesh-abcdxyz.s3.ap-south-1.am
azonaws.com/likhi-laptop.jpg" />
<div class="product-info">
<h4>${product[0].title}</h4>
<p>Price: ${product[1].price}</p>
<p>Rating: ${product[2].rating} ⭐️ </p>
</div>
`;

const root = document.getElementById("root");
root.appendChild(newCard);


// const products = [
//     {
//         title: "Duster",
//         price: "Rs. 200",
//         rating: 4.5,
//     },
//     {
//         title: "Marker",
//         price: "Rs. 70",
//         rating: 4.1,
//     },
//     {
//         title: "HDMI Connector",
//         price: "Rs. 900",
//         rating: 4.0,
//     },
// ];

// const newText1 = document.createElement("p");
// newText1.className = "card";
// newText1.innerText = ` ${products[0].title} is available for ${products[0].price}`;

// const newText2 = document.createElement("p");
// newText2.className = "card";
// newText2.innerText = ` ${products[1].title} is available for ${products[1].price}`;

// const newText3 = document.createElement("p");
// newText3.className = "card";
// newText3.innerText = ` ${products[2].title} is available for ${products[2].price}`;

// const parent = document.getElementById("root");
// parent.appendChild(newText1);
// parent.appendChild(newText2);
// parent.appendChild(newText3);