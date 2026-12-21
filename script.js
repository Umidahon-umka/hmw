let BigCard = document.getElementById("big-box");
let items = [];
let Api = `https://fakestoreapi.com/products/`;
async function object() {
  try {
    let res = await fetch(Api);
    let data = await res.json();
    console.log(data);
  


data.forEach((item) => {
   BigCard.innerHTML += `

    <div >
 
          <img class="Theme" src="${item.image}" alt="">
      <div></div>
      <div></div>
    </div>
   
   
   `;



})

} catch (err) {
    console.log(err);
  }
   
 
  


}

object();
