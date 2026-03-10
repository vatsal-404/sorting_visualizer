# Sorting Algorithm Visualizer

An interactive **Sorting Algorithm Visualizer** built with **HTML, CSS, and JavaScript** that demonstrates how different sorting algorithms work through animated bar graphs.

The application allows users to generate random arrays or input their own arrays and observe how sorting algorithms rearrange the elements step-by-step.

---

## Demo

LIVE URL : (https://sortingvisualizer1.vercel.app/)

---

## Features

* Random array generation
* Custom user-input arrays
* Adjustable array size slider
* Sorting speed control (0.5× – 2×)
* Real-time comparison counter
* Real-time swap counter
* Animated bar visualization
* Algorithm information panel
* Color-coded visualization for operations

---

## Supported Sorting Algorithms

| Algorithm      | Time Complexity | Space Complexity |
| -------------- | --------------- | ---------------- |
| Bubble Sort    | O(n²)           | O(1)             |
| Selection Sort | O(n²)           | O(1)             |
| Insertion Sort | O(n²)           | O(1)             |
| Merge Sort     | O(n log n)      | O(n)             |
| Quick Sort     | O(n log n)      | O(log n)         |
| Heap Sort      | O(n log n)      | O(1)             |

---

## Visualization Colors

| Color  | Meaning                    |
| ------ | -------------------------- |
| Green  | Normal array elements      |
| Yellow | Elements being compared    |
| Red    | Elements being swapped     |
| Blue   | Pivot element (Quick Sort) |

---

## Project Structure

```
sorting-algorithm-visualizer
│
├── index.html      # Main UI layout
├── style.css       # Styling and animations
├── script.js       # Sorting algorithms and visualization logic
├── demo.gif        # Demo recording (optional)
└── README.md       # Project documentation
```

---

## How to Run

1. Clone the repository

```
git clone https://github.com/vatsal-404/sorting-visualizer.git
```

2. Navigate into the project folder

```
cd sorting-visualizer
```

3. Open the application

```
open index.html
```

Or simply double-click **index.html** in your file explorer.

---

## Technologies Used

* **HTML5**
* **CSS3**
* **JavaScript (Vanilla JS)**

No external libraries or frameworks were used.

---

## Future Improvements

* Add more algorithms (Radix Sort, Counting Sort, Shell Sort)
* Add sound effects during swaps
* Display algorithm performance graphs
* Add step-by-step execution mode
* Mobile responsive layout improvements

---

## Why This Project?

Sorting algorithms are fundamental to computer science. This visualizer helps users **understand how algorithms operate internally** by showing the comparisons, swaps, and pivot selections in real time.

---

## License

This project is open source and available under the **MIT License**.

---

## Author

Developed as a learning project to explore **algorithm visualization and front-end development**.
