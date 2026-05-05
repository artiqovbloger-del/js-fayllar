// 1-mashq: 1 dan 10 gacha, 5 da break
// for (let i = 1; i <= 10; i++) {
//     if (i === 5) {
//         break;
//     }
//     console.log(i);
// }



// 2-mashq: 1 dan 10 gacha, 7 ni continue
// for (let i = 1; i <=10; i++) {
//     if (i === 7) {
//         continue;
//     }
//     console.log(i);
// }



// 3-mashq: Hafta kuni - switch-case
// let kun = prompt("1-7 gacha son kiriting:");
// kun = Number(kun);

// switch (kun) {
//     case 1:
//         console.log("Dushanba");
//         break;
//     case 2:
//         console.log("Seshanba");
//         break;
//     case 3:
//         console.log("Chorshanba");
//         break;
//     case 4:
//         console.log("Payshanba");
//         break;
//     case 5:
//         console.log("Juma");
//         break;
//     case 6:
//         console.log("Shanba");
//         break;
//     case 7:
//         console.log("Yakshanba");
//         break;
//     default:
//         console.log("Noto'g'ri son!");
// }



// 4-mashq: 1 dan 20 gacha, 3 ga bo'linadiganlarni continue
// for (let i = 1; i <= 20; i++) {
//     if (i % 3 === 0) {
//         continue;
//     }
//     console.log(i);
// }



// 5-mashq: 1 dan 100 gacha, 50 da break
// for (let i = 1; i <= 100; i++) {
//     if (i === 50) {
//         break;
//     }
//     console.log(i);
// }



// 6-mashq: oy nomi(switch case)
// let oy = prompt("1-12 gacha oy raqamini kiriting:");
// oy = Number(oy);

// switch (oy) {
//     case 1: console.log("Yanvar"); break;
//     case 2: console.log("Fevral"); break;
//     case 3: console.log("Mart"); break;
//     case 4: console.log("Aprel"); break;
//     case 5: console.log("May"); break;
//     case 6: console.log("Iyun"); break;
//     case 7: console.log("Iyul"); break;
//     case 8: console.log("Avgust"); break;
//     case 9: console.log("Sentabr"); break;
//     case 10: console.log("Oktabr"); break;
//     case 11: console.log("Noyabr"); break;
//     case 12: console.log("Dekabr"); break;
//     default: console.log("Noto'g'ri oy raqami!");
// }



// 7-mashq:1 dan 30 gacs continue
// for (let i = 1; i <= 30; i++) {
//     if (i % 2 === 0) {
//         continue;
//     }
//     console.log(i);
// }



// 8-mashq: Son kiriting, 0 bo'lsa break
// while (true) {
//     let son = prompt("Son kiriting (0 to'xtatadi):");
//     son = Number(son);
//     if (son === 0) {
//         console.log("Dastur to'xtatildi.");
//         break;
//     }
//     console.log("Siz kiritdingiz: " + son);
// }



// 10-mashq: 1 dan 100 ghacha , 3 ga bolinadiganlarni continue, 80 da kelganda break bolsin 
// for (let i = 1; i <= 100; i++) {
//     if (i === 80) {
//        break;
//     }
//     if (i % 3 === 0) {
//         continue;
//     }
//     console.log(i);
// }









// uyga vazifa 2 - chisi
// 1 mashq
// def yigindi(a, b):
//     return a + b

// 2-mashq
// def kvadrat(x):
//     return x ** 2


// 4-mashq
// def eng_katta(a, c):E
//     return max(a, c)


// 7 - mashq
// def teskari_matn(matn):
//     return matn[::-1]


// TextGiven('Assalomu alaykum')
// the people what 






// uyga vazifa ( 18/03/2026-yil )
// 6 - mashq
// let massiv = [10, 20, 30, 40, 50];
// let yechim = massiv.slice(-2).concat(massiv.slice(0, -2));
// console.log(yechim)



// let massiv = [20, 80, 120, 50, 69, 79, 95];
// let termin = massiv.slice(-2).concat(massiv.slice(1, -2));
// console.log(termin)
// mustaqil yechis uchun masala yuqoridagi va pastdagilar 

// let massiv = [10, 15, 20, 25, 30, 35, 40];
// let yechim = massiv.slice(-3).concat(massiv.slice(1, -2));
// console.log(yechim)




// sana:03. 04. 2026.
// const book = {
//   title: 'HarryPoter',
//   author: 'Mark Manson',
//   pages: 600,
// }
// console.log(`Bu kitobning nomi ${book.title}, uning muallifi ${book.author}, uning varaqlar soni ${book.pages} tani tashkil qiladi.`)


// misol:
const studenet = {
    ism: 'Dilshod',
    familya: 'Artqiov',
    yosh: 16,
    kurs: 2,
    yoNalish: 'Dasturlash muhandisi'
}
console.log(`Talaba: ${student.ism} ${student.familya}, ${student.yosh} yoshda, ${student.kurs}-kurs, yo‘nalishi: ${student.yoNALish}.`)