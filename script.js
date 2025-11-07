for (let i = 0; i < 5; i++) {
  const h1 = document.createElement("h1");
  document.body.appendChild(h1);
  h1.innerText = `Rad ${i + 1}`;

  const hue = 120 + i * 20;
  h1.style.backgroundColor = `hsl(${hue}, 90%, 85%)`;

  const fontSize = 10 + i * 5;
  h1.style.fontSize = `${fontSize}px`;
}

const secEl = document.createElement("section");
document.body.appendChild(secEl);

const liData = [
  { className: "numbers", items: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { className: "revNum", items: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
  { className: "letters", items: [ "ett", "två", "tre", "fyra", "fem", "sex", "sju", "åtta", "nio", "tio"] },
];

for (let i = 0; i < liData.length; i++) {
  const ulEl = document.createElement("ul");
  secEl.appendChild(ulEl);
  ulEl.className = liData[i].className;

  for (let j = 0; j < liData[i].items.length; j++) {
    const liEl = document.createElement("li");
    ulEl.appendChild(liEl);
    liEl.innerText = liData[i].items[j];
  }

  const liItems = ulEl.children;
  const currentClass = liData[i].className;

  for (let k = 0; k < liItems.length; k++) {
    const itemValue = liData[i].items[k];
    const li = liItems[k];

    switch (currentClass) {
      case 'numbers':
      case 'revNum':
      case 'letters':
        if (currentClass === "numbers" && itemValue === 4 || currentClass === "revNum" && itemValue === 8 || currentClass === "letters" && itemValue === "sex") {
          li.style = "background-color: hsl(240, 71%, 80%)";
          li.style.color = "white";
        }
        else if (itemValue % 2 === 0 || currentClass === "letters" && k % 2 === 0) {
          li.style.backgroundColor = "black";
          li.style.color = "white";
        }
        
      case "letters":
        if (itemValue === "sex") {
          li.style.color = "black";
        }
    } 
  }
}