// 多种排序算法实现

// 冒泡排序
function bubbleSort(arr) {
    const array = [...arr];
    const len = array.length;
    
    for (let i = 0; i < len - 1; i++) {
        for (let j = 0; j < len - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                // 交换元素
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
            }
        }
    }
    
    return array;
}

// 选择排序
function selectionSort(arr) {
    const array = [...arr];
    const len = array.length;
    
    for (let i = 0; i < len - 1; i++) {
        let minIndex = i;
        
        for (let j = i + 1; j < len; j++) {
            if (array[j] < array[minIndex]) {
                minIndex = j;
            }
        }
        
        if (minIndex !== i) {
            [array[i], array[minIndex]] = [array[minIndex], array[i]];
        }
    }
    
    return array;
}

// 插入排序
function insertionSort(arr) {
    const array = [...arr];
    const len = array.length;
    
    for (let i = 1; i < len; i++) {
        const key = array[i];
        let j = i - 1;
        
        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            j--;
        }
        
        array[j + 1] = key;
    }
    
    return array;
}

// 快速排序
function quickSort(arr) {
    const array = [...arr];
    
    if (array.length <= 1) {
        return array;
    }
    
    const pivot = array[Math.floor(array.length / 2)];
    const left = array.filter(x => x < pivot);
    const middle = array.filter(x => x === pivot);
    const right = array.filter(x => x > pivot);
    
    return [...quickSort(left), ...middle, ...quickSort(right)];
}

// 归并排序
function mergeSort(arr) {
    const array = [...arr];
    
    if (array.length <= 1) {
        return array;
    }
    
    const mid = Math.floor(array.length / 2);
    const left = mergeSort(array.slice(0, mid));
    const right = mergeSort(array.slice(mid));
    
    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }
    
    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}

// 堆排序
function heapSort(arr) {
    const array = [...arr];
    const len = array.length;
    
    // 构建最大堆
    for (let i = Math.floor(len / 2) - 1; i >= 0; i--) {
        heapify(array, len, i);
    }
    
    // 逐个提取元素
    for (let i = len - 1; i > 0; i--) {
        [array[0], array[i]] = [array[i], array[0]];
        heapify(array, i, 0);
    }
    
    return array;
}

function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}

// 计数排序
function countSort(arr) {
    if (arr.length <= 1) {
        return [...arr];
    }
    
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const range = max - min + 1;
    const count = new Array(range).fill(0);
    const output = new Array(arr.length);
    
    // 统计每个元素出现的次数
    for (let i = 0; i < arr.length; i++) {
        count[arr[i] - min]++;
    }
    
    // 计算累积次数
    for (let i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组
    for (let i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    return output;
}

// 基数排序
function radixSort(arr) {
    const array = [...arr];
    
    if (array.length <= 1) {
        return array;
    }
    
    const max = Math.max(...array);
    const maxDigits = Math.floor(Math.log10(max)) + 1;
    
    for (let digit = 0; digit < maxDigits; digit++) {
        countingSortByDigit(array, digit);
    }
    
    return array;
}

function countingSortByDigit(arr, digit) {
    const n = arr.length;
    const output = new Array(n).fill(0);
    const count = new Array(10).fill(0);
    const divisor = Math.pow(10, digit);
    
    // 统计每个数字出现的次数
    for (let i = 0; i < n; i++) {
        const digitValue = Math.floor((arr[i] / divisor) % 10);
        count[digitValue]++;
    }
    
    // 计算累积次数
    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组
    for (let i = n - 1; i >= 0; i--) {
        const digitValue = Math.floor((arr[i] / divisor) % 10);
        output[count[digitValue] - 1] = arr[i];
        count[digitValue]--;
    }
    
    // 复制到原数组
    for (let i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}

// 测试数据
const testArray = [64, 34, 25, 12, 22, 11, 90, 88, 76, 50, 45, 33, 22, 11, 5];

// 测试所有排序算法
console.log("Original array:", testArray);
console.log("Bubble sort:", bubbleSort(testArray));
console.log("Selection sort:", selectionSort(testArray));
console.log("Insertion sort:", insertionSort(testArray));
console.log("Quick sort:", quickSort(testArray));
console.log("Merge sort:", mergeSort(testArray));
console.log("Heap sort:", heapSort(testArray));
console.log("Count sort:", countSort(testArray));
console.log("Radix sort:", radixSort(testArray));
