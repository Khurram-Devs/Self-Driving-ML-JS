const carCanvas = document.querySelector("#carCanvas");
carCanvas.width = window.innerWidth * 0.65;

const networkCanvas = document.querySelector("#networkCanvas");
networkCanvas.width = window.innerWidth * 0.3;

const carCtx = carCanvas.getContext("2d");
const networkCtx = networkCanvas.getContext("2d");

const road = new Road(carCanvas.width / 2, carCanvas.width * 0.9);

const N = 500;
const cars = generateCars(N);

let bestCar = cars[0];

if (localStorage.getItem("bestBrain")) {
  for (let i = 0; i < cars.length; i++) {
    cars[i].brain = JSON.parse(localStorage.getItem("bestBrain"));
    if (i != 0) {
      NeuralNetwork.mutate(cars[i].brain, 0.1);
    }
  }
}
const traffic = [
  new Car(road.getLaneCenter(0), -100, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -200, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -300, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(6), -400, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -500, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(5), -600, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(3), -700, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(5), -800, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(3), -900, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(1), -1000, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(6), -1100, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -1200, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(5), -1300, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(3), -1400, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -1500, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(3), -1600, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(2), -1700, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -1800, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -1900, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(5), -2000, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(4), -2100, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -2200, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -2300, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(2), -2400, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -2500, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -2600, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(2), -2700, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -2800, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(1), -2900, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(2), -0, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(1), -100, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(1), -200, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(6), -300, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(3), -400, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -500, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(1), -600, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -700, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(5), -800, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(6), -900, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -1000, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -1100, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(2), -1200, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -1300, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -1400, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -1500, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(6), -1600, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(1), -1700, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -1800, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(5), -1900, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(3), -2000, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(4), -2100, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(2), -2200, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -2300, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(6), -2400, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(2), -2500, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -2600, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(7), -2700, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(4), -2800, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(0), -2900, 30, 50, "DUMMY", 2, getRandomColor()),
  new Car(road.getLaneCenter(1), -3000, 30, 50, "DUMMY", 2, getRandomColor()),
];

animate();

function save() {
  localStorage.setItem("bestBrain", JSON.stringify(bestCar.brain));
}

function discard() {
  localStorage.removeItem("bestBrain");
}

function generateCars(N) {
  const cars = [];

  for (let i = 1; i <= N; i++) {
    cars.push(new Car(road.getLaneCenter(2), 100, 30, 50, "AI"));
  }
  return cars;
}

function animate(time) {
  for (let i = 0; i < traffic.length; i++) {
    traffic[i].update(road.borders, []);
  }
  for (let i = 0; i < cars.length; i++) {
    cars[i].update(road.borders, traffic);
  }

  bestCar = cars.find((c) => c.y == Math.min(...cars.map((c) => c.y)));

  carCanvas.height = window.innerHeight;
  networkCanvas.height = window.innerHeight;
  carCtx.save();
  carCtx.translate(0, -bestCar.y + carCanvas.height * 0.8);

  road.draw(carCtx);
  for (let i = 0; i < traffic.length; i++) {
    traffic[i].draw(carCtx, "red");
  }

  carCtx.globalAlpha = 0.2;
  for (let i = 0; i < cars.length; i++) {
    cars[i].draw(carCtx);
  }
  carCtx.globalAlpha = 1;
  bestCar.draw(carCtx, true);

  carCtx.restore();

  networkCtx.lineDashOffset = -time / 90;
  Visualizer.drawNetwork(networkCtx, bestCar.brain);
  requestAnimationFrame(animate);
}
