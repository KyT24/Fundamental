//for of
// sudah pasti me looping dari item pertama sampai item terakhir
const brands = ['nike', 'adidas', 'puma', 'reebok'];
for (let item of brands) {
    console.log(item);
}

//continue untuk skip 1x looping
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}

//break untuk menghentikan looping
for (let i = 1; i <= 5; i++) {
    if (i === 3) break;

    console.log(i);
    }

for (let i = 0; i <= 100; i++) {
    if (i % 5) break;

    console.log(i);
    }

const fruits = ['apel', 'jeruk', 'mangga', 'pisang', 'anggur'];
fruits.forEach((item, index) => {
    console.log(item);
    console.log(index);
});

//.map mirip seperti forEach, tapi map mengembalikan array baru
const newFruits = fruits.map((item, index) => {
    return item.toUpperCase();
});
console.log(newFruits);

//.filter untuk memfilter item array
const filteredFruits = fruits.filter((item) => {
    return item.length > 5;
});
console.log(filteredFruits);

