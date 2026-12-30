import { readData } from "./render.js";
let currentdata;
function sorting(phones) {
  let items = [...document.querySelectorAll("div.sort label input")];
  currentdata = phones;
  let sort = items.find((sorts) => {
    return sorts.checked === true;
  });
  if (sort !== undefined) {
    if (sort.id == "low") {
      phones.sort(function (a, b) {
        return a.launchPriceUSD - b.launchPriceUSD;
      });
    } else if (sort.id == "high") {
      phones.sort(function (a, b) {
        return b.launchPriceUSD - a.launchPriceUSD;
      });
    } else if (sort.id == "new") {
      phones.sort(function (a, b) {
        return b.releaseYear - a.releaseYear;
      });
    } else if (sort.id == "old") {
      phones.sort(function (a, b) {
        return a.releaseYear - b.releaseYear;
      });
    }
    readData(phones);
  } else {
    readData(phones);
  }
}
function sortbtn() {
  let items = [...document.querySelectorAll("div.sort label input")];
  items.forEach((elem) => {
    elem.addEventListener("click", () => {
      sorting(currentdata);
    });
  });
}
export { sorting, sortbtn };
