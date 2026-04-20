// 1
// const { ayirish, qoshish } = require("./math");
// console.log(ayirish(10, 5));
// console.log(qoshish(10,5));
// 2
// const fs = require('fs');
// fs.writeFileSync('salom.txt', 'Salom, dunyo!');
// console.log("Fayl muvaffaqiyatli yaratildi.");
// const data = fs.readFileSync('salom.txt', 'utf8');
// console.log("Fayldan o'qildi:", data);
// 3
// const fs = require('fs');
// const randomNumbers = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100));
// console.log("Asl array:", randomNumbers);
// const buf = Buffer.from(JSON.stringify(randomNumbers));
// fs.writeFileSync('buffer_data.txt', buf);
// const readBuffer = fs.readFileSync('buffer_data.txt');
// console.log("O'qilgan buffer:", readBuffer);
// console.log("Matn ko'rinishi:", readBuffer.toString());
// 4
const fs = require('fs');

fs.readdir('./', (err, files) => {
  if (err) throw err;
  files.forEach(file => {
    console.log(file);
  });
});
