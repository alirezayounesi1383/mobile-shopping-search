function readData(phones) {
  let box = document.querySelector("div.founded");
  let cards = "";
  phones.forEach(function (elem) {
    cards += `
    <div
          class="item d-flex align-items-center justify-content-center border-2 border rounded-5 p-2 gap-1"
        >
          <div class="phone col-4 text-center">
            <img
              src="./assets/images/${elem.brand}.png"
              alt="phoneimage"
              class="col-12 object-fit-contain"
            />
          </div>
          <div
            class="info col-8 d-flex align-items-start justify-content-center flex-column gap-2"
          >
          <span class=" rounded-3 p-1 text-bg-primary">${elem.brand}</span>
            <p class="name fw-medium fs-5"> ${elem.model}</p>
            <div
              class="items col-12 d-flex align-items-center justify-content-center gap-1"
            >
              <div
                class="ram d-flex align-items-center gap-1 p-1 rounded-2 col-4"
              >
                <span class="fas fa-microchip text-primary"></span>
                <div class="num">
                  <p>${elem.ramGB[0]}GB</p>
                  <span>RAM</span>
                </div>
              </div>
              <div
                class="hard d-flex align-items-center gap-1 p-1 rounded-2 col-4"
              >
                <span class="fas fa-database text-primary"></span>
                <div class="num">
                  <p>${elem.storageGB[0]}GB</p>
                  <span>Storage</span>
                </div>
              </div>
              <div
                class="display d-flex align-items-center gap-1 p-1 rounded-2 col-4"
              >
                <span class="fas fa-mobile-alt text-primary"></span>
                <div class="num">
                  <p>${elem.displaySize}"</p>
                  <span>Display</span>
                </div>
              </div>
            </div>
            <span class="dolor fw-bold">$${elem.launchPriceUSD}</span>
            <button class="ok btn btn-outline-primary rounded-5 col-12">
              view specs <span class="fas fa-arrow-right"></span>
            </button>
          </div>
        </div>
    `;
  });
  box.innerHTML = cards;
}

export { readData };
