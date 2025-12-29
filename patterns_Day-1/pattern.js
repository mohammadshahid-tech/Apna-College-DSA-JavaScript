/*
Printing numbers 1234 on 4 different lines
1234
1234
1234
1234

Outer loop (i) → controls number of lines

Inner loop (j) → builds content of each line

Use a string variable (line) to store values before printing
 */
/*
const number = 4;
for (i = 1; i <= number; i++) {
let line ='';
    for (j = 1; j <= number; j++) {
            line+=j
    }
console.log(line);
}
 */

/*
Printing stars **** on 4 different lines
****
****
****
****

const number = 4;
for (i = 1; i <= number; i++) {
let line ='';
    for (j = 1; j <= number; j++) {
            line+='*'
    }
console.log(line);
}
 */

/*
Write a JavaScript program to print a right-angled triangle using *, where the number of rows is 4.
const number = 4;
for (i = 1; i <= number; i++) {
let line ='';
    for (j = 1; j <= i; j++) {
            line+='*'
    }
console.log(line);
}
*/

/*
Write a JavaScript program to print a reverse right-angled triangle using *, starting with 4 stars.
const number = 4;
for (i = number; i >0; i--) {
let line ='';
    for (j = 1; j <= i; j++) {
            line+='*'
    }
console.log(line);
}
*/

/*
Write a JavaScript program to print the alphabets from A to D using a for loop 4 times
const number = 'A';
const charCode=number.charCodeAt(0)

for (i = charCode; i <= 68; i++) {
let line ='';
    for (j = charCode; j <= 68; j++) {
            line+=String.fromCharCode(j)
    }
console.log(line);
}
*/

/*
Write a JavaScript program to print numbers from 1 to 9 in a 3×3 matrix format.
let n=1

for (i = 1; i <= 3; i++) {
let line ='';
    for (j = 1; j <= 3; j++) {
            line+=n
            n++
    }
console.log(line);
}
*/


/*
*/

/*
const n = 4;

for (i = 0; i < n; i++) {
let count=''
    for (j = 0; j <= n - i + 1; j++) {
count+=' '
    }
    for (j = 1; j <= i + 1; j++) {
count+=j
    }
    for (j = i; j > 0; j--) {
count+=j
    }
    console.log(count);
}
*/
/*

const n = 55;
const mid = Math.ceil(n / 2)
let pattern;
for (let i = 1; i <= mid; i++) {

    pattern = '';
    for (j = 1; j <= (mid - i); j++) {
        pattern += ' '
    }
    pattern+='*'

    for (k = 1; k <= i-1; k++) {
        //  pattern += ' '
         pattern+=' *'
    }
console.log(pattern);
}


for (let i = 1; i <= (mid-1); i++) {

    pattern ='';
    for (j = 1; j <= i; j++) {
        pattern+=' '
    }
    pattern+='*'
     for (k = 1; k <= (mid-1-i); k++) {
        //  pattern += ' '
         pattern+=' *'
    }
    
console.log(pattern);
}
*/

/*

let pattern
const n = 22;
const mid=Math.ceil(n/2);
const numberOfArrow = 2

for (let index = 0; index < numberOfArrow; index++) {
    
    
for (i = 1; i <= mid; i++) {
     pattern = ''
    for (let j = 1; j <= (2*i-i-1); j++) {
        pattern += ' ';
    }
    pattern += '*'

//     for (k = n; k >= 1; k--) {
//     pattern = '';
//     pattern += ' '
// }
    console.log(pattern);

}

for (let i = 1; i <= (mid-1); i++) {
    pattern=''
    for(j=1;j<=(mid-1-i);j++){
        pattern += ' ';
    }
    pattern += '*'
    console.log(pattern);
}
}

*/

/*
const row = 12;
const col = 15;
let pattern
for (let i = 1; i <= row; i++) {
    pattern = '';
    for (let j = 1; j <= col; j++) {
        if (i === 1 || i === (row)) {
            pattern += '*'
        } else {
            pattern += '*'
            for (k = 1; k < (col - 2); k++) {
                pattern += ' '
            }
            pattern += '*\n'
        }
    }
    console.log(pattern);
}
*/


/*
const n=4;
let number=1;
let pattern;
for (let i = 1; i <= n; i++) {
    pattern='';
    for (let j = 1; j <= n-i; j++) {
        pattern+=' '
    }
    pattern+=number
   
    for (let k = 1; k <= i-1; k++) {
        pattern+=` ${number}`
    }
     number++
    console.log(pattern);
}
*/

/*
const n=9;
let pattern;
let number=1;
for (let i = 1; i <=n; i++) {
    pattern='';
    for (let k = 1; k <=i; k++) {
       pattern+=number
    }
    number++
    console.log(pattern);
}
*/

/*
const n=4;
let pattern;

for (let i = 1; i<=n; i++) {
    pattern='';
    let number=1;
    for (let k = n; k>=i; k--) {
       pattern+=number
        number++
    }
    console.log(pattern);
}
*/

/*
*/

/*
*/

/*
 */

/*
 */
