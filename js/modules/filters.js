import { sorting } from "./sort.js";
let notFounded = document.querySelector(".notfound");
let box = document.querySelector("div.founded");
let filtering;

function notFound() {
  box.innerHTML = "";
  notFounded.style.display = "flex";
}
function filter(data) {
  filtering = [];
  priceFilter(data);
}
function priceFilter(prices) {
  let filtered;
  let min = document.querySelector("input#min").value;
  let max = document.querySelector("input#max").value;
  let price;
  if (min !== "" || max !== "") {
    filtering.push(true);
  }
  if (min !== "" && max !== "") {
    min = Number(min);
    max = Number(max);
    filtered = prices.filter((elem) => {
      price = elem.launchPriceUSD;
      return price >= min && price <= max;
    });
    if (filtered.length > 0) {
      brandsFilter(filtered);
    } else {
      notFound();
    }
  } else if (min !== "" && max === "") {
    min = Number(min);

    filtered = prices.filter((elem) => {
      price = elem.launchPriceUSD;
      return price >= min;
    });
    if (filtered.length > 0) {
      brandsFilter(filtered);
    } else {
      notFound();
    }
  } else if (min === "" && max !== "") {
    max = Number(max);
    filtered = prices.filter((elem) => {
      price = elem.launchPriceUSD;
      return price <= max;
    });
    if (filtered.length > 0) {
      brandsFilter(filtered);
    } else {
      notFound();
    }
  } else {
    brandsFilter(prices);
  }
}
function brandsFilter(phones) {
  let brand = [...document.querySelectorAll("div#comOptions label input")];
  let check = brand.some((elem) => {
    return elem.checked === true;
  });
  let filter = [];
  let filtered;
  if (check) {
    filtering.push(true);
    brand.forEach((elem) => {
      if (elem.checked) {
        filter.push(elem.title.toLowerCase());
      }
    });
    filtered = phones.filter((items) => {
      let flag = filter.some((elem) => {
        return elem === items.brand.toLowerCase();
      });
      return flag;
    });
    if (filtered.length > 0) {
      ramFilter(filtered);
    } else {
      notFound();
    }
  } else {
    ramFilter(phones);
  }
}
function ramFilter(phones) {
  let ram = [...document.querySelectorAll("div.ram label input")];

  let check = ram.some((elem) => {
    return elem.checked === true;
  });
  let ramgb = [];
  let filtered;
  if (check) {
    filtering.push(true);
    ram.forEach((elem) => {
      if (elem.checked) {
        ramgb.push(Number(elem.name));
      }
    });

    filtered = phones.filter((items) => {
      let flag = ramgb.some((elem) => {
        return elem === items.ramGB[0];
      });
      return flag;
    });
    if (filtered.length > 0) {
      storageFilter(filtered);
    } else {
      notFound();
    }
  } else {
    storageFilter(phones);
  }
}
function storageFilter(phones) {
  let storage = [...document.querySelectorAll("div.storage label input")];

  let check = storage.some((elem) => {
    return elem.checked === true;
  });
  let storagegb = [];
  let filtered;
  if (check) {
    filtering.push(true);
    storage.forEach((elem) => {
      if (elem.checked) {
        storagegb.push(Number(elem.name));
      }
    });
    filtered = phones.filter((items) => {
      let flag = storagegb.some((elem) => {
        return elem === items.storageGB[0];
      });
      return flag;
    });
    if (filtered.length > 0) {
      sorting(filtered);
    } else {
      notFound();
    }
  } else {
    let input = document.querySelector("input#search").value;
    if (!filtering.includes(true) && input == "") {
      alert("enter a vlaue or filter");
    } else {
      sorting(phones);
    }
  }
}
export { filter };
