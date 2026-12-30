import { getPhones } from "./api.js";
import { filter } from "./filters.js";
let samsung = document.querySelector(".samsungs");
let apple = document.querySelector(".apples");
let xiaomi = document.querySelector(".xiaomis");
let phones = [];
let input = document.querySelector("input#search");
phones.push(samsung, apple, xiaomi);
function selectCategory() {
  phones.forEach(function (elem) {
    elem.addEventListener("click", async () => {
      let data = await getPhones();
      let category = [];
      input.value = `${elem.id}`;
      data.forEach(function (elems) {
        if (elems.brand.toLowerCase().includes(elem.id)) {
          category.push(elems);
        }
      });

      filter(category);
    });
  });
}
export { selectCategory };
