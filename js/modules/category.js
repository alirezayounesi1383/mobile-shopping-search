import { getPhones } from "./api.js";
import { readData } from "./render.js";
let samsung = document.querySelector(".samsungs");
let apple = document.querySelector(".apples");
let xiaomi = document.querySelector(".xiaomis");
let phones = [];
phones.push(samsung, apple, xiaomi);
function selectCategory() {
  console.log(phones[0]);

  phones.forEach(function (elem, index) {
    elem.addEventListener("click", async () => {
      let data = await getPhones();
      let category = [];

      data.forEach(function (elems) {
        if (elems.brand.toLowerCase().includes(elem.id)) {
          category.push(elems);
        }
      });

      readData(category);
    });
  });
}
export { selectCategory };
