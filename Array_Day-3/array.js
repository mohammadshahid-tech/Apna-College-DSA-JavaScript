
/*
const arr=[12,55,45,32,1,7,8,56,33,11]
getMinAndMaxValue(arr)
function getMinAndMaxValue(arr){
let min=Infinity;
let indexmin=-Infinity;
let indexmax=Infinity;
let max=-Infinity;

for(const [index,value] of Object.entries(arr)) {
    if (min>value) {
        min=value
        indexmin=index
    }
    if (max<value) {
        max=value
        indexmax=index
    }


}
console.log(min,indexmin);
console.log(max,indexmax);

}
 */

/*
//Linear Search 

const array1=[4,2,7,1,2,5]
const target=8;
const result = linearSearch(array1,target)
console.log(result);
function linearSearch(arr,target){
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]==target) {
            return i;
        }
    }
    return -1;
} */


/*
//Reverse an Array (2 pointer approach)
const array2 = [4, 2, 7, 1, 2, 5,9]
const size = array2.length
console.log(size);

function reverseArray(arr, size) {

let start = 0, end = size - 1

while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]]
    start++;
    end--;
}
}
reverseArray(array2,size)
console.log(array2);
*/

//WAF to calculate sum & product of all numbers in an array
/*
const sum=(a,b)=> a + b
const product=(a,b)=> a * b
 */
//WAF to swap the max & min numbers in an array
/*
const array2 = [4, 2, 7, 1, 2, 5,9]
swapMaxAndMin(array2)
function swapMaxAndMin(arr) {
    let maxNumber = -Infinity;
    let indexmax,indexmin
    let minNumber = Infinity;
    let max, min
    for (let i = 0; i < arr.length; i++) {
        if (maxNumber < arr[i]) {
            maxNumber = arr[i]
            indexmax=i
        }
        if (minNumber > arr[i]) {
            minNumber = arr[i]
            indexmin=i
        }
        
    }
    [arr[indexmax],arr[indexmin]]= [arr[indexmin],arr[indexmax]]
    console.log(maxNumber);
    console.log(minNumber);
   
}
 console.log(array2); 
 */
//WAF to print all the unique values in an array

/*
const array2 = [4, 2, 7,7,9,1, 1, 2, 5,9]
const frequency={}
const result=[]

for(const item of array2){
    if (frequency[item]=== undefined) {
        frequency[item]=1
    }else{
        frequency[item]=frequency[item] + 1
    }
    //in short
// frequency[item]=(frequency[item]??0)+1
}
console.log(frequency);

for(const [key,val] of Object.entries(frequency)){
    if(val===1){
        result.push(key)
    }
}
console.log(result);
 */

//WAF to print intersection of 2 arrays

