const firstArray = [1, 2, 3, 4, 5];
const secondArray = ['apel' , 'jeruk', 'mangga', 'pisang', 'anggur'];
console.log(firstArray);
console.log(secondArray);

//read
const fruits = secondArray[2];
console.log(fruits);

//update
secondArray[2] = 'semangka';
console.log(secondArray);

//delete
delete secondArray[2];
console.log(secondArray);

/*
array method

*/

//.length:  menghitung total item
const fruit = ['nanas', 'anggur'];
console.log(fruit.length);

//.slice memotong item array
const city = ['jakarta', 'bandung', 'surabaya', 'medan', 'makasar'];
console.log(city = city.slice(0, 2));

//push menambahkan item di akhir array
//unshift menambahkan item di awal array
const province = ['jawa barat', 'jawa tengah', 'jawa timur'];
province.push ('jawa barat' , 'jawa timur');
province.unshift ('bali', 'sumatera utara');
console.log(province);

//pop menghapus item di akhir array
//shift menghapus item di awal array
const programs = ['frontend', 'backend', 'fullstack'];
programs.pop();
programs.shift();
console.log(programs);

//.splice menghapus item di tengah array
const cars = ['toyota', 'honda', 'mitsubishi', 'nissan'];
cars.splice(1, 2);
console.log(cars);

const drinks = ['teh', 'kopi', 'susu', 'jus'];
drinks.splice(1, 0, 'air mineral', 'soda');
console.log(drinks);

const brands = ['nike', 'adidas', 'puma', 'reebok'];
brands.splice(2, 1, 'new balance', 'vans');
console.log(brands);