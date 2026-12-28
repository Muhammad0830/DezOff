export interface Pest {
  id: string;
  name: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  dangers: string[];
  signs: string[];
  prevention: string[];
  treatment: string;
}

export const pests: Pest[] = [
  {
    id: "flies",
    name: "Pashshalar",
    icon: "🪰",
    shortDescription: "Oddiy uy pashshalari ich terlama va vabo kabi 100 dan ortiq kasallikni tarqatishi mumkin.",
    fullDescription: "Uy pashshalari uylar va korxonalarda eng ko‘p uchraydigan hasharotlardan biridir. Ular tez ko‘payadi va oziq-ovqat hamda yuzalarni xavfli kasallik qo‘zg‘atuvchilari bilan ifloslantirishi mumkin.",
    dangers: [
      "Ich terlama, vabo va dizenteriya kabi kasalliklarni tarqatadi",
      "Oziq-ovqatni bakteriyalar bilan ifloslantiradi",
      "Ko‘z infeksiyalariga sabab bo‘lishi mumkin",
      "Sezgir odamlarda allergik reaksiyalarni keltirib chiqaradi"
    ],
    signs: [
      "Oziq-ovqat yoki chiqindi atrofida pashshalar uchrashi",
      "Devor va yuzalarda mayda qora dog‘lar",
      "Chiqindi yoki chiriyotgan moddalar ichida lichinkalar",
      "Oshxonada g‘o‘ng‘illash tovushlari"
    ],
    prevention: [
      "Oziq-ovqatni yopiq holda va to‘g‘ri saqlang",
      "Chiqindilarni muntazam olib chiqing",
      "Uy hayvonlari chiqindilarini darhol tozalang",
      "Derazalarga hasharotlarga qarshi to‘r o‘rnating"
    ],
    treatment: "Pashshalarga qarshi professional ishlovimiz ko‘payish joylarini aniqlash, maqsadli insektitsidlarni qo‘llash va uzoq muddatli himoya uchun profilaktika choralarini joriy etishni o‘z ichiga oladi."
  },
  {
    id: "mosquitoes",
    name: "Chivinlar",
    icon: "🦟",
    shortDescription: "Chivinlar bezgak, denge isitmasi va boshqa xavfli kasalliklarni tarqatadi.",
    fullDescription: "Chivinlar dunyodagi eng xavfli hasharotlar qatoriga kiradi. Ular har yili millionlab odamlarga ta’sir qiladigan kasalliklarni tarqatadi. Turg‘un suvda ko‘payadi va asosan tong hamda oqshomda faol bo‘ladi.",
    dangers: [
      "Bezgak, denge isitmasi va Zika virusini tarqatadi",
      "Og‘riqli va qichishadigan chaqishlarga sabab bo‘ladi",
      "G‘arbiy Nil virusini tarqatishi mumkin",
      "Ayrim odamlarda allergik reaksiyalarni keltirib chiqaradi"
    ],
    signs: [
      "Terining ochiq joylarida qichishadigan chaqish izlari",
      "Tunda quloq yaqinida g‘o‘ng‘illash tovushlari",
      "Yaqin atrofda turg‘un suv mavjudligi",
      "Suv idishlarida lichinkalar"
    ],
    prevention: [
      "Turg‘un suv manbalarini bartaraf eting",
      "Uxlashda chivin to‘ridan foydalaning",
      "Deraza va eshiklarga to‘r o‘rnating",
      "Tasdiqlangan chivin qaytaruvchi vositalardan foydalaning"
    ],
    treatment: "Chivinlarni hayotining barcha bosqichlarida yo‘qotish uchun EPA tasdiqlagan lichinka va yetuk chivinlarga qarshi vositalardan foydalanamiz, shuningdek ularning yashash sharoitlarini o‘zgartirish bo‘yicha tavsiyalar beramiz."
  },
  {
    id: "mice",
    name: "Sichqon va kalamushlar",
    icon: "🐭",
    shortDescription: "Kemiruvchilar mulkka zarar yetkazadi va xavfli kasalliklarni tarqatadi.",
    fullDescription: "Sichqon va kalamushlar devorlar, elektr simlari va oziq-ovqat qadoqlarini kemiradigan zararkunandalardir. Ular tez ko‘payadi va nazorat qilinmasa katta to‘dalarni hosil qilishi mumkin.",
    dangers: [
      "Xantavirus, salmonellyoz va o‘latni tarqatadi",
      "Elektr simlariga zarar yetkazadi (yong‘in xavfi)",
      "Oziq-ovqat zaxiralarini ifloslantiradi",
      "Bino tuzilmalariga zarar yetkazadi"
    ],
    signs: [
      "Oziq-ovqat manbalari yaqinida kemiruvchi axlati",
      "Mebel va devorlarda kemirish izlari",
      "Tunda tirnalish tovushlari",
      "Maydalangan materiallardan qurilgan uyalar"
    ],
    prevention: [
      "Kirish joylari va yoriqlarni berkiting",
      "Oziq-ovqatni zich yopiladigan idishlarda saqlang",
      "Hududni toza va tartibli saqlang",
      "Tashqaridagi oziq-ovqat manbalarini olib tashlang"
    ],
    treatment: "Kemiruvchilarga qarshi dasturimiz batafsil tekshiruv, yemlarni to‘g‘ri joylashtirish, tuzoqlar o‘rnatish va qayta kirishning oldini olish choralarini qamrab oladi."
  },
  {
    id: "scorpions",
    name: "Chayonlar",
    icon: "🦂",
    shortDescription: "Chayon chaqishi juda og‘riqli bo‘lib, bolalar uchun xavfli bo‘lishi mumkin.",
    fullDescription: "Chayonlar tunda faol bo‘ladigan o‘rgimchaksimonlar bo‘lib, kunduzi qorong‘i va salqin joylarda yashirinadi. Turiga qarab ularning chaqishi yengil og‘riqdan hayot uchun xavfli holatgacha olib kelishi mumkin.",
    dangers: [
      "Zaharli va og‘riqli chaqishlar",
      "Bolalar va keksalar hayoti uchun xavf tug‘dirishi mumkin",
      "Allergik reaksiyalar kuzatilishi mumkin",
      "Poyabzal, kiyim va ko‘rpa-to‘shakda yashirinadi"
    ],
    signs: [
      "Tunda chayonlarni ko‘rish",
      "Qorong‘i burchaklarda chayonlar uchrashi",
      "Boshqa hasharotlar mavjudligi (ozuqa manbai)",
      "Cho‘l yoki toshloq hududlar yaqinida yashash"
    ],
    prevention: [
      "Poydevor va devorlardagi yoriqlarni berkiting",
      "Uy atrofidagi chiqindi va uyumlarni olib tashlang",
      "Poyabzal va kiyimlarni kiyishdan oldin qoqib tekshiring",
      "Tashqarida sariq yoritishdan foydalaning"
    ],
    treatment: "Hududingiz chegarasi va kirish joylariga maxsus ishlov beramiz, chayonlarning yashirinish joylariga e’tibor qaratamiz va ularning ozuqa manbalarini yo‘qotamiz."
  },
  {
    id: "cockroaches",
    name: "Suvaraklar",
    icon: "🪳",
    shortDescription: "Suvaraklar allergiyani qo‘zg‘atadi va uyingiz bo‘ylab bakteriyalarni tarqatadi.",
    fullDescription: "Suvaraklar issiq va nam muhitda yashaydigan chidamli zararkunandalardir. Ular tunda faol bo‘ladi va juda kam resurs bilan ham yashay oladi, shu sababli ularni yo‘qotish qiyin.",
    dangers: [
      "Astma va allergiyani qo‘zg‘atadi",
      "Ichak tayoqchasi va salmonellani tarqatadi",
      "Oziq-ovqat va yuzalarni ifloslantiradi",
      "Yoqimsiz hid paydo qiladi"
    ],
    signs: [
      "Qahva kukuniga o‘xshash axlat izlari",
      "Dim va yog‘simon hid",
      "Yashirin joylarda tuxum qobiqlari",
      "Tunda suvaraklarni ko‘rish"
    ],
    prevention: [
      "Oshxonani toza va quruq saqlang",
      "Suv sizib chiqishini darhol tuzating",
      "Oziq-ovqatni to‘g‘ri saqlang",
      "Yoriqlar va tirqishlarni berkiting"
    ],
    treatment: "Suvaraklarga qarshi kompleks ishlovimiz gel yemlar, uzoq ta’sir qiluvchi purkash vositalari va o‘sishni boshqaruvchi preparatlar yordamida mavjud zararkunandalarni yo‘qotish va ko‘payishning oldini olishni o‘z ichiga oladi."
  },
  {
    id: "bedbugs",
    name: "Qandalalar",
    icon: "🛏️",
    shortDescription: "Qandalalarning qichishadigan va og‘riqli chaqishi uyqusiz tunlarga sabab bo‘ladi.",
    fullDescription: "Qandalalar inson qoni bilan, odatda tunda oziqlanadigan mayda va yassi hasharotlardir. Ular yuk va kiyim orqali bir joydan boshqasiga oson tarqaladi.",
    dangers: [
      "Qichishadigan va og‘riqli chaqish izlari",
      "Uyqusizlik va xavotir",
      "Qashish tufayli ikkilamchi teri infeksiyalari",
      "Ruhiy bezovtalik"
    ],
    signs: [
      "Qator yoki to‘da bo‘lib joylashgan qizil, qichishadigan chaqishlar",
      "Choyshablarda qon dog‘lari",
      "Matras choklarida qora dog‘lar",
      "Shirinroq, dim hid"
    ],
    prevention: [
      "Sayohat paytida mehmonxona xonasini tekshiring",
      "Safardan so‘ng kiyimlarni issiq suvda yuving",
      "Matras uchun himoya qoplamalaridan foydalaning",
      "Karavot yaqinidagi ortiqcha buyumlarni kamaytiring"
    ],
    treatment: "Qandalalarni hayotining barcha bosqichlarida yo‘qotish uchun issiqlik bilan ishlov berish va maqsadli insektitsidlardan foydalanamiz. Keyin profilaktika choralari va kuzatuvni davom ettiramiz."
  },
  {
    id: "ants",
    name: "Chumolilar",
    icon: "🐜",
    shortDescription: "Chumoli koloniyalarida millionlab hasharotlar bo‘lishi mumkin va ular hududingizga tez tarqaladi.",
    fullDescription: "Chumolilar katta koloniyalar hosil qiladigan ijtimoiy hasharotlardir. Ayrim turlari faqat noqulaylik tug‘dirsa, yog‘och kemiruvchi chumolilar bino tuzilmalariga jiddiy zarar yetkazishi mumkin.",
    dangers: [
      "Oziq-ovqatni ifloslantiradi",
      "Bino tuzilmalariga zarar yetkazadi (yog‘och kemiruvchi chumolilar)",
      "Og‘riqli chaqishlar (olov chumolilari)",
      "To‘liq yo‘qotish qiyin"
    ],
    signs: [
      "Devor yoki pol bo‘ylab chumoli yo‘llari",
      "Mayda yog‘och qirindisi uyumlari",
      "Devor ichidan shitirlash tovushlari",
      "Uy ichida qanotli chumolilar"
    ],
    prevention: [
      "To‘kilgan oziq-ovqatni darhol tozalang",
      "Shirinliklarni yopiq idishlarda saqlang",
      "Uyga tegib turgan o‘simliklarni butang",
      "Namlik bilan bog‘liq muammolarni bartaraf eting"
    ],
    treatment: "Chumoli turi va koloniya joylashuvini aniqlaymiz. So‘ng ishchi chumolilar uyasiga olib boradigan maqsadli yem va vositalarni qo‘llab, butun koloniyani yo‘qotishga harakat qilamiz."
  },
  {
    id: "termites",
    name: "Termitlar",
    icon: "🏠",
    shortDescription: "Termitlar dunyo bo‘ylab har yili milliardlab mablag‘ga teng mulkiy zarar yetkazadi.",
    fullDescription: "Termitlar yog‘ochni yemiradigan hasharotlar bo‘lib, binolarning mustahkamligiga sezdirmasdan zarar yetkazishi mumkin. Ular kecha-yu kunduz faol bo‘ladi va aniqlanmasidan oldin katta zarar yetkazishi mumkin.",
    dangers: [
      "Bino tuzilmalariga jiddiy zarar",
      "Qimmat ta’mirlash xarajatlari",
      "Mulk qiymatining pasayishi",
      "Yillar davomida sezilmasligi mumkin"
    ],
    signs: [
      "Yog‘ochni taqillatganda bo‘shliq tovushi",
      "Poydevorda loydan qurilgan yo‘lakchalar",
      "Deraza yaqinida tashlab ketilgan qanotlar",
      "Bo‘yoqning pufaklanishi yoki ko‘chishi"
    ],
    prevention: [
      "Yog‘ochning tuproq bilan aloqasini kamaytiring",
      "Suvning to‘g‘ri oqib ketishini ta’minlang",
      "Qurigan daraxtlar va to‘nkalarni olib tashlang",
      "Har yili professional tekshiruv o‘tkazing"
    ],
    treatment: "Termitlarga qarshi xizmatimiz to‘siq hosil qiluvchi ishlov, yem tizimlari va yog‘ochga bevosita ishlov berish orqali koloniyalarni yo‘qotish va mulkingizni uzoq muddat himoya qilishni qamrab oladi."
  }
];
