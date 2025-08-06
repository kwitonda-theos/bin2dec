const btn = document.querySelectorAll('.btn');
const display = document.getElementById('display');
const btn1 = document.querySelector('.btn1');
const btn2 = document.querySelector('.btn2');
const btn3 = document.querySelector('.btn3');
// input binary number
btn.forEach((button) => {
    button.addEventListener('click', () => {
        display.value += button.textContent;
    });
})
// clear display
btn3.addEventListener('click', () => {
    display.value = '';
})

// convert binary to decimal
btn1.addEventListener('click', () => {
    
    const arr = display.value.split('');
    let result = 0
    if(arr.length === 0) {
        alert('Please enter a binary number');
        return;
    }
    
    for(let i = 0; i < arr.length; i++) {
        
            result +=  Number(arr[arr.length - 1 -i ]) * Math.pow(2,i)
        

    }
    return display.value = result.toString();
})

// delete last character
btn2.addEventListener('click', () => {
    const value = display.value;
    const arr = value.split('');
    if(arr.length === 0) {
        alert('Display is empty');
        return;
    }
    arr.pop();
    return display.value = arr.join('');
})