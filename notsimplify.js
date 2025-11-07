for (let i = 0; i < 5; i++) {
  const h1El = document.createElement("h1");
  document.body.appendChild(h1El);
  h1El.innerText = `Rad ${i + 1}`;

  const hue = 120 + i * 20;
  h1El.style.backgroundColor = `hsl(${hue}, 90%, 85%)`;

  const fontSize = 10 + i * 5;
  h1El.style.fontSize = `${fontSize}px`;
}

const secEl = document.createElement("section");
document.body.appendChild(secEl);

const listData = [
  { className: "numbers", items: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { className: "revNum", items: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
  { className: "letters", items: [ "ett", "två", "tre", "fyra", "fem", "sex", "sju", "åtta", "nio", "tio"] },
];

for (let i = 0; i < listData.length; i++) {
  const listEl = document.createElement("ul");
  secEl.appendChild(listEl);
  listEl.className = listData[i].className;

  for (let j = 0; j < listData[i].items.length; j++) {
    const listItemEl = document.createElement("li");
    listEl.appendChild(listItemEl);
    listItemEl.innerText = listData[i].items[j];
  }

  if (listData[i].className === "numbers")
    for (let k = 0; k < listData[i].items.length; k++) {
       if (listData[i].items[k] === 4) {
        listEl.children[k].style.backgroundColor = 'hsl(240, 71%, 80%)';
      }
      else if (listData[i].items[k] % 2 === 0) {
        listEl.children[k].style.backgroundColor = "black";
        listEl.children[k].style.color = "white";
      }
    }
  else if (listData[i].className === "revNum") {
    for (let l = 0; l < listData[i].items.length; l++) {
      if (listData[i].items[l] === 8) {
        listEl.children[l].style.backgroundColor = 'hsl(240, 71%, 80%)';
        listEl.children[l].style.color = "white";
      }
      else if (listData[i].items[l] % 2 === 0) {
        listEl.children[l].style.backgroundColor = "black";
        listEl.children[l].style.color = "white";
      }
    }
  }
  else if (listData[i].className === "letters") {
    for (let m = 0; m < listData[i].items.length; m++) {
      if (listData[i].items[m] === 'sex') {
        listEl.children[m].style.backgroundColor = 'hsl(240, 71%, 80%)';
        listEl.children[m].style.color = "white";
      }
      else if (m % 2 === 0) {
        listEl.children[m].style.backgroundColor = "black";
        listEl.children[m].style.color = "white";
      }
    }
}
}

//   const liItems = ulEl.children;
//   const currentClass = liData[i].className;

//   for (let k = 0; k < liItems.length; k++) {
//     const itemValue = liData[i].items[k];
//     const li = liItems[k];

//     switch (currentClass) {
//       case 'numbers':
//       case 'revNum':
//       case 'letters':
//         if (currentClass === "numbers" && itemValue === 4 || currentClass === "revNum" && itemValue === 8 || currentClass === "letters" && itemValue === "sex") {
//           li.style = "background-color: hsl(240, 71%, 80%)";
//           li.style.color = "white";
//         }
//         else if (itemValue % 2 === 0 || currentClass === "letters" && k % 2 === 0) {
//           li.style.backgroundColor = "black";
//           li.style.color = "white";
//         }
        
//       case "letters":
//         if (itemValue === "sex") {
//           li.style.color = "black";
//         }
//     } 
//   }
// }