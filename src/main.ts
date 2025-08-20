import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="container">
  </div>
`
const container = document.querySelector(".container");
for (let row = 0; row < 16; row++) {
  const div: Element = document.createElement("div");
  div.classList.add("row");
  for (let col = 0; col < 16; col++) {
    const box: Element = document.createElement("div");
    box.classList.add("box");
    div.appendChild(box);
  }
  container?.appendChild(div);
}
