const list = document.querySelector(".list");
const select = document.querySelector("select");

let API = "https://countries-api-abhishek.vercel.app/countries";

fetch(API)
  .then((res) => res.json())
  .then(({ data }) => {
    select.addEventListener("input", (e) => {
      let value = e.target.value;

      getFlags(
        data.sort((a, z) =>
          value === "a-z"
            ? a.name.localeCompare(z.name)
            : value === "z-a"
              ? z.name.localeCompare(a.name)
              : value === "population"
                ? a.population - z.population
                : 0,
        ),
      );
    });
    getFlags(data);
    console.log(data);
  });


function getFlags(data) {
  list.innerHTML = "";

  data.forEach((el) => {
    const card = document.createElement("div");
    card.classList.add("card");
    const img = document.createElement("img");
    img.src = el.flag;
    const text = document.createElement("div");
    text.classList.add("text");
    const name = document.createElement("h1");
    name.textContent = `Страна: ${el.name}`;
    const region = document.createElement("h2");
    region.textContent = `Регион: ${el.region}`;
    const population = document.createElement("p");
    population.textContent = `Население: ${el.population}`;
    const button = document.createElement("button");
    button.textContent = "Подробнее";

    text.append(name);
    text.append(region);
    text.append(population);
    text.append(button);
    card.append(img);
    card.append(text);
    list.append(card);
  });
}
