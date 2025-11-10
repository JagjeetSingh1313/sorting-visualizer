import React, { useState, useEffect } from "react";
const SortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [compare, setCompare] = useState([]);
  const [sorted, setSorted] = useState([]);
  const generateArray = () => {
    const arr = [];
    for (let i = 0; i < 10; i++) {
      arr.push(Math.floor(Math.random() * 300) + 40);
    }
    setArray(arr);
    setSorted([]);
    setCompare([]);
  };

  useEffect(() => {
    generateArray();
  }, []);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // ✅ Bubble Sort
  const bubbleSort = async () => {
    setSorting(true);
    let arr = [...array];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setCompare([j, j + 1]);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          await sleep(speed);
        }
      }
      setSorted((prev) => [...prev, arr.length - 1 - i]);
    }
    setCompare([]);
    setSorting(false);
  };

  // ✅ Selection Sort
  const selectionSort = async () => {
    setSorting(true);
    let arr = [...array];
    for (let i = 0; i < arr.length; i++) {
      let min = i;
      for (let j = i + 1; j < arr.length; j++) {
        setCompare([min, j]);
        if (arr[j] < arr[min]) min = j;
        await sleep(speed);
      }
      [arr[i], arr[min]] = [arr[min], arr[i]];
      setArray([...arr]);
      setSorted((prev) => [...prev, i]);
    }
    setCompare([]);
    setSorting(false);
  };

  // ✅ Insertion Sort
  const insertionSort = async () => {
    setSorting(true);
    let arr = [...array];
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        setCompare([j, j + 1]);
        arr[j + 1] = arr[j];
        j--;
        setArray([...arr]);
        await sleep(speed);
      }
      arr[j + 1] = key;
      setSorted((prev) => [...prev, i]);
    }
    setCompare([]);
    setSorting(false);
  };

  // ✅ Quick Sort
  const quickSort = async (arr = [...array], left = 0, right = arr.length - 1) => {
    if (left < right) {
      let pivot = arr[right];
      let i = left - 1;
      for (let j = left; j < right; j++) {
        setCompare([j, right]);
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
          await sleep(speed);
        }
      }
      [arr[i + 1], arr[right]] = [arr[right], arr[i + 1]];
      setArray([...arr]);
      setSorted((prev) => [...prev, i + 1]);
      await sleep(speed);

      await quickSort(arr, left, i);
      await quickSort(arr, i + 2, right);
    }
    setCompare([]);
  };

  // ✅ Merge Sort
  const mergeSort = async (arr, l, r) => {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    await mergeSort(arr, l, m);
    await mergeSort(arr, m + 1, r);
    await merge(arr, l, m, r);
  };

  const merge = async (arr, l, m, r) => {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
      setCompare([k]);
      arr[k++] = left[i] < right[j] ? left[i++] : right[j++];
      setArray([...arr]);
      await sleep(speed);
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
    setArray([...arr]);
    setSorted((prev) => [...prev, k]);
  };
 return (
    <div style={{ textAlign: "center", background: "black", height: "100vh", color: "white", paddingTop: "20px" }}>
      <h1>🔥 Sorting Visualizer</h1>

      <button onClick={generateArray} disabled={sorting}>Generate New Array</button> &nbsp;
      <button onClick={bubbleSort} disabled={sorting}>Bubble Sort</button> &nbsp;
      <button onClick={selectionSort} disabled={sorting}>Selection Sort</button> &nbsp;
      <button onClick={insertionSort} disabled={sorting}>Insertion Sort</button> &nbsp;
      <button onClick={() => quickSort()} disabled={sorting}>Quick Sort</button> &nbsp;
      <button onClick={() => mergeSort([...array], 0, array.length - 1)} disabled={sorting}>Merge Sort</button>

      <br /><br />

      <input type="range" min="50" max="1000" value={speed} onChange={(e) => setSpeed(e.target.value)} />
      <span> Speed: {speed} ms</span>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: "350px", marginTop: "20px", gap: "5px" }}>
        {array.map((value, index) => (
          <div
            key={index}
            style={{
              height: `${value}px`,
              width: "40px",
              background:
                compare.includes(index)
                  ? "red"
                  : sorted.includes(index)
                  ? "lime"
                  : "cyan",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              color: "black",
              fontWeight: "bold",
            }}
          >
            {value}
          </div>
        ))}
      </div>
      <h3>
        🔴 Comparing &nbsp; 🟢 Sorted &nbsp; 🔵 Unsorted
      </h3>
    </div>
  );
};
export default SortingVisualizer;
