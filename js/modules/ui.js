import { getPhones } from "./api.js";
import { readData } from "./render.js";
function resize() {
  let elem1 = document.querySelector(".category");
  let elem2 = document.querySelector(".filler");
  const observer = new ResizeObserver(function () {
    elem2.style.height = `${elem1.offsetHeight}px`;
  });

  observer.observe(elem1);
}

function loading() {
  let btn = document.querySelector("#searchbtn");
  let load = document.querySelector(".load");

  btn.addEventListener("click", async function () {
    load.style.display = "flex";
    btn.disabled = true;

    try {
      await new Promise(function (resolve) {
        setTimeout(resolve, 3000);
      });

      let phones = await getPhones();

      readData(phones);
    } catch (error) {
      alert(error);
      console.error(error);
    } finally {
      load.style.display = "none";
      btn.disabled = false;
      console.log("Inline:", load.style.display);
      console.log("Computed:", window.getComputedStyle(load).display);
    }
  });
}

export { resize, loading };
