const boxes = document.querySelectorAll(".box1");
const mycount = document.querySelector(".count");
const empty = document.querySelector(".empty");
const myorders = document.querySelector(".myorders");
const numberorder = document.querySelector(".numberorder");

boxes.forEach((box) => {
  const addBtn = box.querySelector(".addtocard");
  const activeBtn = box.querySelector(".activebutton");
  const plus = box.querySelector(".plus");
  const minus = box.querySelector(".minus");
  const range = box.querySelector(".range");

  const title = document.querySelector("title");
  const productTitle = box.querySelector(".words span").textContent;
  const costs = box.querySelector(".words h4").textContent;

  let count = 0;

  addBtn.addEventListener("click", function () {
    addBtn.style.display = "none";
    activeBtn.style.display = "block";

    plus.addEventListener("click", function () {
      count++;
      range.textContent = count;
      numberorder.textContent = count;
      empty.style.display = "none";
      myorders.style.display = "none";

      const youcard = document.createElement("div");
      youcard.style.backgroundColor = "white";
      youcard.style.border = "1px solid black";
      youcard.style.borderRadius = "20px";
      youcard.style.marginTop = "10px";
      youcard.innerHTML = `
      <div class = "yourcardtext">
      
          <h2 class="title">${productTitle}</h2> 
          <span class="hwmany">${count}x</span> <span class="cost">${costs}</span>
          <img src="assets/images/icon-remove-item.svg" alt="" class="remove"></div>
        
      `;
      const remove = youcard.querySelector(".remove");
      remove.addEventListener("click", function () {
        youcard.remove();
        count--;
        numberorder.textContent = count;
        range.textContent = count;
      });
      mycount.appendChild(youcard);
    });

    minus.addEventListener("click", function () {
      count--;
      range.textContent = count;
      numberorder.textContent = count;
    });
  });
});
