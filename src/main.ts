import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="container">
  </div>
`

const GRID_DIMENSIONS: number = 720;
const container = document.querySelector(".container");
function generateGrid(rows: number, cols: number): void {
  for (let row = 0; row < rows; row++) {
    const div: Element = document.createElement("div");
    div.classList.add("row");
    for (let col = 0; col < cols; col++) {
      const box: Element = document.createElement("div");
      box.classList.add("box");
      box.setAttribute("style", `height: ${GRID_DIMENSIONS / rows}px; 
                                 width: ${GRID_DIMENSIONS / cols}px; 
                                 border: slategray solid 1px;`);
      box.addEventListener("mouseenter", (e: Event) => {
        let element: HTMLElement = e.target as HTMLElement;
        element.classList.toggle("fill");
      })
      div.appendChild(box);
    }
    container?.appendChild(div);
  }
}

const DEFAULT_ROWS = 16;
const DEFAULT_COLS = 16;

generateGrid(DEFAULT_ROWS, DEFAULT_COLS);
