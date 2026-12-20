let getPhones = async function () {
  try {
    let res = await fetch("./data/db.json");

    if (res.status === 200) {
      let data = await res.json();
      return data.phones;
    } else {
      throw new Error("failed to find!!!");
    }
  } catch (error) {
    throw error;
  }
};

export { getPhones };
