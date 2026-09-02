if (100 > 1) {
    console.log('ok');
}

const randomInput = 12345;

if (typeof randomInput === 'string') {
    console.log('Input is a string');
} else  {
    console.log( 'input number');
}

const description = 'purwadhika'; //10
if (description.length > 10) {
    console.log('tidak lulus');

    const studentscore = 60;
    if (studentscore > 70) {
        console.log('C');
    } else if (studentscore > 80) {
        console.log('B');
    } else if (studentscore > 90) {
        console.log('A');
    } else {
        console.log('A++');
    }

    const score = 95;
    switch (score) {
        case 70:
            console.log('C');
            break;
        case 80:
            console.log('B');
            break;
        case 90:
            console.log('A');
            break;
        default:
            console.log('D');
    }
}

// falsy
console.log(Boolean(NaN));
console.log(Boolean(0));
console.log(Boolean(''));
console.log(Boolean(null));
console.log(Boolean(undefined));

// truthy
console.log(Boolean(1));
console.log(Boolean('hello'));
console.log(Boolean([]));
console.log(Boolean({}));

console.log(100 >= 100 && 1==='1')); // (true && false) => false