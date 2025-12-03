// 1
const ism = "Sabrina";
console.log("1. Ism:", ism);
console.log(typeof ism);

// 2
let yosh = 20;
console.log("2. Hozirgi yosh:", yosh);
yosh = yosh + 5;
console.log("5 yildan keyin yosh:", yosh);
console.log(typeof yosh);

// 3
const PI = 3.14159;
console.log("3. PI:", PI);
console.log(typeof PI);

// 4
let a = 10, b = 5;
console.log("4. Yig'indi:", a + b);

// 5
let matn = "Salom", son = 42, rost = true, belgilanmagan, qiymatYuq = null;
console.log(typeof matn, typeof son, typeof rost, typeof belgilanmagan, typeof qiymatYuq);

// 6
var ism2 = "Sabrina";
ism2 = "Dilnoza";
console.log("6. O'zgartirilgan ism:", ism2);

// 7
let tugilganYil = 2005;
let hozirgiYil = 2025;
console.log("7. Yosh:", hozirgiYil - tugilganYil);

// 8
let ism3 = "Sabrina", familiya3 = "Hasanova";
console.log("8. To'liq ism:", ism3 + " " + familiya3);

// 9
console.log(`9. Salom, men ${ism3}man, yoshim ${yosh}`);

// 10
let nomalum;
console.log("10. Undefined:", nomalum);

// 11
let qiymat = null;
console.log("11. Null:", qiymat);

// 12
let ism4 = "Sabrina", yosh4 = 20, talabami = true;
console.log(typeof ism4, typeof yosh4, typeof talabami);

// 13
let soz = "JavaScript";
console.log("13. Matn uzunligi:", soz.length);

// 14
let matnSon = "25";
console.log("14. Number:", Number(matnSon));

// 15
let son100 = 100;
console.log("15. String:", String(son100));

// 16
let s = 7;
console.log("16. 3 ga ko'paytirish:", s * 3);

// 17
let matn1 = "Hello ", matn2 = "World!";
console.log("17.", matn1 + matn2);

// 18
let rang = "qizil";
console.log("18. Dastlab:", rang);
rang = "ko'k";
console.log("O'zgargandan keyin:", rang);

// 19
let ism5 = "Sabrina", familiya5 = "Hasanova", yosh5 = 20;
console.log(`19. Men ${ism5} ${familiya5}man, yoshim ${yosh5}da.`);

// 20
let rostQiymat = true, yolgonQiymat = false;
console.log("20.", rostQiymat, yolgonQiymat);

// 21
console.log("21. typeof null:", typeof null);
console.log("typeof undefined:", typeof undefined);

// 22
console.log('22. Men "JS" ni organayapman.');

// 23
let son23 = 10;
son23++;
console.log("23. Oshirilgan son:", son23);

// 24
let ism6 = "Sabrina", yosh6 = 20, kasb = "talaba";
console.log(`24. Ism: ${ism6}, Yosh: ${yosh6}, Kasb: ${kasb}`);

// 25
let tugYil = 2005;
let hozYil = 2025;
let yosh25 = hozYil - tugYil;
console.log("25. Sizning yoshingiz:", yosh25);
