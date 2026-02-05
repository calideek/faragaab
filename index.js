
// 1
const mainTitle = document.getElementById("mainTitle");
mainTitle.textContent = "Welcome to the DOM Laboratory";

// 2
const infoItems = document.getElementsByClassName("info");
for (let item of infoItems) {
  item.style.color = "red";
}

// 3
const section1 = document.getElementById("section1");
const section1Paragraphs = section1.getElementsByTagName("p");
for (let p of section1Paragraphs) {
  p.style.backgroundColor = "lightblue";
}

// 4
const firstP = document.querySelector("#section1 p");
firstP.style.fontWeight = "bold";

// 5
const listItems = document.querySelectorAll("#myList li");
listItems.forEach(li => {
  li.style.border = "1px solid black";
});

// 6
const myLink = document.querySelector("#myLink");
myLink.textContent = "Visit Google";

// 7
const section4Card = document.querySelector("#section4");
section4Card.style.backgroundColor = "orange";

// 8
const secondInfo = document.querySelectorAll(".info")[1];
secondInfo.style.fontSize = "20px";

// 9
const allDivs = document.getElementsByTagName("div");
for (let div of allDivs) {
  div.classList.add("highlight");
}

// 10
const outputHeading = document.querySelector("#output h2");
outputHeading.textContent = "DOM Output Area";


/* =========================
   SECTION B – CONTENT, ATTRIBUTES & STYLES (11–17)
========================= */

// 11
const p1 = document.getElementById("p1");
p1.textContent = "This text was updated using textContent()";

// 12
const section2 = document.getElementById("section2");
section2.innerHTML = `
  <a href="#">New Dynamic Link</a>
`;

// reselect link (DOM changed)
const newLink = section2.querySelector("a");

// 13
console.log(newLink.getAttribute("href"));

// 14
newLink.setAttribute("href", "https://example.com");

// 15
section1.style.backgroundColor = "green";
document.getElementById("section3").style.color = "blue";

// 16
section1.classList.add("highlight");

// 17
section1.classList.remove("highlight");


/* =========================
   SECTION C – CREATING & INSERTING ELEMENTS (18–25)
========================= */

const output = document.getElementById("output");
const myList = document.getElementById("myList");

// 18
const newP = document.createElement("p");
newP.textContent = "New Paragraph Created!";
output.appendChild(newP);

// 19
const itemD = document.createElement("li");
itemD.textContent = "Item D";
myList.appendChild(itemD);

// 20
const newDiv = document.createElement("div");
newDiv.className = "card";
newDiv.textContent = "Dynamically Added Box";
document.body.appendChild(newDiv);

// 21
const itemX = document.createElement("li");
itemX.textContent = "Item X";
const itemB = myList.children[1];
myList.insertBefore(itemX, itemB);

// 22
const newParagraph = document.createElement("p");
newParagraph.textContent = "Inserted Paragraph";
section1.insertBefore(newParagraph, section1.firstChild);

// 23
const alertBtn = document.createElement("button");
alertBtn.textContent = "Alert";
alertBtn.addEventListener("click", () => {
  alert("Hello!");
});
section4Card.appendChild(alertBtn);

// 24
output.innerHTML += "<h2>Extra Output</h2>";

// 25
const p1Clone = p1.cloneNode(true);
document.getElementById("section3").appendChild(p1Clone);


/* =========================
   SECTION D – REMOVING & REPLACING ELEMENTS (26–34)
========================= */

// 26
myList.children[0].remove();

// 27
section4Card.remove();

// 28
myList.lastElementChild.remove();

// 29
const btnMsg = document.getElementById("btnMsg");
if (btnMsg) btnMsg.remove();

// 30
const replacedItem = document.createElement("li");
replacedItem.textContent = "Replaced Item";
myList.replaceChild(replacedItem, myList.children[0]);

// 31
const newH1 = document.createElement("h1");
newH1.textContent = "DOM Mastery in Progress";
mainTitle.replaceWith(newH1);

// 32
const infos = document.querySelectorAll(".info");
infos.forEach(info => {
  const newInfo = document.createElement("p");
  newInfo.textContent = "Replaced Info Paragraph";
  info.replaceWith(newInfo);
});

// 33
const replaceBtn = document.createElement("button");
replaceBtn.textContent = "Click Here";
section2.replaceChild(replaceBtn, section2.firstChild);

// 34
const newOutputH2 = document.createElement("h2");
newOutputH2.textContent = "Replaced Output Heading";
output.replaceChild(newOutputH2, output.querySelector("h2"))