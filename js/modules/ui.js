import { getPhones } from "./api.js";
import { filter } from "./filters.js";
let phones;
function resize() {
  let elem1 = document.querySelector(".category");
  let elem2 = document.querySelector(".filler");
  const observer = new ResizeObserver(function () {
    elem2.style.height = `${elem1.offsetHeight}px`;
  });

  observer.observe(elem1);
}
function showPannel() {
  let filterBtn = document.querySelector("div.click");
  let pannel = document.querySelector(".pannel");
  filterBtn.addEventListener("click", function () {
    pannel.classList.toggle("none");
  });
  document.addEventListener("click", (event) => {
    if (!pannel.contains(event.target) && !filterBtn.contains(event.target)) {
      if (!pannel.classList.contains("none")) {
        pannel.classList.add("none");
      }
    }
  });
}
function showsort() {
  let sortBtn = document.querySelector("div.sortclick");
  let sortopts = document.querySelector("div.sort");
  sortBtn.addEventListener("click", function () {
    sortopts.classList.toggle("none");
  });
  document.addEventListener("click", (event) => {
    if (!sortopts.contains(event.target) && !sortBtn.contains(event.target)) {
      if (!sortopts.classList.contains("none")) {
        sortopts.classList.add("none");
      }
    }
  });
}
let btn = document.querySelector("#searchbtn");
function loading() {
  let load = document.querySelector(".load");
  let notFound = document.querySelector(".notfound");
  btn.addEventListener("click", async function x() {
    load.style.display = "flex";
    btn.disabled = true;
    notFound.style.display = "none";
    try {
      await new Promise(function (resolve) {
        setTimeout(resolve, 3000);
      });

      phones = await getPhones();

      searchData(phones);
    } catch (error) {
      alert(error);
      console.error(error);
    } finally {
      load.style.display = "none";
      btn.disabled = false;
    }
  });
}
function searchData(data) {
  let input = document.querySelector("input#search").value.toLowerCase().trim();
  let notFound = document.querySelector(".notfound");
  let send = [];
  if (input !== "") {
    data.forEach(function (elem) {
      if (
        elem.brand.toLowerCase().trim().includes(input) ||
        elem.model.toLowerCase().trim().includes(input) ||
        String(elem.releaseYear).includes(input)
      ) {
        send.push(elem);
      }
    });
    if (send.length > 0) {
      filter(send);
    } else {
      notFound.style.display = "flex";
    }
  } else {
    filter(data);
  }
}

function enter() {
  let search = document.querySelector("input#search");
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      btn.click();
    }
  });
}

export { resize, loading, enter, showPannel ,showsort};
