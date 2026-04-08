//foydalanuvchi ikki xonalik son kiritadi undan 10 liklar honasidagi sonni oling console.log() ga chiqaring

//let son = +prompt("Ikki xonali son kiriting:");
//let onliklar = Math.floor(son / 10);

//console.log(onliklar);
//==========================================
// MASALA: Vaqtlar oralig‘i
// 📌 Masala sharti

// Bir sutka ichida berilgan ikkita vaqt mavjud.

// Har bir vaqt quyidagicha beriladi:
// H M S

// H — soat (0 ≤ H ≤ 23)
// M — minut (0 ≤ M ≤ 59)
// S — sekund (0 ≤ S ≤ 59)

// 👉 Sizdan talab qilinadi:
// Ikki vaqt orasidagi farqni sekundlarda toping.

// ⚠️ Muhim:

// Ikkinchi vaqt birinchidan oldin kelmaydi
// Ya’ni: t2 ≥ t1

// 🎯 Maqsad

// 👉 Natijada bitta son chiqishi kerak — bu ikki vaqt orasidagi sekundlar soni

// 🧠 Yechim g‘oyasi (eng sodda usul)

// ✅ Har bir vaqtni sekundga aylantiramiz

// 1-vaqt (masalan: 1 soat, 2 minut, 30 sekund)
//let h1 = 1,
//m1 = 2,
//s1 = 30;

// 2-vaqt (masalan: 1 soat, 5 minut, 0 sekund)
//let h2 = 1,
//m2 = 5,
//s2 = 0;

// Hammasini sekundga aylantiramiz:
//let jami_sekund1 = h1 * 3600 + m1 * 60 + s1;
//let jami_sekund2 = h2 * 3600 + m2 * 60 + s2;

// Oradagi farqni topamiz:
//let natija = jami_sekund2 - jami_sekund1;

//console.log(natija); // Javob: 150

//====================================================================

// sizda bitta musbat son bor siz uning 17% qiymatni nechaga teng ekanligini console ga chiqaring

//let son = 200; // Ixtiyoriy musbat son
//let natija = son * 0.17;

//console.log(natija);

//============================================================================

// Toq yoki juft (faqat operator bilan)
// let n = 7;
// ❓ Shart:
// 👉 if ishlatmasdan:

// "toq"
// "juft"

// chiqaring

//==========================================================================

//  3 ga bo‘linadimi?
//  let n = 15;
//  📌 Shart:

// if ishlatmasdan
// "yes" yoki "no" chiqaring
let n = 15;
let natija = (n % 3 === 0 && "yes") || "no";

console.log(natija);
