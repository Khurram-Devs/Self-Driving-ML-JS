# 🧠 Self-Driving Car Simulation (Vanilla JS)

A browser-based **Self-Driving Car Simulator** built with pure JavaScript, no external libraries or frameworks. Cars navigate using neural networks and sensor input, improving with every generation through genetic mutation.

![Simulation Screenshot](./assets/images/screenshots/screenshot1.png)

## 🚗 Features

- **AI-driven cars** — Each car uses its own neural network to navigate the road and avoid traffic
- **Sensor system** — 8 ray-casting sensors detect road borders and nearby vehicles
- **Collision detection** — Polygon-based intersection testing with roads and other cars
- **Neural network** — Fully custom implementation from scratch (no TensorFlow/PyTorch)
- **Evolution system** — The best-performing brain is saved and mutated for subsequent generations
- **Real-time visualizer** — Network architecture displayed live, showing weights and activations
- **Keyboard control** — Option to drive manually using arrow keys
- **Traffic simulation** — Multiple dummy cars populate the road
- **Persistence** — Best brain saved to `localStorage` for session restoration

## 🛠 Technologies

- **HTML5** — Structural markup
- **CSS3** — Styling and layout
- **Vanilla JavaScript (ES6)** — Core logic, no frameworks
- **Canvas API** — Rendering cars, roads, sensors, and network visualizer
- **No external dependencies** — Zero npm packages required

## 📂 Project Architecture

The project is organized into modular classes, each with a single responsibility:

| File | Purpose |
|---|---|
| `index.html` | Entry point — two canvases (car + network), controls, and script imports |
| `main.js` | Initialization: road, cars, traffic, animation loop, localStorage persistence, save/discard |
| `car.js` | Car class — movement, sensor attachment, neural network, collision detection, drawing |
| `network.js` | NeuralNetwork class (from scratch) — `feedForward` and `mutate` methods; internal `Level` class |
| `sensor.js` | Sensor class — 8 ray-casting sensors, update readings, drawing |
| `controls.js` | Controls class — keyboard input (KEYS) or DUMMY auto-drive mode |
| `road.js` | Road class — lane markings, border drawing, lane center calculation |
| `visualizer.js` | Visualizer class — renders the neural network architecture with weighted connections |
| `utils.js` | Utility functions — `lerp`, line intersection, polygon intersection, RGBA color conversion |

### Neural Network Architecture

- **Input layer**: 8 neurons (one per sensor ray)
- **Hidden layer**: 12 neurons
- **Output layer**: 4 neurons — `forward`, `left`, `right`, `reverse`
- **Activation**: Step function (threshold at bias)
- **Mutation**: Linear interpolation (`lerp`) between current weight and random value `[-1, 1]`, controlled by `amount` parameter

### Evolution Process

1. `N` AI cars start the simulation with randomized brains
2. Each car uses its neural network to navigate based on sensor readings
3. The car traveling farthest (closest to the finish/bottom) is identified as `bestCar`
4. Its brain is saved via `localStorage` and restored at the start of the next generation
5. All other cars receive a **mutated copy** of the best brain (small random perturbations)
6. Over generations, the AI progressively improves at avoiding obstacles and staying on road

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required

### Installation

```bash
# Clone the repository
git clone https://github.com/khurram-devs/Self-Driving-ML-JS.git

# Navigate into the project directory
cd Self-Driving-ML-JS

# No build step or dependencies to install
```

### Running the Simulation

1. Open `index.html` in your browser:
   ```bash
   open index.html
   # or simply double-click the file
   ```

2. The simulation starts automatically with 500 AI cars

3. **Controls**:
   - **Arrow keys** — Drive manually (if keyboard mode is active)
   - **📝 Save button** — Saves the best brain to `localStorage`
   - **🥫 Discard button** — Clears the saved brain from `localStorage`

### How the AI Learns

- Initially, cars have randomized neural networks
- Sensor rays detect road borders (white lines) and nearby traffic
- Sensor outputs (distances/offsets) are fed into the neural network
- Network outputs control car: forward/reverse acceleration and left/right steering
- The car traveling the farthest is selected as the "best"
- Its brain is mutated (small weight perturbations) and passed to the next generation
- After ~50-100 generations, cars typically learn to navigate the road smoothly

## 📜 Available Scripts

No build scripts or npm commands exist — this is a pure HTML/JS project. To modify or run:

- Edit any `.js` file and refresh the browser
- Open the console (`F12`) for debugging
- No compile/build step required

## 🧪 Demo

- **Live Demo**: https://khurram-devs.github.io/Self-Driving-ML-JS/

## 🙏 Tutorial Credit

This project is based on an excellent tutorial by **Radu Mariescu-Istodor** hosted on **freeCodeCamp.org**. Huge thanks for the clear explanation and in-depth learning experience.

## 🛠 Project History

| Commit | Description |
|---|---|
| `3c107bd` | Create README.md |
| `1faa587` | Added Readme |
| `5b7e417` | Tutorial Completion Commit |

## 📄 License

This project is open source. Feel free to use, modify, and distribute this educational project.