const farm = document.getElementById("farm");

let money = 100;
let xp = 0;
let level = 1;

let selectedSeed = null;

function updateUI(){

  document.getElementById("money").innerText = money;
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;

}

function addXP(value){

  xp += value;

  if(xp >= level * 100){

    xp = 0;
    level++;

    alert("🎉 Você subiu para o nível " + level);

  }

  updateUI();

}

function selectSeed(name,cost,sell,time){

  selectedSeed = {
    name,
    cost,
    sell,
    time
  };

  alert("🌱 Você selecionou " + name);

}

for(let i = 0; i < 20; i++){

  const plot = document.createElement("div");

  plot.classList.add("plot");
  plot.innerText = "Terra";

  plot.dataset.state = "empty";

  plot.addEventListener("click",()=>{

    if(plot.dataset.state === "empty"){

      if(!selectedSeed){

        alert("Escolha uma planta!");
        return;

      }

      if(money < selectedSeed.cost){

        alert("Dinheiro insuficiente!");
        return;

      }

      money -= selectedSeed.cost;

      updateUI();

      plot.dataset.state = "growing";
      plot.innerText = "🌱 " + selectedSeed.name;

      setTimeout(()=>{

        plot.dataset.state = "ready";
        plot.dataset.value = selectedSeed.sell;

        plot.innerText = "✅ Colher";

      }, selectedSeed.time);

    }

    else if(plot.dataset.state === "ready"){

      const value = Number(plot.dataset.value);

      money += value;

      addXP(25);

      plot.dataset.state = "empty";
      plot.innerText = "Terra";

      updateUI();

      alert("🌾 Colheita vendida por R$ " + value);

    }

  });

  farm.appendChild(plot);

}

function buyAnimal(name,cost,sell){

  if(money < cost){

    alert("Dinheiro insuficiente!");
    return;

  }

  money -= cost;

  updateUI();

  alert("🐾 Você comprou um(a) " + name);

  setTimeout(()=>{

    money += sell;

    addXP(40);

    updateUI();

    alert("💰 Você vendeu " + name + " por R$ " + sell);

  },5000);

}

updateUI();