const arr = [64, 25, 12, 22, 11]

function selectionSort(arr) {
    for (let i=0; i<arr.length; i++) {
        let minIndex = i;
        for(let j= i+1; j< arr.length;j++) {
            if(arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        console.log(arr)
    }

    return arr
}

// selectionSort(arr);
// console.log('selection',arr); 

function bubbleSort(arr) {
    for(let i = 0; i < arr.length -1; i ++) {
        let swaped = false 
        for(let j =0; j < arr.length - 1 - i; j ++) {
            console.log(arr[j], arr[j+1])
            console.log(arr)
            if(arr[j] > arr[j+1]) {
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                swaped = true;
            }
        }
        if(!swaped) break;
    }
}
// bubbleSort(arr)
// console.log(arr)

function insertionSort(arr) {
    for(let i = 1; i< arr.length; i++) {
        let current = arr[i];
        let j = i -1 ;
        console.log('current', current)
        console.log('arr', arr)
        // Move elements of arr[0..i-1], that are greater than current,
        // to one position ahead of their current position
        while(j >= 0 && arr[j] > current) {
            // console.log('j', j, 'arr[j]', arr[j], arr[j+1])
            arr[j+1] = arr[j]
            console.log('árr while',arr)
            j--;
        }
        arr[j+1] = current;
        console.log(arr)
    }
}

// insertionSort(arr);
// console.log('insertion', arr);

function quickSort(arr) {
    if( arr.length <= 1 ) return arr 
    let pivotI = Math.floor(arr.length / 2); 
    let pivotValue = arr[pivotI];
    let left = [] 
    let right = []

    // console.log('pivotI', pivotI, 'pivotValue', pivotValue)
    for(let i=0; i< arr.length; i++) {
        if(i === pivotI) continue;
        if(arr[i] < pivotValue) {
            left.push(arr[i])
        } else {
            right.push(arr[i])
        }
    }

    console.log('left', left, 'right', right, 'pivotValue', pivotValue)
    return [...quickSort(left), pivotValue, ...quickSort(right)]
    
}
// const re = quickSort(arr); //[64, 25, 12, 22, 11]
// console.log('quick', re);

function binarySearch(arr,target,left=0,right= arr.length - 1) {
    console.log('tar',target)
    console.log('left',left)
    console.log('r',right)
    let mid = Math.floor((left + right)/2)
    console.log('mid',mid)

    if(arr[mid] === target ) return mid 
    if(target > arr[mid]) return binarySearch(arr,target,left=mid+1,right)
    if(target < arr[mid]) return binarySearch(arr,target,left,right=mid-1) 
}

// console.log(binarySearch([1, 3, 5, 7, 9], 9)); // 3


function mertSort(arr) {
    console.log('arr',arr)
    if(arr.length <= 1) return arr

    let mid = Math.floor(arr.length/2)

    let left = mertSort(arr.slice(0,mid))
    let right = mertSort(arr.slice(mid))

    return merge(left,right)    
}

function merge(left,right) {
    console.log('merge')
    console.log('left', left)
    console.log('right', right)

    let result = []
    let i = 0 ; let j =0 

    while(i < left.length && j < right.length) {
        if(left[i] <= right[j]) {
            result.push(left[i])
            i++
        } else {
            result.push(right[j])
            j++
        }
    }

    console.log('re',result)
    return result.concat(left.slice(i)).concat(right.slice(j))

}
const sorted = mertSort([38, 27, 43, 3, 9, 82, 10])
console.log('mergeSort', sorted)

