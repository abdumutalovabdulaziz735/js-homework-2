const age = +prompt('enter your age')

if (age >= 0 && age <= 18) {
    console.log('you are young');

} else if (age >= 19 && age <= 50) {
    console.log('you have to work');

} else if (age >= 51 && age <= 60) {
    console.log('you are retired');

} else if (age >= 61 && age <= 150) {
    console.log('you are too old');
} else {
    console.log('something went wrong !!!');
}




const number1 = +prompt('enter the number to check number1')
const number2 = +prompt('enter the number to check number2')
const number3 = +prompt('enter the number to check number3')

let middle;

if (number1 >= number2 && number1 <= number3 || number1 <= number2 && number1 >= number3) {
    middle = number1

} else if (number2 >= number1 && number2 <= number3 || number2 <= number1 && number2 >= number3) {
    middle = number2

} else if (number3 >= number1 && number3 <= number2 || number3 <= number1 && number3 >= number2){
    middle = number3

}

alert(`middle number is here ${middle} `)