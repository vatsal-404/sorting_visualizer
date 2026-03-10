document.addEventListener("DOMContentLoaded", function () {
  let array = [];

  let comparisons = 0;
  let swaps = 0;

  let baseDelay = 120;
  let speedMultiplier = 1;

  const sizeSlider = document.getElementById("size");
  const sizeValue = document.getElementById("sizeValue");
  const algoSelect = document.getElementById("algo");
  const algoInfo = {
    bubble: {
      title: "Bubble Sort",
      desc: "Repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
      time: "O(n²)",
      space: "O(1)",
    },

    selection: {
      title: "Selection Sort",
      desc: "Finds the smallest element and places it at the correct position.",
      time: "O(n²)",
      space: "O(1)",
    },

    insertion: {
      title: "Insertion Sort",
      desc: "Builds the sorted array one element at a time.",
      time: "O(n²)",
      space: "O(1)",
    },

    merge: {
      title: "Merge Sort",
      desc: "Divide and conquer algorithm that splits and merges arrays.",
      time: "O(n log n)",
      space: "O(n)",
    },

    quick: {
      title: "Quick Sort",
      desc: "Uses a pivot to partition the array into smaller parts.",
      time: "O(n log n)",
      space: "O(log n)",
    },

    heap: {
      title: "Heap Sort",
      desc: "Uses a binary heap structure to sort elements.",
      time: "O(n log n)",
      space: "O(1)",
    },
  };
  algoSelect.addEventListener("change", function () {
    let algo = this.value;

    document.getElementById("algoTitle").innerText = algoInfo[algo].title;
    document.getElementById("algoDesc").innerText = algoInfo[algo].desc;
    document.getElementById("timeComplexity").innerText = algoInfo[algo].time;
    document.getElementById("spaceComplexity").innerText = algoInfo[algo].space;
  });
  sizeSlider.addEventListener("input", function () {
    sizeValue.innerText = this.value;
    generateArray();
  });

  document.getElementById("speed").addEventListener("change", function () {
    speedMultiplier = parseFloat(this.value);
  });

  function sleep() {
    return new Promise((resolve) =>
      setTimeout(resolve, baseDelay * speedMultiplier),
    );
  }

  function generateArray() {
    array = [];

    const container = document.getElementById("array-container");
    container.innerHTML = "";

    let size = sizeSlider.value;

    for (let i = 0; i < size; i++) {
      let val = Math.floor(Math.random() * 100) + 5;
      array.push(val);

      let bar = document.createElement("div");
      bar.classList.add("bar");
      bar.style.height = val * 4 + "px";

      container.appendChild(bar);
    }

    resetStats();
  }

  window.generateArray = generateArray;

  function loadUserArray() {
    let input = document.getElementById("userArray").value;

    if (input.trim() === "") {
      alert("Enter numbers separated by commas");
      return;
    }

    array = input.split(",").map(Number);

    if (array.some(isNaN)) {
      alert("Invalid numbers");
      return;
    }

    const container = document.getElementById("array-container");
    container.innerHTML = "";

    array.forEach((v) => {
      let bar = document.createElement("div");
      bar.classList.add("bar");
      bar.style.height = v * 4 + "px";
      container.appendChild(bar);
    });

    sizeValue.innerText = array.length;
    resetStats();
  }

  window.loadUserArray = loadUserArray;

  function resetStats() {
    comparisons = 0;
    swaps = 0;

    document.getElementById("comp").innerText = 0;
    document.getElementById("swap").innerText = 0;
  }

  function comp() {
    comparisons++;
    document.getElementById("comp").innerText = comparisons;
  }

  function swp() {
    swaps++;
    document.getElementById("swap").innerText = swaps;
  }

  function getBars() {
    return document.getElementsByClassName("bar");
  }

  function updateBars() {
    let bars = getBars();

    for (let i = 0; i < array.length; i++) {
      bars[i].style.height = array[i] * 4 + "px";
    }
  }

  async function startSort() {
    let algo = algoSelect.value;

    if (algo === "bubble") await bubbleSort();
    if (algo === "selection") await selectionSort();
    if (algo === "insertion") await insertionSort();
    if (algo === "merge") await mergeSort(0, array.length - 1);
    if (algo === "quick") await quickSort(0, array.length - 1);
    if (algo === "heap") await heapSort();
  }

  window.startSort = startSort;

  async function bubbleSort() {
    let bars = getBars();

    for (let i = 0; i < array.length; i++) {
      for (let j = 0; j < array.length - i - 1; j++) {
        comp();

        bars[j].classList.add("compare");
        bars[j + 1].classList.add("compare");

        await sleep();

        if (array[j] > array[j + 1]) {
          swp();

          bars[j].classList.add("swap");
          bars[j + 1].classList.add("swap");

          let t = array[j];
          array[j] = array[j + 1];
          array[j + 1] = t;

          updateBars();
        }

        bars[j].classList.remove("compare", "swap");
        bars[j + 1].classList.remove("compare", "swap");
      }
    }
  }

  async function selectionSort() {
    for (let i = 0; i < array.length; i++) {
      let min = i;

      for (let j = i + 1; j < array.length; j++) {
        comp();
        await sleep();

        if (array[j] < array[min]) min = j;
      }

      if (min !== i) {
        swp();

        let t = array[i];
        array[i] = array[min];
        array[min] = t;

        updateBars();
      }
    }
  }

  async function insertionSort() {
    for (let i = 1; i < array.length; i++) {
      let key = array[i];
      let j = i - 1;

      while (j >= 0 && array[j] > key) {
        comp();

        array[j + 1] = array[j];
        j--;

        updateBars();
        await sleep();
      }

      array[j + 1] = key;
      updateBars();
    }
  }

  async function mergeSort(l, r) {
    if (l >= r) return;

    let m = Math.floor((l + r) / 2);

    await mergeSort(l, m);
    await mergeSort(m + 1, r);

    await merge(l, m, r);
  }

  async function merge(l, m, r) {
    let left = array.slice(l, m + 1);
    let right = array.slice(m + 1, r + 1);

    let i = 0,
      j = 0,
      k = l;

    while (i < left.length && j < right.length) {
      comp();
      await sleep();

      if (left[i] <= right[j]) array[k] = left[i++];
      else array[k] = right[j++];

      k++;
      updateBars();
    }

    while (i < left.length) {
      array[k++] = left[i++];
      updateBars();
    }
    while (j < right.length) {
      array[k++] = right[j++];
      updateBars();
    }
  }

  async function quickSort(l, r) {
    if (l >= r) return;

    let p = await partition(l, r);

    await quickSort(l, p - 1);
    await quickSort(p + 1, r);
  }

  async function partition(l, r) {
    let pivot = array[r];
    let i = l - 1;

    for (let j = l; j < r; j++) {
      comp();
      await sleep();

      if (array[j] < pivot) {
        i++;

        swp();

        let t = array[i];
        array[i] = array[j];
        array[j] = t;

        updateBars();
      }
    }

    let t = array[i + 1];
    array[i + 1] = array[r];
    array[r] = t;

    updateBars();

    return i + 1;
  }

  async function heapSort() {
    let n = array.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);

    for (let i = n - 1; i > 0; i--) {
      swp();

      let t = array[0];
      array[0] = array[i];
      array[i] = t;

      updateBars();

      await heapify(i, 0);
    }
  }

  async function heapify(n, i) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n && array[l] > array[largest]) largest = l;
    if (r < n && array[r] > array[largest]) largest = r;

    if (largest !== i) {
      swp();

      let t = array[i];
      array[i] = array[largest];
      array[largest] = t;

      updateBars();

      await sleep();

      await heapify(n, largest);
    }
  }

  generateArray();
});
