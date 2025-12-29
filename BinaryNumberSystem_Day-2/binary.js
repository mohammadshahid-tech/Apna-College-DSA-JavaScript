
/*
                        BINARY SYSTEM
A number system is a way to represent numbers.

System	        Base	    Digits Used
Decimal	        10	            0–9
Binary	        2	            0, 1
Octal	        8	            0–7
Hexadecimal	    16	            0–9, A–F
👉 Computer understands only Binary (0 & 1)

2️⃣ Why Computer Uses Binary?
Because hardware works on:
ON / OFF
True / False
High Voltage / Low Voltage
So:
ON = 1
OFF = 0

| Position | 2³ | 2² | 2¹ | 2⁰ |
| -------- | -- | -- | -- | -- |
| Value    | 8  | 4  | 2  | 1  |
Example:
Binary 1011
= 1×8 + 0×4 + 1×2 + 1×1
= 11 (Decimal)

4️⃣ Decimal ➜ Binary Conversion
Method: Repeated Division by 2

Example: Convert 13 to Binary
13 ÷ 2 = 6 remainder 1
6 ÷ 2 = 3 remainder 0
3 ÷ 2 = 1 remainder 1
1 ÷ 2 = 0 remainder 1
Read remainder bottom to top
👉 1101
✔ 13 (Decimal) = 1101 (Binary)

5️⃣ Binary ➜ Decimal Conversion
Example: 1010
1×2³ + 0×2² + 1×2¹ + 0×2⁰
= 8 + 0 + 2 + 0
= 10
✔ 1010 (Binary) = 10 (Decimal)

6️⃣ Binary Addition
Rules:
0 + 0 = 0
0 + 1 = 1
1 + 0 = 1
1 + 1 = 10 (carry 1)
Example:
  101
+ 011
------
 1000


 7️⃣ Binary Subtraction
Rules:
0 - 0 = 0
1 - 0 = 1
1 - 1 = 0
0 - 1 = 1 (borrow)
Example:
 101
-011
----
 010

 8️⃣ Binary Multiplication
Rules:
1 × 1 = 1
1 × 0 = 0
Example:
  101
×  11
------
 101
101
------
1111
✔ Same as decimal but simpler

9️⃣ Binary Division
Same as decimal division, but using base 2.
Example:
1010 ÷ 10 = 101

🔟 1’s Complement
Change:
1 → 0
0 → 1
Example:
Binary: 1010
1’s complement: 0101

1️⃣1️⃣ 2’s Complement (VERY IMPORTANT 🔥)
Steps:
Find 1’s complement
Add 1
Example:
Binary 1010
1’s complement → 0101
+1 → 0110
👉 2’s complement = 0110
Use:
✔ Represent negative numbers
✔ Subtraction in computers

1️⃣2️⃣ Signed Binary Numbers
| MSB (Leftmost Bit) | Meaning  |
| ------------------ | -------- |
| 0                  | Positive |
| 1                  | Negative |
Example (8-bit):
00000101 = +5
11111011 = -5 (2’s complement)

1️⃣3️⃣ Binary & DSA (Why Important?)
Binary is used in:
Bit Manipulation
Fast Algorithms
Hashing
Trees
Memory optimization
Many interview questions depend on binary logic.

1️⃣4️⃣ Common Interview Questions
✔ Convert decimal to binary
✔ Find 2’s complement
✔ Binary addition
✔ Check even/odd using binary
✔ Bitwise operations (& | ^ << >>)

🧠 One-Line Summary
Binary system is the foundation of how computers think and how DSA works internally.

*/

/*
BinaryToDecimalNumber(101010)

function BinaryToDecimalNumber(binaryNum){
let rem=0
let sum=0;
let power=0;
while (binaryNum>0) {
    rem=binaryNum%10
    sum+=(2**power)*rem
    power++
    
    binaryNum=Math.floor(binaryNum/10) 
}
console.log(sum);
}


// let binaryNum=101010
// const length =binaryNum.toString().length;
// const str =binaryNum.toString().split('').reverse().join('');
// console.log(str);
// let n=0
// let sum=0;
// let power=0;
// while (n<length) {
//     sum+=(2**power)*Number(str[n])
//     power++
//     n++
// }
// console.log(sum);

*/



/*
let deciNum=1
while(deciNum<=9){
getBinaryNumber(deciNum)
deciNum++
}

function getBinaryNumber(number){
let sum=0;
let power=1;
while(number>0){
let remainder = number%2;
sum+=(remainder*power)
power*=10
number=Math.floor(number/2)
}
console.log(`For Decimal Number ${deciNum} the Binary Number is = ${sum}`);
}
 */
