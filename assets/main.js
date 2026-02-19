// Kullanıcıdan Alınan Meyvelerin Tekrar Sayısını Hesaplama


function meyveListesiOlustur(adet) {
  let meyveler = [];
  for (let i = 1; i <= adet; i++) {
    let meyve = prompt(`${i}. meyveyi yazınız.`);

    meyveler.push(meyve);

  }
  return meyveler;
}

let eklenenMeyveSayisi = Number(prompt("Kaç adet meyve eklemek istiyorsunuz?"));
let meyveListesi = meyveListesiOlustur(eklenenMeyveSayisi);


function meyveleriSay(liste) {
  let meyveSayilari = {};

  for (let x = 0; x < liste.length; x++) {
    let suAnkiMeyve = liste[x];

    if (suAnkiMeyve in meyveSayilari) {
      meyveSayilari[suAnkiMeyve]++;
    } else {
      meyveSayilari[suAnkiMeyve] = 1;
    }
  }
  return meyveSayilari;
}
let meyveSayisi = meyveleriSay(meyveListesi);


function meyveSayilariniYaz(meyveSayilari) {

  for (let meyve in meyveSayilari) {
    console.log(`${meyve}, ${meyveSayilari[meyve]} kere yazılmıştır.`);
  }
}

meyveSayilariniYaz(meyveSayisi);


