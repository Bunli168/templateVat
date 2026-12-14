export const pagodaInfo = {
  name: 'វត្តមហាសង្ឃាធិបតី',
  fullName: 'វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា (វត្តខ្មែរសួស្ដី)',
  societyKh: 'ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា',
  englishName: 'Mahasanghadhipati Buddhist Society Iowa, Inc',
  tagline:
    'ទីអារាមដ៏ស្ងប់ស្ងាត់នៅរដ្ឋអាយអូវ៉ា សម្រាប់ការប្រតិបត្តិធម៌ សិក្សាព្រះពុទ្ធវចនៈ និងថែរក្សាប្រពៃណីព្រះពុទ្ធសាសនាខ្មែរ',
  address: '5900 Sioux River Rd, Sioux City, IA 51109',
  phone: '(507) 251-2360',
  email: 'info@mahasanghadhipatiiowa.org',
  openHours: '០៦:០០ ព្រឹក – ០៨:០០ យប់ ជារៀងរាល់ថ្ងៃ',
  nextHolyDay: 'លិខិតអំពាវនាវសុំបិណ្ឌបាតបង់ដីវត្តថ្មី — ដី ១ ម៉ែត្រការ៉េ ស្មើនឹង $50',
}

export const navLinks = [
  { id: 'home', to: '/', label: 'ទំព័រដើម', labelEn: 'Home' },
  { id: 'history', to: '/history', label: 'ប្រវត្តិវត្ត', labelEn: 'History' },
  { id: 'dhamma', to: '/dhamma', label: 'ការប្រតិបត្តិធម៌', labelEn: 'Dhamma' },
  { id: 'environment', to: '/environment', label: 'បរិស្ថានវត្ត', labelEn: '3D Grounds' },
  { id: 'festivals', to: '/festivals', label: 'កម្មវិធីបុណ្យ', labelEn: 'Festivals' },
  { id: 'gallery', to: '/gallery', label: 'កម្រងរូបភាព', labelEn: 'Gallery' },
  { id: 'contact', to: '/contact', label: 'ទំនាក់ទំនង', labelEn: 'Contact' },
]

export const donationData = {
  goalAmount: 360000,
  raisedAmount: 85000, // អ្នកអាចកែតួលេខថវិកាដែលទទួលបានពិតប្រាកដនៅទីនេះ
  pricePerSqm: 50,
  totalAcres: '10.71 acres',
  payableTo: 'Mahasanghadhipati Buddhist Society Iowa, Inc',
  zellePhone: '(507) 251-2360',
  treasurer: 'ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ (Chandaravoth Hou)',
  mailingAddress: '5900 Sioux River Rd, Sioux City, IA 51109',
  presets: [
    { sqm: 1, amount: 50, label: '១ ម៉ែត្រការ៉េ', labelEn: '1 m²' },
    { sqm: 2, amount: 100, label: '២ ម៉ែត្រការ៉េ', labelEn: '2 m²' },
    { sqm: 5, amount: 250, label: '៥ ម៉ែត្រការ៉េ', labelEn: '5 m²' },
    { sqm: 10, amount: 500, label: '១០ ម៉ែត្រការ៉េ', labelEn: '10 m²' },
    { sqm: 20, amount: 1000, label: '២០ ម៉ែត្រការ៉េ', labelEn: '20 m²' },
  ],
  honorRoll: [
    {
      "id": "donor-01",
      "name": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ",
      "location": "Sioux City, IA",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ • Sioux City, IA",
      "date": "2026-12-14",
      "dateLabel": "១៤ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-01-1.jpg",
        "/images/donors/donor-01-2.jpg"
      ]
    },
    {
      "id": "donor-02",
      "name": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ",
      "location": "Minnesota",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ • Minnesota",
      "date": "2026-12-13",
      "dateLabel": "១៣ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-02-1.jpg",
        "/images/donors/donor-02-2.jpg"
      ]
    },
    {
      "id": "donor-03",
      "name": "ឧបាសិកា ធឹម ធឿន ព្រមទាំងកូនចៅ",
      "location": "Rochester, Minnesota",
      "sqm": "៣ ការ៉េ",
      "amount": "$150",
      "amountValue": 150,
      "note": "ជាវដី ៣ ការ៉េ • Rochester, Minnesota",
      "date": "2026-12-13",
      "dateLabel": "១៣ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-03-1.jpg"
      ]
    },
    {
      "id": "donor-04",
      "name": "លោកស្រី រស់នៅរដ្ឋមីនីសូតា",
      "location": "Minnesota",
      "sqm": "",
      "amount": "$5,000",
      "amountValue": 5000,
      "note": "ជាវដីធ្វើវត្តថ្មី • Minnesota",
      "date": "2026-12-09",
      "dateLabel": "០៩ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-04-1.jpg",
        "/images/donors/donor-04-2.jpg"

      ]
    },
    {
      "id": "donor-05",
      "name": "Mrs. Srey Neang Khuon and family",
      "location": "Minnesota",
      "sqm": "៤ ការ៉េ",
      "amount": "$200",
      "amountValue": 200,
      "note": "ជាវដី ៤ ការ៉េ • Minnesota",
      "date": "2026-12-07",
      "dateLabel": "០៧ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-05-1.jpg",
        "/images/donors/donor-05-2.jpg"
      ]
    },
    {
      "id": "donor-06",
      "name": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ",
      "location": "Ohio",
      "sqm": "៧ ការ៉េ",
      "amount": "$350",
      "amountValue": 350,
      "note": "ជាវដី ៧ ការ៉េ • Ohio",
      "date": "2026-12-06",
      "dateLabel": "០៦ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-06-1.jpg",
        "/images/donors/donor-06-2.jpg"
      ]
    },
    {
      "id": "donor-07",
      "name": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល",
      "location": "Long Beach, CA",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ • Long Beach, CA",
      "date": "2026-12-05",
      "dateLabel": "០៥ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-07-1.jpg",
        "/images/donors/donor-07-2.jpg"
      ]
    },
    {
      "id": "donor-08",
      "name": "Mrs. Theany Neak and family",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-12-04",
      "dateLabel": "០៤ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-08-1.jpg"
      ]
    },
    {
      "id": "donor-09",
      "name": "ឧបាសិកា ដូត ធី (ជូត ធី) និងកូនស្រី Nicki Cheak ព្រមទាំងកូនចៅ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-12-04",
      "dateLabel": "០៤ ធ្នូ ២០២៦",
      "photos": [
        "/images/donors/donor-09-1.jpg"
      ]
    },
    {
      "id": "donor-10",
      "name": "Sarin mom + family",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-12-01",
      "dateLabel": "០១ ធ្នូ ២០២៦",
      "photos": []
    },
    {
      "id": "donor-11",
      "name": "ឧ.សិ សុខ សៀម និងគ្រួសារ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-12-01",
      "dateLabel": "០១ ធ្នូ ២០២៦",
      "photos": []
    },
    {
      "id": "donor-12",
      "name": "Thavy Say + family",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-12-01",
      "dateLabel": "០១ ធ្នូ ២០២៦",
      "photos": []
    },
    {
      "id": "donor-13",
      "name": "Tin Leam + Vathana Leam family",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-12-01",
      "dateLabel": "០១ ធ្នូ ២០២៦",
      "photos": []
    },
    {
      "id": "donor-14",
      "name": "Hout Leam + Tylin family",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-30",
      "dateLabel": "៣០ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-15",
      "name": "Bakke Kou + Alysa Leam and family",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-30",
      "dateLabel": "៣០ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-16",
      "name": "ឧបាសិកា គង់ លីម ព្រមទាំងកូនចៅ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-29",
      "dateLabel": "២៩ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-17",
      "name": "ឧបាសិកា សំបូរ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-29",
      "dateLabel": "២៩ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-18",
      "name": "ឧ.ស ពៅ ឃុន និងឧ.សិ ឃុន ហាន",
      "location": "",
      "sqm": "៥ ការ៉េ",
      "amount": "$250",
      "amountValue": 250,
      "note": "ជាវដី ៥ ការ៉េ",
      "date": "2026-11-29",
      "dateLabel": "២៩ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-19",
      "name": "Samnang Kong + Sokunthea Tong ព្រមទាំងកូនចៅ",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-11-29",
      "dateLabel": "២៩ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-20",
      "name": "ម៉ៅ រ៉ាវុធ និងភរិយា ព្រមទាំងកូនចៅ",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-11-28",
      "dateLabel": "២៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-21",
      "name": "ឧបាសិកា អ៊ុំ វ៉ើ និងកូនចៅ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-28",
      "dateLabel": "២៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-22",
      "name": "Sarth and Chanlor",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-11-28",
      "dateLabel": "២៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-23",
      "name": "ឧបាសិកា ឃុន ឡាវ និងចៅ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$60",
      "amountValue": 60,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-28",
      "dateLabel": "២៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-24",
      "name": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ",
      "location": "",
      "sqm": "១០ ការ៉េ",
      "amount": "$500",
      "amountValue": 500,
      "note": "ជាវដី ១០ ការ៉េ",
      "date": "2026-11-27",
      "dateLabel": "២៧ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-24-1.jpg",
        "/images/donors/donor-24-2.jpg"
      ]
    },
    {
      "id": "donor-25",
      "name": "Mr. Sat Khourn and family",
      "location": "",
      "sqm": "",
      "amount": "$30",
      "amountValue": 30,
      "note": "ជាវដីធ្វើវត្តថ្មី",
      "date": "2026-11-27",
      "dateLabel": "២៧ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-25-1.jpg"
      ]
    },
    {
      "id": "donor-26",
      "name": "ភិក្ខុ អគ្គធីរោ ផិត សាវ៉េត គង់នៅវត្តមុនីសុតារាម",
      "location": "វត្តមុនីសុតារាម",
      "sqm": "១៦ ម៉ែត្រការ៉េ",
      "amount": "$800",
      "amountValue": 800,
      "note": "ជាវដី ១៦ ម៉ែត្រការ៉េ • វត្តមុនីសុតារាម",
      "date": "2026-11-27",
      "dateLabel": "២៧ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-26-1.jpg"
      ]
    },
    {
      "id": "donor-27",
      "name": "ឧ.សិ សេង ជីវ៉ា និង ចេនណា",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-26",
      "dateLabel": "២៦ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-27-1.jpg"
      ]
    },
    {
      "id": "donor-28",
      "name": "អ្នកនាង Mony Pen + គ្រួសារ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-26",
      "dateLabel": "២៦ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-28-1.jpg"
      ]
    },
    {
      "id": "donor-29",
      "name": "ឧ.ស ម៉ែន លាភ ឧ.សិ សាម សំបូរ",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-30",
      "name": "ញ៉ែប សុខុម និងគ្រួសារ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-31",
      "name": "ស៊ី ណាត ខៀវ",
      "location": "",
      "sqm": "",
      "amount": "$20",
      "amountValue": 20,
      "note": "ជាវដីធ្វើវត្តថ្មី",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-32",
      "name": "សំណាង សុខនី ខៀវ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-33",
      "name": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ",
      "location": "Rochester, Minnesota",
      "sqm": "៤ ការ៉េ",
      "amount": "$200",
      "amountValue": 200,
      "note": "ជាវដី ៤ ការ៉េ • Rochester, Minnesota",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-33-1.jpg",
        "/images/donors/donor-33-2.jpg",
        "/images/donors/donor-33-3.jpg"
      ]
    },
    {
      "id": "donor-34",
      "name": "Kimneng Heng",
      "location": "Rochester, Minnesota",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ • Rochester, Minnesota",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-35",
      "name": "Jan Nop",
      "location": "Rochester, Minnesota",
      "sqm": "",
      "amount": "$40",
      "amountValue": 40,
      "note": "ជាវដីធ្វើវត្តថ្មី • Rochester, Minnesota",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-36",
      "name": "ឧបាសិកា អុល",
      "location": "Rochester, Minnesota",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ • Rochester, Minnesota",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-37",
      "name": "ឧបាសិកា ហ៊យ",
      "location": "Rochester, Minnesota",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ • Rochester, Minnesota",
      "date": "2026-11-25",
      "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-38",
      "name": "Ret Chin , Hiemolly Thach",
      "location": "Des Moines, IA",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ • Des Moines, IA",
      "date": "2026-11-24",
      "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-38-1.jpg",
        "/images/donors/donor-38-2.jpg"
      ]
    },
    {
      "id": "donor-39",
      "name": "លោក ស៊ីណាត និង ចាន់ថុល",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-24",
      "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-40",
      "name": "អ្នកស្រី ខៀវ ណារី",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$60",
      "amountValue": 60,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-24",
      "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-41",
      "name": "ឧត្តម ម៉េង និងអ្នកម្តាយ ឆាយ សុផល",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-24",
      "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-42",
      "name": "San Bend ព្រមទាំងគ្រួសារ",
      "location": "Des Moines, IA",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ • Des Moines, IA",
      "date": "2026-11-24",
      "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-42-1.jpg",
        "/images/donors/donor-42-2.jpg"
      ]
    },
    {
      "id": "donor-43",
      "name": "Chhoum Cheakong ព្រមទាំងគ្រួសារ",
      "location": "Des Moines, IA",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ • Des Moines, IA",
      "date": "2026-11-24",
      "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-43-1.jpg",
        "/images/donors/donor-43-2.jpg",
        "/images/donors/donor-43-3.jpg"
      ]
    },
    {
      "id": "donor-44",
      "name": "នឹមហាន រ័ត្ន ព្រមទាំងគ្រួសារ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-23",
      "dateLabel": "២៣ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-45",
      "name": "ឧ.សិ ទុយ ជ្រឹង និងឧ.សិ ប៉ិច ង៉ែត កូនចៅ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-23",
      "dateLabel": "២៣ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-46",
      "name": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ",
      "location": "Rochester, MN",
      "sqm": "",
      "amount": "$40",
      "amountValue": 40,
      "note": "ជាវដីធ្វើវត្តថ្មី • Rochester, MN",
      "date": "2026-11-23",
      "dateLabel": "២៣ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-46-1.jpg",
        "/images/donors/donor-46-2.jpg"
      ]
    },
    {
      "id": "donor-47",
      "name": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ",
      "location": "",
      "sqm": "២០ ការ៉េ",
      "amount": "$1,000",
      "amountValue": 1000,
      "note": "ជាវដី ២០ ការ៉េ",
      "date": "2026-11-21",
      "dateLabel": "២១ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-47-1.jpg",
        "/images/donors/donor-47-2.jpg"
      ]
    },
    {
      "id": "donor-48",
      "name": "បង ចាន់ សេង និងគ្រួសារ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-21",
      "dateLabel": "២១ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-49",
      "name": "ឧ.សិ ថោ ពូន ព្រមទាំងកូនចៅ",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-11-20",
      "dateLabel": "២០ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-50",
      "name": "Yorn Yan ប្រធាន UCAM and family",
      "location": "",
      "sqm": "១០ ការ៉េ",
      "amount": "$500",
      "amountValue": 500,
      "note": "ជាវដី ១០ ការ៉េ",
      "date": "2026-11-19",
      "dateLabel": "១៩ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-50-1.jpg",
        "/images/donors/donor-50-2.jpg"
      ]
    },
    {
      "id": "donor-51",
      "name": "នីសារ៉ុន និងគ្រួសារ",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-11-19",
      "dateLabel": "១៩ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-52",
      "name": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ",
      "location": "ប្រទេសអូស្ត្រាលី (Australia)",
      "sqm": "១០ ការ៉េ",
      "amount": "$500",
      "amountValue": 500,
      "note": "ជាវដី ១០ ការ៉េ • ប្រទេសអូស្ត្រាលី (Australia)",
      "date": "2026-11-19",
      "dateLabel": "១៩ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-52-1.jpg",
        "/images/donors/donor-52-2.jpg"
      ]
    },
    {
      "id": "donor-53",
      "name": "Sapaula Hengbun Mao",
      "location": "",
      "sqm": "២ ការ៉េ",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដី ២ ការ៉េ",
      "date": "2026-11-18",
      "dateLabel": "១៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-54",
      "name": "កែវ សាមិត្ត និងគ្រួសារ",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-18",
      "dateLabel": "១៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-55",
      "name": "កែវ ហ៊ាង",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-18",
      "dateLabel": "១៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-56",
      "name": "Sony and family",
      "location": "",
      "sqm": "៣ ការ៉េ",
      "amount": "$150",
      "amountValue": 150,
      "note": "ជាវដី ៣ ការ៉េ",
      "date": "2026-11-18",
      "dateLabel": "១៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-57",
      "name": "លោកម្ចាស់តា សាវេត គង់នៅវត្តមុនីសុតារាម",
      "location": "វត្តមុនីសុតារាម",
      "sqm": "១៤ ការ៉េ",
      "amount": "$700",
      "amountValue": 700,
      "note": "ជាវដី ១៤ ការ៉េ • វត្តមុនីសុតារាម",
      "date": "2026-11-18",
      "dateLabel": "១៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-58",
      "name": "Adam thlang and Kunnang Lo",
      "location": "",
      "sqm": "១០ ការ៉េ",
      "amount": "$500",
      "amountValue": 500,
      "note": "ជាវដី ១០ ការ៉េ",
      "date": "2026-11-18",
      "dateLabel": "១៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-59",
      "name": "Anita Kim and Phalla Danet",
      "location": "",
      "sqm": "១ ការ៉េ",
      "amount": "$50",
      "amountValue": 50,
      "note": "ជាវដី ១ ការ៉េ",
      "date": "2026-11-18",
      "dateLabel": "១៨ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-60",
      "name": "លោក ក្រាច ភាព និងអ្នកស្រី ហូ ចន្ទី ព្រមទាំងកូន",
      "location": "ខេត្តកំពង់ធំ ប្រទេសកម្ពុជា (Kampong Thom, Cambodia)",
      "sqm": "",
      "amount": "$100",
      "amountValue": 100,
      "note": "ជាវដីធ្វើវត្តថ្មី • ខេត្តកំពង់ធំ ប្រទេសកម្ពុជា (Kampong Thom, Cambodia)",
      "date": "2026-11-11",
      "dateLabel": "១១ វិច្ឆិកា ២០២៦",
      "photos": []
    },
    {
      "id": "donor-61",
      "name": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ",
      "location": "Sioux City, IA",
      "sqm": "",
      "amount": "$150",
      "amountValue": 150,
      "note": "ជាវដីធ្វើវត្តថ្មី • Sioux City, IA",
      "date": "2026-11-01",
      "dateLabel": "០១ វិច្ឆិកា ២០២៦",
      "photos": [
        "/images/donors/donor-61-1.jpg",
        "/images/donors/donor-61-2.jpg"
      ]
    }
  ],
}

export const dhammaTalks = [
  {
    id: 'talk-1',
    title: 'ព្រះធម៌ទេសនា៖ សន្តិភាពផ្លូវចិត្តតាមគោលការណ៍អានាបានស្សតិ',
    titleEn: 'Dhamma Talk: Inner Peace through Mindful Breathing',
    speaker: 'ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ',
    duration: '៣៥ នាទី',
    platform: 'YouTube',
    thumbnail: '/images/dhamma-practice.jpg',
    url: 'https://www.youtube.com/results?search_query=Khmer+Dhamma+Talk+Meditation',
  },
  {
    id: 'talk-2',
    title: 'ឱវាទព្រះធម៌៖ អានិសង្សនៃការរួមសាមគ្គីកសាងវត្តអារាម',
    titleEn: 'Dhamma Teaching: The Merit of Building a Monastery Together',
    speaker: 'ព្រះមហាសង្ឃាធិបតី ឥទ្ធិមុនី ម៉ឹង សាង',
    duration: '៤២ នាទី',
    platform: 'Facebook Live',
    thumbnail: '/images/hero-pagoda.jpg',
    url: 'https://www.facebook.com',
  },
  {
    id: 'talk-3',
    title: 'សូត្រធម៌ព្រះបរិត្ត និងផ្សាយមេត្តាពេលល្ងាចប្រចាំថ្ងៃ',
    titleEn: 'Evening Paritta Chanting & Loving-Kindness Meditation',
    speaker: 'ព្រះសង្ឃវត្តមហាសង្ឃាធិបតី',
    duration: '២៨ នាទី',
    platform: 'YouTube',
    thumbnail: '/images/buddhist-festival.jpg',
    url: 'https://www.youtube.com/results?search_query=Khmer+Buddhist+Chanting',
  },
]

export const pagodaHistory = {
  foundedYear: 'ថ្ងៃទី ១៥ ខែវិច្ឆិកា ឆ្នាំ ២០២៦',
  summary:
    'ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា (An Iowa Nonprofit Religious Corporation) បានផ្ដួចផ្ដើមទិញដី និងកសាងវត្តមហាសង្ឃាធិបតីថ្មីលើផ្ទៃដីទំហំ ១០.៧១ អេកឺ នៅទីក្រុង Sioux City រដ្ឋ Iowa ដើម្បីជាម្លប់ព្រះពុទ្ធសាសនា និងទីកន្លែងជួបជុំបដិបត្តិធម៌របស់ពុទ្ធបរិស័ទខ្មែរ។',
  stats: [
    { value: '១០.៧១ អេកឺ', label: 'ផ្ទៃដីវត្តថ្មី (10.71 acres)' },
    { value: '$360,000', label: 'តម្លៃដី និងផ្ទះ ២បន្ទប់គេង ២បន្ទប់ទឹក' },
    { value: '$50 / ម៉ែត្រការ៉េ', label: 'សទ្ធាឧបត្ថម្ភបង់ដីវត្តថ្មី' },
  ],
  milestones: [
    {
      era: 'ដំណាក់កាលទី ១',
      status: 'បានសម្រេច',
      title: 'ការបង្កើតពុទ្ធិកសមាគម និងរៀបចំទីតាំងដីវត្តថ្មី',
      desc: 'បង្កើតពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា ជាអង្គការសាសនាមិនស្វែងរកប្រាក់ចំណេញ និងជ្រើសរើសទីតាំងដីទំហំ ១០.៧១ អេកឺ នៅ 5900 Sioux River Rd, Sioux City, IA 51109។',
    },
    {
      era: 'ដំណាក់កាលទី ២',
      status: 'កំពុងអំពាវនាវសុំបិណ្ឌបាត',
      title: 'ការបង់ដី បង់វត្តថ្មី ($360,000)',
      desc: 'កំពុងសុំបិណ្ឌបាតសប្បុរសជន និងពុទ្ធបរិស័ទគ្រប់មជ្ឈដ្ឋាន ជួយឧបត្ថម្ភថវិកាសម្រាប់បង់ដីវត្តថ្មី (ដី ១ ម៉ែត្រការ៉េ ស្មើនឹង $50) ដែលមានផ្ទះបន្ទប់គេង ២ និងបន្ទប់ទឹក ២ ស្រាប់។',
    },
    {
      era: 'ដំណាក់កាលទី ៣',
      status: 'គម្រោងបន្ទាប់',
      title: 'ការកសាងសាលាធម្មសភា និងកុដិព្រះសង្ឃបន្ថែម',
      desc: 'បន្តកសាងសាលាឆាន់ សាលាធម្មសភា កុដិព្រះសង្ឃ និងរៀបចំទីធ្លាបរិស្ថានបៃតងសម្រាប់ពិធីបុណ្យប្រពៃណីជាតិ។',
    },
    {
      era: 'ដំណាក់កាលទី ៤',
      status: 'ចក្ខុវិស័យអនាគត',
      title: 'ការកសាងព្រះវិហារ ព្រះមហាចេតិយ និងសួនសមាធិ',
      desc: 'អភិវឌ្ឍវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា តាមប្លង់មេ 3D ឱ្យក្លាយជាមជ្ឈមណ្ឌលព្រះពុទ្ធសាសនា និងវប្បធម៌ខ្មែរដ៏គង់វង្សសម្រាប់កូនចៅជំនាន់ក្រោយ។',
    },
  ],
}

const leadFounder = {
  id: 'founder-1',
  rank: 1,
  tier: 'lead',
  rankLabel: 'ថានុក្រមទី ១ • ព្រះគ្រូចៅអធិការស្ថាបនិក',
  rankLabelEn: 'Rank 1 • Founding Abbot',
  title: 'ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ',
  englishName: 'Chandaravoth Hou',
  role: 'ព្រះគ្រូចៅអធិការវត្ត មហាសង្ឃាធិបតី រដ្ឋអាយអូវ៉ា',
  roleEn: 'Abbot of Watt Mahasanghadhipati Iowa',
  tenure: 'ព្រះចៅអធិការស្ថាបនិក • ប្រធានហេរញ្ញិក',
  tenureEn: 'Founding Abbot • Treasurer',
  vassa: 'ដឹកនាំកសាងវត្តថ្មីនៅរដ្ឋអាយអូវ៉ា',
  education: 'ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា',
  educationEn: 'Mahasanghadhipati Buddhist Society Iowa',
  image: '/images/abbot.jpg',
  bio: 'ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ ជាព្រះគ្រូចៅអធិការវត្ត មហាសង្ឃាធិបតី រដ្ឋអាយអូវ៉ា និងជាប្រធានហេរញ្ញិក ដែលកំពុងដឹកនាំផ្ទាល់ក្នុងការបង្កើត រៀបចំបង់ដី និងបន្តកសាងវត្តថ្មី រួមជាមួយពុទ្ធបរិស័ទចំណុះជើងវត្តមហាសង្ឃាធិបតីទាំងមូល។',
  bioEn:
    'Venerable Bhikkhu Phurivaddho Chandaravoth Hou serves as the Founding Abbot and Treasurer of Watt Mahasanghadhipati Iowa, directly leading the establishment, land acquisition, and development of the new monastery alongside the community.',
  message:
    'សូមព្រះគុណម្ចាស់ លោក លោកស្រី អ្នកនាង កញ្ញា ឧបាសក ឧបាសិកា ទាយក ទាយិកា និងពុទ្ធបរិស័ទគ្រប់មជ្ឈដ្ឋានទាំងអស់ មេត្តាជួយឧបត្ថម្ភបង់ដីវត្តថ្មី តាមកម្លាំងសទ្ធាជ្រះថ្លារៀងៗខ្លួន។',
  messageEn:
    'We respectfully invite all monks, elders, devotees, and generous supporters to contribute toward our new temple land according to your faith and goodwill.',
}

export const abbotData = {
  current: leadFounder,
  /**
   * បញ្ជីអ្នកស្ថាបនាតាមលំដាប់ថានុក្រម (rank: 1, 2, 3, ...)
   * - tier: 'lead' សម្រាប់ព្រះគ្រូចៅអធិការស្ថាបនិកកំពូល (បង្ហាញកាតធំពេញទទឹង)
   * - tier: 'cofounder' សម្រាប់សហស្ថាបនិក និងគណៈកម្មការកសាងវត្ត (បង្ហាញជាក្រឡាពហុជួរ)
   * - image: ដាក់រូបភាពក្នុង public/images/ រួចបញ្ចូល path ដូចជា '/images/founder-2.jpg'
   */
  founders: [
    leadFounder,
    {
      id: 'founder-2',
      rank: 2,
      tier: 'cofounder',
      rankLabel: 'ថានុក្រមទី ២ • សហស្ថាបនិក',
      rankLabelEn: 'Rank 2 • Co-Founder',
      title: 'ឈ្មោះអ្នកស្ថាបនាទី ២ (សូមកែប្រែ)',
      englishName: 'Second Co-Founder (Placeholder)',
      role: 'សហស្ថាបនិក • អនុប្រធានដឹកនាំកសាងវត្ត',
      roleEn: 'Co-Founder • Vice Chair of Development',
      tenure: 'សហស្ថាបនិក • គណៈកម្មការកសាងវត្ត',
      tenureEn: 'Co-Founder • Building Committee',
      education: 'ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា',
      educationEn: 'Mahasanghadhipati Buddhist Society Iowa',
      image: '', // ឧទាហរណ៍៖ '/images/founder-2.jpg'
      bio: 'ព័ត៌មានសង្ខេបអំពីប្រវត្តិ តួនាទី និងការចូលរួមចំណែករបស់អ្នកស្ថាបនាទី ២ ក្នុងការផ្ដួចផ្ដើមទិញដី និងកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា។',
      bioEn:
        'Placeholder summary for the second co-founder: role, background, and contributions toward Watt Mahasanghadhipati Iowa.',
      message:
        'សារអំពាវនាវ ឬឱវាទខ្លីៗរបស់អ្នកស្ថាបនាទី ២ ជូនចំពោះពុទ្ធបរិស័ទ និងសប្បុរសជនជិតឆ្ងាយ។',
      messageEn:
        'Short message or appeal from the second co-founder to devotees and supporters.',
      facebookUrl: 'https://web.facebook.com/kud9library',
      isPlaceholder: true,
    },
    {
      id: 'founder-3',
      rank: 3,
      tier: 'cofounder',
      rankLabel: 'ថានុក្រមទី ៣ • គណៈស្ថាបនិក',
      rankLabelEn: 'Rank 3 • Founding Member',
      title: 'ឈ្មោះអ្នកស្ថាបនាទី ៣ (សូមកែប្រែ)',
      englishName: 'Third Co-Founder (Placeholder)',
      role: 'សហស្ថាបនិក • សមាជិកគណៈកម្មការ',
      roleEn: 'Co-Founder • Founding Committee',
      tenure: 'សហស្ថាបនិក • ផ្នែកទំនាក់ទំនងពុទ្ធបរិស័ទ',
      tenureEn: 'Co-Founder • Community Outreach',
      education: 'ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា',
      educationEn: 'Mahasanghadhipati Buddhist Society Iowa',
      image: '', // ឧទាហរណ៍៖ '/images/founder-3.jpg'
      bio: 'ព័ត៌មានសង្ខេបអំពីតួនាទី និងការចូលរួមចំណែករបស់អ្នកស្ថាបនាទី ៣ ក្នុងការជួយជ្រោមជ្រែងកសាងវត្តថ្មី និងរៀបចំកម្មវិធីបុណ្យផ្សេងៗ។',
      bioEn:
        'Placeholder summary for the third founding member supporting monastery development and community ceremonies.',
      message:
        'សារស្វាគមន៍ ឬទស្សនៈកសាងវត្តរបស់អ្នកស្ថាបនាទី ៣ (អាចកែប្រែ ឬបន្ថែមចំនួនអ្នកស្ថាបនាបន្តទៀតបាន)។',
      messageEn:
        'Welcome note or vision statement from the third founding member (easily editable or expandable).',
      isPlaceholder: true,
    },
    {
      id: 'founder-4',
      rank: 4,
      tier: 'cofounder',
      rankLabel: 'ថានុក្រមទី ៤ • គណៈស្ថាបនិក',
      rankLabelEn: 'Rank 4 • Founding Member',
      title: 'ឈ្មោះអ្នកស្ថាបនាទី ៤ (សូមកែប្រែ)',
      englishName: 'Fourth Co-Founder (Placeholder)',
      role: 'សហស្ថាបនិក • គណៈកម្មការទ្រទ្រង់វត្ត',
      roleEn: 'Co-Founder • Monastery Support Committee',
      tenure: 'សហស្ថាបនិក • គណៈកម្មការរៀបចំទីអារាម',
      tenureEn: 'Co-Founder • Grounds & Facilities',
      education: 'ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា',
      educationEn: 'Mahasanghadhipati Buddhist Society Iowa',
      image: '', // ឧទាហរណ៍៖ '/images/founder-4.jpg'
      bio: 'កន្លែងសម្រាប់បញ្ចូលឈ្មោះ រូបភាព និងប្រវត្តិសង្ខេបរបស់អ្នកស្ថាបនាបន្ថែម ដោយរៀបចំតាមលំដាប់ថានុក្រមជាស្វ័យប្រវត្តិ។',
      bioEn:
        'Slot for additional founding members with photo, bio, and automatic hierarchy ordering.',
      message:
        'អ្នកអាចបន្ថែម ឬកាត់បន្ថយចំនួនអ្នកស្ថាបនាបានយ៉ាងងាយស្រួលនៅក្នុងបញ្ជី founders។',
      messageEn:
        'Add or remove founding members easily inside the founders list in pagodaData.js.',
      isPlaceholder: true,
    },
  ],
  president: {
    rankLabel: 'គណៈប្រធានកិត្តិយសកំពូល',
    rankLabelEn: 'Supreme Honorary Patron',
    title: 'ព្រះមហាសង្ឃាធិបតី ឥទ្ធិមុនី ម៉ឹង សាង (ញាណសារោ)',
    role: 'ព្រះប្រធានពុទ្ធិកសមាគម ព្រះសង្ឃខ្មែរសហរដ្ឋអាមេរិក និងជាព្រះប្រធានពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា',
    note: 'ព្រះចៅអធិការវត្ត មុនីសុតារាម — អ្នកផ្ដួចផ្ដើម និងដឹកនាំជួយជ្រោមជ្រែងកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា។',
  },
  appeal: {
    letterImage: '/images/appeal-letter.jpg',
    date: 'វត្តមហាសង្ឃាធិបតី, ថ្ងៃទី ១៥ ខែវិច្ឆិកា ឆ្នាំ ២០២៦',
    heading: 'លិខិតអំពាវនាវសុំបិណ្ឌបាត ដើម្បីឧបត្ថម្ភដល់វត្ត មហាសង្ឃាធិបតី អាយអូវ៉ា',
    purpose:
      'សុំបិណ្ឌបាតដល់សប្បុរសជនគ្រប់មជ្ឈដ្ឋាន មេត្តាជួយឧបត្ថម្ភជាថវិកា សម្រាប់បង់ដី បង់វត្តថ្មី ដែលកំពុងតែមានការខ្វះខាត និងបន្តកសាងវត្តបន្ថែម។',
    details: [
      { label: 'ទំហំដីវត្តថ្មី', value: '១០.៧១ អេកឺ (10.71 acres)' },
      { label: 'អគារមានស្រាប់', value: 'ផ្ទះបន្ទប់គេង ២ បន្ទប់ទឹក ២' },
      { label: 'តម្លៃសរុប', value: '៣៦ ម៉ឺនដុល្លារ ($360,000)' },
      { label: 'សទ្ធាបង់ដី', value: 'ដី ១ ម៉ែត្រការ៉េ ស្មើនឹង $50' },
    ],
  },
}

export const dhammaPrograms = [
  {
    id: 'meditation',
    tabLabel: 'សមាធិ និងវិបស្សនា',
    title: 'វគ្គបដិបត្តិសមាធិ និងវិបស្សនាកម្មដ្ឋាន',
    description:
      'ការអប់រំចិត្តឱ្យស្ងប់ស្ងាត់ មានសតិសម្បជញ្ញៈតាមដានដង្ហើមចេញចូល (អានាបានស្សតិ) ដើម្បីកាត់បន្ថយទុក្ខកង្វល់ និងបណ្ដុះបញ្ញាញាណក្នុងជីវិតប្រចាំថ្ងៃ។ វគ្គនេះបើកទូលាយសម្រាប់ពុទ្ធបរិស័ទគ្រប់វ័យទាំងអស់ ដោយមិនគិតថ្លៃ។',
    highlights: [
      'អានាបានស្សតិ និងការដើរចង្ក្រមក្នុងបរិវេណធម្មជាតិ ១០.៧១ អេកឺ',
      'ការណែនាំផ្ទាល់ពីព្រះគ្រូចៅអធិការ ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ',
      'វគ្គសមាធិរួមរៀងរាល់ចុងសប្ដាហ៍ និងថ្ងៃសីល',
    ],
    leadMonk: 'ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ',
    location: 'វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា',
  },
  {
    id: 'chanting',
    tabLabel: 'សូត្រមន្តប្រចាំថ្ងៃ',
    title: 'ពិធីថ្វាយបង្គំព្រះ និងសូត្រមន្តព្រឹក-ល្ងាច',
    description:
      'ព្រះសង្ឃ និងពុទ្ធបរិស័ទជួបជុំគ្នាថ្វាយបង្គំព្រះរតនត្រ័យ សូត្រធម៌នមស្ការ ព្រះបរិត្ត និងផ្សាយមេត្តាចិត្តដល់សព្វសត្វទាំងពួង ដើម្បីសេចក្ដីសុខចម្រើន និងសន្តិភាពផ្លូវចិត្ត។',
    highlights: [
      'វេនព្រឹក៖ ០៥:៣០ ព្រឹក — សូត្រនមស្ការ និងផ្សាយមេត្តា',
      'វេនល្ងាច៖ ០៦:០០ ល្ងាច — សូត្រធម៌បរិត្ត និងសមាធិរួម',
      'ថ្ងៃសីល៖ ០៨:៣០ ព្រឹក — សមាទានសីល ៥ និងសីល ៨',
    ],
    leadMonk: 'ព្រះសង្ឃគង់ចាំព្រះវស្សាក្នុងអារាម',
    location: 'សាលាធម្មសភា វត្តមហាសង្ឃាធិបតី',
  },
  {
    id: 'study',
    tabLabel: 'សិក្សាព្រះធម៌',
    title: 'ថ្នាក់សិក្សាពុទ្ធវចនៈ និងសីលធម៌សង្គម',
    description:
      'ការសិក្សាស្វែងយល់ពីអរិយសច្ច ៤ មង្គលសូត្រ និងការអនុវត្តព្រះធម៌ក្នុងគ្រួសារ និងសង្គម ព្រមទាំងការថែរក្សាភាសា និងវប្បធម៌ខ្មែរសម្រាប់យុវជនជំនាន់ក្រោយនៅសហរដ្ឋអាមេរិក។',
    highlights: [
      'ធម្មសាកច្ឆា៖ សួរ-ឆ្លើយអំពីព្រះធម៌ និងការអនុវត្តក្នុងជីវិតប្រចាំថ្ងៃ',
      'កម្មវិធីអប់រំសីលធម៌ និងវប្បធម៌ខ្មែរសម្រាប់កុមារ និងយុវជន',
      'ស្ដាប់ព្រះធម៌ទេសនារៀងរាល់ថ្ងៃអាទិត្យ និងពិធីបុណ្យផ្សេងៗ',
    ],
    leadMonk: 'ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ',
    location: '5900 Sioux River Rd, Sioux City, IA',
  },
]

export const dailySchedule = [
  { time: '០៥:០០ ព្រឹក', activity: 'ទូងស្គរ និងវាយជួង ត្រៀមខ្លួនថ្វាយបង្គំព្រះ' },
  { time: '០៥:៣០ ព្រឹក', activity: 'សូត្រមន្តពេលព្រឹក និងអង្គុយសមាធិរួម' },
  { time: '០៧:០០ ព្រឹក', activity: 'ឆាន់ចង្ហាន់ពេលព្រឹក និងជួបសំណេះសំណាលជាមួយពុទ្ធបរិស័ទ' },
  { time: '១១:០០ ថ្ងៃត្រង់', activity: 'ពុទ្ធបរិស័ទប្រគេនចង្ហាន់ថ្ងៃត្រង់ និងស្ដាប់ធម៌អនុមោទនា' },
  { time: '០៥:០០ ល្ងាច', activity: 'សម្អាតទីធ្លាវត្តអារាម និងដើរចង្ក្រមសមាធិ' },
  { time: '០៦:០០ ល្ងាច', activity: 'សូត្រមន្តពេលល្ងាច ស្ដាប់ធម្មទេសនា និងផ្សាយមេត្តា' },
]

export const dhammaQuotes = [
  {
    pali: 'នត្ថិ សន្តិ បរំ សុខំ',
    khmer: 'គ្មានសេចក្ដីសុខណា ស្មើនឹងសេចក្ដីស្ងប់ឡើយ។',
    source: 'ព្រះធម្មបទ — សុខវគ្គ',
  },
  {
    pali: 'សព្វទានំ ធម្មទានំ ជិនាតិ',
    khmer: 'ការឱ្យធម៌ជាទាន រមែងឈ្នះអស់ទានទាំងពួង។',
    source: 'ព្រះធម្មបទ — តណ្ហាវគ្គ',
  },
  {
    pali: 'អត្តា ហិ អត្តនោ នាថោ',
    khmer: 'ខ្លួនជាទីពឹងរបស់ខ្លួន បុគ្គលដទៃណាហ្នឹងជាទីពឹងបាន។',
    source: 'ព្រះធម្មបទ — អត្តវគ្គ',
  },
]

export const environmentZones = [
  {
    id: 'vihear',
    title: 'ព្រះវិហារ និងសាលាធម្មសភា',
    subtitle: 'គម្រោងស្ថាបត្យកម្មប្រពៃណីខ្មែរ',
    description:
      'គម្រោងសាងសង់តាមរចនាបថបុរាណខ្មែរ មានដំបូលជហ្វាកោងល្អប្រណីត សសរពណ៌ក្រហមចីវរលម្អដោយក្បាច់ភ្ញីទេសពណ៌មាស សម្រាប់ពុទ្ធបរិស័ទគោរពបូជា។',
    icon: 'landmark',
  },
  {
    id: 'lotus-pond',
    title: 'ស្រះឈូក និងសួនសមាធិ',
    subtitle: 'លំហធម្មជាតិដ៏ត្រជាក់ចិត្ត',
    description:
      'បរិវេណធម្មជាតិទំហំ ១០.៧១ អេកឺ មានស្រះទឹកធម្មជាតិ ដើមឈើធំៗ និងផ្លូវដើរដ៏ស្ងប់ស្ងាត់ សម្រាប់ការសម្រាកលំហែអារម្មណ៍ និងដើរចង្ក្រម។',
    icon: 'flower',
  },
  {
    id: 'bodhi-garden',
    title: 'ដើមឈើធម្មជាតិ និងម្លប់សន្តិភាព',
    subtitle: 'បរិស្ថានបៃតង និងខ្យល់អាកាសបរិសុទ្ធ',
    description:
      'ទីធ្លាវត្តហ៊ុមព័ទ្ធដោយព្រៃឈើបៃតងធម្មជាតិជាប់ដងទន្លេ Sioux River ផ្ដល់ម្លប់ត្រជាក់ត្រជុំ និងបរិយាកាសដ៏បរិសុទ្ធសម្រាប់សមាធិ។',
    icon: 'trees',
  },
  {
    id: 'library',
    title: 'សាលាសិក្សាព្រះធម៌ និងបណ្ណាល័យ',
    subtitle: 'ឃ្លាំងចំណេះដឹងព្រះពុទ្ធសាសនា',
    description:
      'គម្រោងរៀបចំគម្ពីរព្រះត្រៃបិដក និងសៀវភៅអប់រំសីលធម៌ជាភាសាខ្មែរ បាលី និងអង់គ្លេស បើកជូនពុទ្ធបរិស័ទ និងយុវជនសិក្សាដោយសេរី។',
    icon: 'book',
  },
]

export const ecoPrinciples = [
  'រក្សាភាពស្ងប់ស្ងាត់ និងនិយាយស្ដីដោយសុភាពរាបសារក្នុងបរិវេណវត្ត',
  'កាត់បន្ថយការប្រើប្រាស់ថង់ប្លាស្ទិក និងជួយដាក់សំរាមតាមធុងបែងចែក',
  'ថែរក្សាដើមឈើ ស្រះទឹក និងមិនប៉ះពាល់សត្វមានជីវិតក្នុងទីអារាម',
  'ស្លៀកពាក់សមរម្យ ថ្លៃថ្នូរ ពេលចូលថ្វាយបង្គំព្រះ ឬចូលរួមពិធីបុណ្យ',
]

export const festivals = [
  {
    id: 'meak-bochea',
    name: 'បុណ្យមាឃបូជា',
    category: 'annual',
    categoryLabel: 'បុណ្យធំប្រចាំឆ្នាំ',
    khmerDate: 'ថ្ងៃ ១៥ កើត ខែមាឃ',
    monthBadge: 'ខែកុម្ភៈ',
    image: '/images/meak-bochea.jpg',
    imageFit: 'contain',
    imageBg: '#8a3d08',
    buddhaAlt: 'សូមអនុមោទនាបុណ្យមាឃបូជា — ថ្ងៃ ១៥ កើត ខែមាឃ',
    shortDesc:
      'រំឭកដល់ថ្ងៃដែលព្រះសម្មាសម្ពុទ្ធទ្រង់សម្ដែងឱវាទបាតិមោក្ខ និងថ្ងៃប្រកាសដាក់ព្រះជន្មាយុសង្ខារ។',
    fullDescription:
      'បុណ្យមាឃបូជា គឺជាពិធីបុណ្យដ៏សំខាន់មួយក្នុងព្រះពុទ្ធសាសនា ដើម្បីរំឭកដល់ចតុរង្គសន្និបាត ដែលមានព្រះអរហន្ត ១,២៥០ អង្គ មកជួបជុំគ្នាដោយឥតបានណាត់ទុកជាមុន។ នៅវត្តមហាសង្ឃាធិបតី មានពិធីរាប់បាត្រពេលព្រឹក ស្ដាប់ធម្មទេសនា និងដង្ហែប្រទីប។',
    schedule: [
      '០៨:៣០ ព្រឹក — ជួបជុំពុទ្ធបរិស័ទ សមាទានសីល និងរាប់បាត្រព្រះសង្ឃ',
      '០១:៣០ រសៀល — ធម្មសាកច្ឆា អំពីគោលការណ៍ឱវាទបាតិមោក្ខទាំង ៣',
      '០៦:០០ ល្ងាច — ពិធីអុជទៀនធូប ដង្ហែផ្កាឈូកប្រទក្សិណ',
    ],
    etiquette: 'សូមអញ្ជើញស្លៀកពាក់ពណ៌ស ឬសម្លៀកបំពាក់ប្រពៃណីខ្មែរដ៏សមរម្យ។',
  },
  {
    id: 'khmer-new-year',
    name: 'បុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិ',
    category: 'annual',
    categoryLabel: 'បុណ្យធំប្រចាំឆ្នាំ',
    khmerDate: 'ថ្ងៃទី ១៤–១៦ ខែមេសា',
    monthBadge: 'ខែមេសា',
    image: '/images/khmer-new-year.jpg',
    imageFit: 'contain',
    imageBg: '#f3e6db',
    buddhaAlt: 'សួស្ដីឆ្នាំថ្មី បុណ្យចូលឆ្នាំថ្មីប្រពៃណីខ្មែរ',
    shortDesc:
      'ពិធីទទួលទេវតាឆ្នាំថ្មី ពូនភ្នំខ្សាច់ ស្រង់ព្រះ និងលេងល្បែងប្រជាប្រិយខ្មែរដ៏រីករាយ។',
    fullDescription:
      'ក្នុងឱកាសបុណ្យចូលឆ្នាំថ្មី វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា រៀបចំពិធីបុណ្យតាមប្រពៃណីខ្មែរ មានការប្រគេនចង្ហាន់ព្រះសង្ឃ ពូនភ្នំខ្សាច់ឧទ្ទិសកុសល ពិធីស្រង់ព្រះពុទ្ធរូប និងស្រង់ទឹកជូនមាតាបិតា ព្រមទាំងល្បែងប្រជាប្រិយខ្មែរ។',
    schedule: [
      '០៩:០០ ព្រឹក — ពិធីទទួលទេវតាឆ្នាំថ្មី សមាទានសីល និងរាប់បាត្រ',
      '១១:០០ ថ្ងៃត្រង់ — វេរចង្ហាន់ប្រគេនព្រះសង្ឃ និងពិសាអាហារសាមគ្គី',
      '០១:៣០ រសៀល — ពូនភ្នំខ្សាច់ ពិធីស្រង់ព្រះ និងសូត្រមន្តបង្សុកូល',
    ],
    etiquette: 'សូមចូលរួមដោយក្ដីរីករាយ សុភាពរាបសារ និងគោរពប្រពៃណីជាតិ។',
  },
  {
    id: 'visak-bochea',
    name: 'បុណ្យវិសាខបូជា',
    category: 'annual',
    categoryLabel: 'បុណ្យធំប្រចាំឆ្នាំ',
    khmerDate: 'ថ្ងៃ ១៥ កើត ខែពិសាខ',
    monthBadge: 'ខែឧសភា',
    image: '/images/visak-bochea.jpg',
    imageFit: 'contain',
    imageBg: '#5c2b20',
    buddhaAlt: 'សូមអនុមោទនាពិធីបុណ្យវិសាខបូជា — រំឭកដល់ហេតុ ៣ យ៉ាង ប្រសូត្រ ត្រាស់ដឹង បរិនិព្វាន',
    shortDesc:
      'ពិធីបុណ្យអន្តរជាតិ រំឭកដល់ថ្ងៃប្រសូត ថ្ងៃត្រាស់ដឹង និងថ្ងៃបរិនិព្វាននៃព្រះសម្មាសម្ពុទ្ធ។',
    fullDescription:
      'វិសាខបូជា គឺជាថ្ងៃដ៏មហាអស្ចារ្យដែលអង្គការសហប្រជាជាតិទទួលស្គាល់ជាទិវាអន្តរជាតិ។ ពុទ្ធបរិស័ទជួបជុំគ្នាធ្វើបុណ្យដាក់ទាន រក្សាសីល ចម្រើនភាវនា និងដង្ហែទៀនប្រទីបយ៉ាងអធិកអធម។',
    schedule: [
      '០៨:៣០ ព្រឹក — សមាទានសីល ៨ និងស្ដាប់ព្រះធម៌ទេសនាពុទ្ធប្រវត្តិ',
      '១១:០០ ថ្ងៃត្រង់ — វេរភត្តាហារប្រគេនព្រះសង្ឃ និងពិសាអាហារសាមគ្គី',
      '០៦:៣០ ល្ងាច — ពិធីដង្ហែប្រទីប និងសមាធិរាត្រីពេញបូណ៌មី',
    ],
    etiquette: 'អាចនាំមកនូវផ្កាឈូក ទៀន និងធូប សម្រាប់ថ្វាយបូជាព្រះរតនត្រ័យ។',
  },
  {
    id: 'chol-vassa',
    name: 'បុណ្យចូលព្រះវស្សា និងដង្ហែទៀនវស្សា',
    category: 'annual',
    categoryLabel: 'បុណ្យធំប្រចាំឆ្នាំ',
    khmerDate: 'ថ្ងៃ ១ រោច ខែអាសាឍ',
    monthBadge: 'ខែកក្កដា',
    image: '/images/dhamma-practice.jpg',
    buddhaAlt: 'ពិធីបុណ្យចូលព្រះវស្សា និងវេរទៀនព្រះវស្សាប្រគេនព្រះសង្ឃ',
    shortDesc:
      'ពិធីដង្ហែទៀនព្រះវស្សា សំពត់សាដក និងទេយ្យទានប្រគេនព្រះសង្ឃគង់ចាំព្រះវស្សាអស់កាល ៣ ខែ។',
    fullDescription:
      'បុណ្យចូលព្រះវស្សា គឺជាប្រពៃណីព្រះពុទ្ធសាសនាដ៏ពិសិដ្ឋ ដែលព្រះសង្ឃអធិដ្ឋានគង់ចាំព្រះវស្សានៅក្នុងអារាមរយៈពេល ៣ ខែ ដើម្បីសិក្សាព្រះធម៌វិន័យ និងចម្រើនសមាធិ។ ពុទ្ធបរិស័ទនាំគ្នាដង្ហែទៀនព្រះវស្សា ប្រេង ចង្ហាន់ និងសំពត់សាដកប្រគេនព្រះសង្ឃ។',
    schedule: [
      '០៨:៣០ ព្រឹក — ជួបជុំពុទ្ធបរិស័ទ សមាទានសីល និងដង្ហែទៀនព្រះវស្សា',
      '១០:៣០ ព្រឹក — វេរទៀនព្រះវស្សា សំពត់សាដក និងភត្តាហារប្រគេនព្រះសង្ឃ',
      '០១:៣០ រសៀល — ស្ដាប់ព្រះធម៌ទេសនាអំពីអានិសង្សនៃការប្រគេនទៀនវស្សា',
    ],
    etiquette: 'អាចចូលរួមប្រគេនទៀនព្រះវស្សា ធូប ប្រេង ឬបរិក្ខារចាំបាច់សម្រាប់ព្រះសង្ឃ។',
  },
  {
    id: 'pchum-ben',
    name: 'បុណ្យកាន់បិណ្ឌ និងភ្ជុំបិណ្ឌ',
    category: 'annual',
    categoryLabel: 'បុណ្យធំប្រចាំឆ្នាំ',
    khmerDate: 'ថ្ងៃ ១ រោច ដល់ ១៥ រោច ខែភទ្របទ',
    monthBadge: 'ខែកញ្ញា–តុលា',
    image: '/images/pchum-ben.jpg',
    imageFit: 'contain',
    imageBg: '#f6e7da',
    buddhaAlt: 'អបអរសាទរពិធីបុណ្យកាន់បិណ្ឌ និងភ្ជុំបិណ្ឌ',
    shortDesc:
      'ពិធីបុណ្យឧទ្ទិសមហាកុសលជូនបុព្វការីជន ញាតិកាទាំង ៧ សន្ដាន រយៈពេល ១៥ ថ្ងៃ។',
    fullDescription:
      'រៀងរាល់ឆ្នាំចាប់ពីបិណ្ឌទី ១ រហូតដល់ថ្ងៃភ្ជុំបិណ្ឌធំ ពុទ្ធបរិស័ទអញ្ជើញមកជួបជុំសូត្រធម៌ ប្រគេនចង្ហាន់ និងបង្សុកូលឧទ្ទិសផល្លានិសង្សជូនដល់ជីដូនជីតា និងបុព្វការីជនដែលបានចែកឋានទៅ។',
    schedule: [
      '០៨:៣០ ព្រឹក — ជួបជុំពុទ្ធបរិស័ទ សមាទានសីល និងរាប់បាត្រ',
      '១០:៣០ ព្រឹក — វេរចង្ហាន់ និងសូត្រមន្តបង្សុកូលឧទ្ទិសកុសល',
      '០១:៣០ រសៀល — ស្ដាប់ព្រះធម៌ទេសនាអំពីកតញ្ញូតាធម៌',
    ],
    etiquette: 'ស្លៀកពាក់ប្រពៃណីខ្មែរ អាវប៉ាក់ សំពត់ហូល ឬផាមួង ដោយក្ដីគោរព។',
  },
  {
    id: 'chenh-vassa',
    name: 'បុណ្យចេញព្រះវស្សា និងបវារណា',
    category: 'annual',
    categoryLabel: 'បុណ្យធំប្រចាំឆ្នាំ',
    khmerDate: 'ថ្ងៃ ១៥ កើត ខែអស្សុជ',
    monthBadge: 'ខែតុលា',
    image: '/images/buddhist-festival.jpg',
    buddhaAlt: 'ពិធីបុណ្យចេញព្រះវស្សា និងដង្ហែប្រទីបនាថ្ងៃពេញបូណ៌មី',
    shortDesc:
      'ពិធីបញ្ចប់ការគង់ចាំព្រះវស្សា ៣ ខែ រាប់បាត្រព្រះសង្ឃ និងអុជប្រទីបបូជាព្រះរតនត្រ័យ។',
    fullDescription:
      'បុណ្យចេញព្រះវស្សា ប្រារព្ធឡើងនាថ្ងៃពេញបូណ៌មី ខែអស្សុជ ដើម្បីអបអរសាទរព្រះសង្ឃដែលបានបំពេញការគង់ចាំព្រះវស្សាគ្រប់ ៣ ខែ និងធ្វើពិធីបវារណា។ ពុទ្ធបរិស័ទជួបជុំគ្នាដាក់បាត្រ ប្រគេនភត្តាហារ និងអុជទៀនប្រទីបពេលល្ងាចយ៉ាងអធិកអធម។',
    schedule: [
      '០៨:៣០ ព្រឹក — សមាទានសីល ស្ដាប់ព្រះសង្ឃសូត្រមន្ត និងពិធីរាប់បាត្រ',
      '១១:០០ ថ្ងៃត្រង់ — វេរចង្ហាន់ប្រគេនព្រះសង្ឃ និងពិសាអាហារសាមគ្គី',
      '០៦:០០ ល្ងាច — ពិធីអុជប្រទីបបូជាព្រះរតនត្រ័យ និងសមាធិផ្សាយមេត្តា',
    ],
    etiquette: 'សូមអញ្ជើញចូលរួមដោយក្ដីជ្រះថ្លា ជាមួយសម្លៀកបំពាក់សមរម្យ។',
  },
  {
    id: 'kathen',
    name: 'បុណ្យកឋិនទានសាមគ្គី',
    category: 'annual',
    categoryLabel: 'បុណ្យធំប្រចាំឆ្នាំ',
    khmerDate: 'ថ្ងៃ ១ រោច ខែអស្សុជ – ១៥ កើត ខែកត្តិក',
    monthBadge: 'ខែតុលា–វិច្ឆិកា',
    image: '/images/kathen.jpg',
    imageFit: 'contain',
    imageBg: '#fffdf2',
    buddhaAlt: 'សូមអនុមោទនាបុណ្យកឋិនទាន — ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា',
    shortDesc:
      'កាលទានដ៏ប្រសើរ នាំត្រៃចីវរ និងបរិក្ខារប្រគេនព្រះសង្ឃ និងរួមសាមគ្គីកសាងវត្តមហាសង្ឃាធិបតីថ្មី។',
    fullDescription:
      'បុណ្យកឋិនទាន គឺជាពិធីបុណ្យដ៏ធំ និងសប្បាយរីករាយបំផុតមួយក្នុងឆ្នាំ ដោយពុទ្ធបរិស័ទសាមគ្គីគ្នាដង្ហែអង្គកឋិនទាន មានត្រៃចីវរ និងបច្ច័យកសាង ដើម្បីប្រគេនព្រះសង្ឃ និងជួយបង់ដីកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា។',
    schedule: [
      'ល្ងាចថ្ងៃទី ១ — ជួបជុំពុទ្ធបរិស័ទ សូត្រមន្តចម្រើនព្រះបរិត្ត និងស្ដាប់ធម្មទេសនា',
      '០៩:០០ ព្រឹកថ្ងៃទី ២ — ដង្ហែអង្គកឋិនទានប្រទក្សិណ ៣ ជុំ',
      '១០:៣០ ព្រឹក — វេរអង្គកឋិនទានប្រគេនព្រះសង្ឃ និងភត្តាហារសាមគ្គី',
    ],
    etiquette: 'ស្វាគមន៍ពុទ្ធបរិស័ទជិតឆ្ងាយចូលរួមចាប់មគ្គផលតាមសទ្ធាជ្រះថ្លា។',
  },
  {
    id: 'phka-prak',
    name: 'បុណ្យផ្កាប្រាក់សាមគ្គីកសាងវត្តថ្មី',
    category: 'temple',
    categoryLabel: 'កម្មវិធីកសាងវត្ត',
    khmerDate: 'តាមកម្មវិធីពិសេសប្រចាំឆ្នាំ',
    monthBadge: 'ពេញមួយឆ្នាំ',
    image: '/images/hero-pagoda.jpg',
    buddhaAlt: 'ពិធីបុណ្យផ្កាប្រាក់សាមគ្គី ដើម្បីបង់ដីកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា',
    shortDesc:
      'ពិធីបុណ្យផ្កាប្រាក់សាមគ្គីប្រមូលបច្ច័យបង់ដីវត្តថ្មី ១០.៧១ អេកឺ ($50/m²) និងកសាងសមិទ្ធផលក្នុងវត្ត។',
    fullDescription:
      'បុណ្យផ្កាប្រាក់សាមគ្គី ត្រូវបានប្រារព្ធឡើងដើម្បីផ្ដល់ឱកាសដល់ពុទ្ធបរិស័ទជិតឆ្ងាយរួមសាមគ្គីកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា លើផ្ទៃដី ១០.៧១ អេកឺ នៅទីក្រុង Sioux City រដ្ឋ Iowa ទុកជាមរតកព្រះពុទ្ធសាសនា និងវប្បធម៌ខ្មែរសម្រាប់កូនចៅជំនាន់ក្រោយ។',
    schedule: [
      '០៩:០០ ព្រឹក — ជួបជុំពុទ្ធបរិស័ទ ដង្ហែដើមផ្កាប្រាក់សាមគ្គី និងសមាទានសីល',
      '១០:៣០ ព្រឹក — វេរបច្ច័យផ្កាប្រាក់ប្រគេនព្រះសង្ឃ និងរាប់បាត្រ',
      '០១:៣០ រសៀល — ស្ដាប់ធម្មទេសនា និងប្រកាសបញ្ជីនាមសប្បុរសជនឧបត្ថម្ភដីវត្ត',
    ],
    etiquette: 'ពុទ្ធបរិស័ទអាចចូលរួមផ្ទាល់នៅវត្ត ឬឧបត្ថម្ភតាមរយៈទំព័រឧបត្ថម្ភវត្ត ($50 / ម៉ែត្រការ៉េ)។',
  },
  {
    id: 'land-fund-appeal',
    name: 'កម្មវិធីសុំបិណ្ឌបាតបង់ដីវត្តថ្មី ($50/m²)',
    category: 'temple',
    categoryLabel: 'កម្មវិធីកសាងវត្ត',
    khmerDate: 'ដី ១០.៧១ អេកឺ • គោលដៅ $360,000',
    monthBadge: 'កំពុងអំពាវនាវ',
    image: '/images/appeal-letter.jpg',
    imageFit: 'contain',
    imageBg: '#f6ede4',
    buddhaAlt: 'លិខិតអំពាវនាវសុំបិណ្ឌបាតបង់ដីវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា',
    shortDesc:
      'កម្មវិធីប្រមូលបច្ច័យបង់ដីវត្តថ្មីទំហំ ១០.៧១ អេកឺ នៅ 5900 Sioux River Rd, Sioux City, IA ($50 / ម៉ែត្រការ៉េ)។',
    fullDescription:
      'ពុទ្ធិកសមាគម មហាសង្ឃាធិបតី អាយអូវ៉ា សូមបិណ្ឌបាតសប្បុរសជន និងពុទ្ធបរិស័ទគ្រប់មជ្ឈដ្ឋាន ចូលរួមបច្ច័យបង់ដីវត្តថ្មី ដែលមានផ្ទះបន្ទប់គេង ២ បន្ទប់ទឹក ២ ស្រាប់ ក្នុងតម្លៃសរុប $360,000 ដោយដី ១ ម៉ែត្រការ៉េ ស្មើនឹង $50។',
    schedule: [
      'ទទួលបច្ច័យជារៀងរាល់ថ្ងៃ — នៅទីអារាម 5900 Sioux River Rd, Sioux City, IA 51109',
      'តាមរយៈ Zelle / ទូរស័ព្ទ — (507) 251-2360 (ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ)',
      'កត់ត្រាបញ្ជីកិត្តិយស — ប្រគេនបណ្ណសរសើរ និងផ្សាយមេត្តាអនុមោទនាជូនសប្បុរសជន',
    ],
    etiquette: 'សទ្ធា ១ ម៉ែត្រការ៉េ ស្មើនឹង $50 ឬតាមកម្លាំងសទ្ធាជ្រះថ្លារៀងៗខ្លួន។',
  },
  {
    id: 'wat-masterplan-building',
    name: 'កម្មវិធីកសាងសាលាធម្មសភា និងកុដិព្រះសង្ឃ',
    category: 'temple',
    categoryLabel: 'កម្មវិធីកសាងវត្ត',
    khmerDate: 'រៀងរាល់ថ្ងៃសៅរ៍–អាទិត្យ',
    monthBadge: 'គម្រោងកសាងវត្ត',
    image: '/images/pagoda-masterplan.jpg',
    buddhaAlt: 'ប្លង់មេអភិវឌ្ឍន៍វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា',
    shortDesc:
      'កម្មវិធីជួបជុំពុទ្ធបរិស័ទចុងសប្ដាហ៍ ប្រគេនភត្តាហារ រៀបចំទីធ្លាវត្ត និងរួមគំនិតកសាងសាលាធម្មសភា និងកុដិព្រះសង្ឃ។',
    fullDescription:
      'បន្ទាប់ពីការបង់ដីវត្តថ្មី វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា មានផែនការកសាងសាលាធម្មសភា សាលាឆាន់ កុដិព្រះសង្ឃ និងព្រះវិហារតាមប្លង់មេ 3D ដើម្បីបម្រើការប្រតិបត្តិធម៌ និងពិធីបុណ្យប្រពៃណីខ្មែរ។',
    schedule: [
      '០៩:៣០ ព្រឹក — ជួបជុំពុទ្ធបរិស័ទ សម្អាតបរិវេណវត្ត និងទស្សនាទីតាំងកសាង',
      '១១:០០ ថ្ងៃត្រង់ — វេរភត្តាហារប្រគេនព្រះសង្ឃ និងពិសាអាហារសាមគ្គី',
      '០១:៣០ រសៀល — ពិភាក្សាផែនការកសាង និងសូត្រធម៌អនុមោទនាបុណ្យកុសល',
    ],
    etiquette: 'ស្វាគមន៍ពុទ្ធបរិស័ទ និងយុវជនស្ម័គ្រចិត្តចូលរួមជួយកិច្ចការវត្តរៀងរាល់ចុងសប្ដាហ៍។',
  },
  {
    id: 'thngai-sel',
    name: 'ពិធីថ្ងៃសីលប្រចាំខែ (៤ ដង/ខែ)',
    category: 'monthly',
    categoryLabel: 'ថ្ងៃសីលប្រចាំខែ',
    khmerDate: '៨ កើត, ១៥ កើត, ៨ រោច, ១៥ រោច',
    monthBadge: 'ប្រចាំខែ',
    image: '/images/buddha-6.jpg',
    buddhaAlt: 'ព្រះពុទ្ធរូបមាស — ថ្ងៃសីលប្រចាំខែ',
    shortDesc:
      'ការជួបជុំសមាទានសីល ៥ និងសីល ៨ ស្ដាប់ធម្មទេសនា និងចម្រើនសមាធិភាវនាពេញមួយថ្ងៃ។',
    fullDescription:
      'រៀងរាល់ថ្ងៃសីលទាំង ៤ ក្នុងមួយខែ វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា បើកទទួលឧបាសក ឧបាសិកា និងពុទ្ធបរិស័ទទូទៅ មកសមាទានសីល ស្ដាប់ព្រះធម៌ទេសនា និងចម្រើនសមាធិរួមគ្នា។',
    schedule: [
      '០៨:៣០ ព្រឹក — ជួបជុំសមាទានសីល ៥ ឬសីល ៨',
      '១១:០០ ថ្ងៃត្រង់ — ប្រគេនចង្ហាន់ព្រះសង្ឃ និងពិសាអាហារថ្ងៃត្រង់',
      '០២:០០ រសៀល — ស្ដាប់ធម្មទេសនា និងបដិបត្តិសមាធិរួម',
    ],
    etiquette: 'ស្វាគមន៍ពុទ្ធបរិស័ទទាំងអស់ចូលរួមដោយក្ដីជ្រះថ្លា។',
  },
]

/**
 * កម្រងអាល់ប៊ុមរូបភាពតាមកាលបរិច្ឆេទ និងកម្មវិធី (Event Albums)
 * អ្នកអាចបន្ថែមរូបភាពច្រើនសន្លឹកចូលក្នុងអាល់ប៊ុមនីមួយៗតាមរយៈ photos: [ ... ]
 */
export const galleryItems = [
  {
    "id": "album-donor-01",
    "date": "2026-12-14",
    "dateLabel": "១៤ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 14, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $100 • ២ ការ៉េ",
    "eventEn": "Donated $100 • Sioux City, IA",
    "title": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ",
    "titleEn": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-01-1.jpg",
    "description": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ (Sioux City, IA) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $100 • ២ ការ៉េ នៅថ្ងៃទី ១៤ ធ្នូ ២០២៦។",
    "descriptionEn": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ • Sioux City, IA contributed $100 toward the new Watt Mahasanghadhipati land fund on Dec 14, 2026.",
    "photos": [
      {
        "id": "donor-01-1",
        "src": "/images/donors/donor-01-1.jpg",
        "caption": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ (Sioux City, IA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ១)",
        "captionEn": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ • Sioux City, IA — Donated $100 (Photo 1)"
      },
      {
        "id": "donor-01-2",
        "src": "/images/donors/donor-01-2.jpg",
        "caption": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ (Sioux City, IA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ២)",
        "captionEn": "លោក ហេង ស៊ាងហ៊ី និងគ្រួសារ • Sioux City, IA — Donated $100 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-02",
    "date": "2026-12-13",
    "dateLabel": "១៣ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 13, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $100 • ២ ការ៉េ",
    "eventEn": "Donated $100 • Minnesota",
    "title": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ",
    "titleEn": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-02-1.jpg",
    "description": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ (Minnesota) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $100 • ២ ការ៉េ នៅថ្ងៃទី ១៣ ធ្នូ ២០២៦។",
    "descriptionEn": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ • Minnesota contributed $100 toward the new Watt Mahasanghadhipati land fund on Dec 13, 2026.",
    "photos": [
      {
        "id": "donor-02-1",
        "src": "/images/donors/donor-02-1.jpg",
        "caption": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ (Minnesota) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ១)",
        "captionEn": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ • Minnesota — Donated $100 (Photo 1)"
      },
      {
        "id": "donor-02-2",
        "src": "/images/donors/donor-02-2.jpg",
        "caption": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ (Minnesota) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ២)",
        "captionEn": "អ្នកស្រី ជឿប ឈាន ព្រមទាំងគ្រួសារ • Minnesota — Donated $100 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-03",
    "date": "2026-12-13",
    "dateLabel": "១៣ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 13, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $150 • ៣ ការ៉េ",
    "eventEn": "Donated $150 • Rochester, Minnesota",
    "title": "ឧបាសិកា ធឹម ធឿន ព្រមទាំងកូនចៅ",
    "titleEn": "ឧបាសិកា ធឹម ធឿន ព្រមទាំងកូនចៅ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-03-1.jpg",
    "description": "ឧបាសិកា ធឹម ធឿន ព្រមទាំងកូនចៅ (Rochester, Minnesota) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $150 • ៣ ការ៉េ នៅថ្ងៃទី ១៣ ធ្នូ ២០២៦។",
    "descriptionEn": "ឧបាសិកា ធឹម ធឿន ព្រមទាំងកូនចៅ • Rochester, Minnesota contributed $150 toward the new Watt Mahasanghadhipati land fund on Dec 13, 2026.",
    "photos": [
      {
        "id": "donor-03-1",
        "src": "/images/donors/donor-03-1.jpg",
        "caption": "ឧបាសិកា ធឹម ធឿន ព្រមទាំងកូនចៅ (Rochester, Minnesota) — ឧបត្ថម្ភ $150 • ៣ ការ៉េ",
        "captionEn": "ឧបាសិកា ធឹម ធឿន ព្រមទាំងកូនចៅ • Rochester, Minnesota — Donated $150"
      }
    ]
  },
  {
    "id": "album-donor-04",
    "date": "2026-12-09",
    "dateLabel": "០៩ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 9, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $5,000",
    "eventEn": "Donated $5,000 • Minnesota",
    "title": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា",
    "titleEn": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-04-1.jpg",
    "description": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា (Minnesota) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $5,000 នៅថ្ងៃទី ០៩ ធ្នូ ២០២៦។",
    "descriptionEn": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា • Minnesota contributed $5,000 toward the new Watt Mahasanghadhipati land fund on Dec 9, 2026.",
    "photos": [
      {
        "id": "donor-04-1",
        "src": "/images/donors/donor-04-1.jpg",
        "caption": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា (Minnesota) — ឧបត្ថម្ភ $5,000",
        "captionEn": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា • Minnesota — Donated $5,000"
      },
      {
        "id": "donor-04-1",
        "src": "/images/donors/donor-04-2.jpg",
        "caption": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា (Minnesota) — ឧបត្ថម្ភ $5,000",
        "captionEn": "លោក លោកស្រី រស់នៅរដ្ឋមីនីសូតា • Minnesota — Donated $5,000"
      }
    ]
  },
  {
    "id": "album-donor-05",
    "date": "2026-12-07",
    "dateLabel": "០៧ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 7, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $200 • ៤ ការ៉េ",
    "eventEn": "Donated $200 • Minnesota",
    "title": "Mrs. Srey Neang Khuon and family",
    "titleEn": "Mrs. Srey Neang Khuon and family",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-05-1.jpg",
    "description": "Mrs. Srey Neang Khuon and family (Minnesota) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $200 • ៤ ការ៉េ នៅថ្ងៃទី ០៧ ធ្នូ ២០២៦។",
    "descriptionEn": "Mrs. Srey Neang Khuon and family • Minnesota contributed $200 toward the new Watt Mahasanghadhipati land fund on Dec 7, 2026.",
    "photos": [
      {
        "id": "donor-05-1",
        "src": "/images/donors/donor-05-1.jpg",
        "caption": "Mrs. Srey Neang Khuon and family (Minnesota) — ឧបត្ថម្ភ $200 • ៤ ការ៉េ (រូបទី ១)",
        "captionEn": "Mrs. Srey Neang Khuon and family • Minnesota — Donated $200 (Photo 1)"
      },
      {
        "id": "donor-05-2",
        "src": "/images/donors/donor-05-2.jpg",
        "caption": "Mrs. Srey Neang Khuon and family (Minnesota) — ឧបត្ថម្ភ $200 • ៤ ការ៉េ (រូបទី ២)",
        "captionEn": "Mrs. Srey Neang Khuon and family • Minnesota — Donated $200 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-06",
    "date": "2026-12-06",
    "dateLabel": "០៦ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 6, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $350 • ៧ ការ៉េ",
    "eventEn": "Donated $350 • Ohio",
    "title": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ",
    "titleEn": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-06-1.jpg",
    "description": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ (Ohio) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $350 • ៧ ការ៉េ នៅថ្ងៃទី ០៦ ធ្នូ ២០២៦។",
    "descriptionEn": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ • Ohio contributed $350 toward the new Watt Mahasanghadhipati land fund on Dec 6, 2026.",
    "photos": [
      {
        "id": "donor-06-1",
        "src": "/images/donors/donor-06-1.jpg",
        "caption": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ (Ohio) — ឧបត្ថម្ភ $350 • ៧ ការ៉េ (រូបទី ១)",
        "captionEn": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ • Ohio — Donated $350 (Photo 1)"
      },
      {
        "id": "donor-06-2",
        "src": "/images/donors/donor-06-2.jpg",
        "caption": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ (Ohio) — ឧបត្ថម្ភ $350 • ៧ ការ៉េ (រូបទី ២)",
        "captionEn": "ឧបាសិកា ហែម ញឹម (Gnism Hem / ញោម រួន) ព្រមទាំងកូនចៅ • Ohio — Donated $350 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-07",
    "date": "2026-12-05",
    "dateLabel": "០៥ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 5, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $100 • ២ ការ៉េ",
    "eventEn": "Donated $100 • Long Beach, CA",
    "title": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល",
    "titleEn": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-07-1.jpg",
    "description": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល (Long Beach, CA) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $100 • ២ ការ៉េ នៅថ្ងៃទី ០៥ ធ្នូ ២០២៦។",
    "descriptionEn": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល • Long Beach, CA contributed $100 toward the new Watt Mahasanghadhipati land fund on Dec 5, 2026.",
    "photos": [
      {
        "id": "donor-07-1",
        "src": "/images/donors/donor-07-1.jpg",
        "caption": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល (Long Beach, CA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ១)",
        "captionEn": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល • Long Beach, CA — Donated $100 (Photo 1)"
      },
      {
        "id": "donor-07-2",
        "src": "/images/donors/donor-07-2.jpg",
        "caption": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល (Long Beach, CA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ២)",
        "captionEn": "លោកម្ចាស់ វ៉ែន សុភារិន គង់នៅវត្តសន្សំកុសល • Long Beach, CA — Donated $100 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-08",
    "date": "2026-12-04",
    "dateLabel": "០៤ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 4, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $100 • ២ ការ៉េ",
    "eventEn": "Donated $100",
    "title": "Mrs. Theany Neak and family",
    "titleEn": "Mrs. Theany Neak and family",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-08-1.jpg",
    "description": "Mrs. Theany Neak and family បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $100 • ២ ការ៉េ នៅថ្ងៃទី ០៤ ធ្នូ ២០២៦។",
    "descriptionEn": "Mrs. Theany Neak and family contributed $100 toward the new Watt Mahasanghadhipati land fund on Dec 4, 2026.",
    "photos": [
      {
        "id": "donor-08-1",
        "src": "/images/donors/donor-08-1.jpg",
        "caption": "Mrs. Theany Neak and family — ឧបត្ថម្ភ $100 • ២ ការ៉េ",
        "captionEn": "Mrs. Theany Neak and family — Donated $100"
      }
    ]
  },
  {
    "id": "album-donor-09",
    "date": "2026-12-04",
    "dateLabel": "០៤ ធ្នូ ២០២៦",
    "dateLabelEn": "Dec 4, 2026",
    "monthKey": "2026-12",
    "monthLabel": "ខែធ្នូ ២០២៦",
    "monthLabelEn": "December 2026",
    "event": "ឧបត្ថម្ភ $50 • ១ ការ៉េ",
    "eventEn": "Donated $50",
    "title": "ឧបាសិកា ដូត ធី (ជូត ធី) និងកូនស្រី Nicki Cheak ព្រមទាំងកូនចៅ",
    "titleEn": "ឧបាសិកា ដូត ធី (ជូត ធី) និងកូនស្រី Nicki Cheak ព្រមទាំងកូនចៅ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-09-1.jpg",
    "description": "ឧបាសិកា ដូត ធី (ជូត ធី) និងកូនស្រី Nicki Cheak ព្រមទាំងកូនចៅ បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $50 • ១ ការ៉េ នៅថ្ងៃទី ០៤ ធ្នូ ២០២៦។",
    "descriptionEn": "ឧបាសិកា ដូត ធី (ជូត ធី) និងកូនស្រី Nicki Cheak ព្រមទាំងកូនចៅ contributed $50 toward the new Watt Mahasanghadhipati land fund on Dec 4, 2026.",
    "photos": [
      {
        "id": "donor-09-1",
        "src": "/images/donors/donor-09-1.jpg",
        "caption": "ឧបាសិកា ដូត ធី (ជូត ធី) និងកូនស្រី Nicki Cheak ព្រមទាំងកូនចៅ — ឧបត្ថម្ភ $50 • ១ ការ៉េ",
        "captionEn": "ឧបាសិកា ដូត ធី (ជូត ធី) និងកូនស្រី Nicki Cheak ព្រមទាំងកូនចៅ — Donated $50"
      }
    ]
  },
  {
    "id": "album-donor-24",
    "date": "2026-11-27",
    "dateLabel": "២៧ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 27, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $500 • ១០ ការ៉េ",
    "eventEn": "Donated $500",
    "title": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ",
    "titleEn": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-24-1.jpg",
    "description": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $500 • ១០ ការ៉េ នៅថ្ងៃទី ២៧ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ contributed $500 toward the new Watt Mahasanghadhipati land fund on Nov 27, 2026.",
    "photos": [
      {
        "id": "donor-24-1",
        "src": "/images/donors/donor-24-1.jpg",
        "caption": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ — ឧបត្ថម្ភ $500 • ១០ ការ៉េ (រូបទី ១)",
        "captionEn": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ — Donated $500 (Photo 1)"
      },
      {
        "id": "donor-24-2",
        "src": "/images/donors/donor-24-2.jpg",
        "caption": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ — ឧបត្ថម្ភ $500 • ១០ ការ៉េ (រូបទី ២)",
        "captionEn": "ឧ.ស ហែម ហេង និងឧ.សិ យក់ ហ៊ន ព្រមទាំងកូនចៅ — Donated $500 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-25",
    "date": "2026-11-27",
    "dateLabel": "២៧ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 27, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $30",
    "eventEn": "Donated $30",
    "title": "Mr. Sat Khourn and family",
    "titleEn": "Mr. Sat Khourn and family",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-25-1.jpg",
    "description": "Mr. Sat Khourn and family បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $30 នៅថ្ងៃទី ២៧ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "Mr. Sat Khourn and family contributed $30 toward the new Watt Mahasanghadhipati land fund on Nov 27, 2026.",
    "photos": [
      {
        "id": "donor-25-1",
        "src": "/images/donors/donor-25-1.jpg",
        "caption": "Mr. Sat Khourn and family — ឧបត្ថម្ភ $30",
        "captionEn": "Mr. Sat Khourn and family — Donated $30"
      }
    ]
  },
  {
    "id": "album-donor-26",
    "date": "2026-11-27",
    "dateLabel": "២៧ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 27, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $800 • ១៦ ម៉ែត្រការ៉េ",
    "eventEn": "Donated $800 • វត្តមុនីសុតារាម",
    "title": "ភិក្ខុ អគ្គធីរោ ផិត សាវ៉េត គង់នៅវត្តមុនីសុតារាម",
    "titleEn": "ភិក្ខុ អគ្គធីរោ ផិត សាវ៉េត គង់នៅវត្តមុនីសុតារាម",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-26-1.jpg",
    "description": "ភិក្ខុ អគ្គធីរោ ផិត សាវ៉េត គង់នៅវត្តមុនីសុតារាម (វត្តមុនីសុតារាម) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $800 • ១៦ ម៉ែត្រការ៉េ នៅថ្ងៃទី ២៧ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "ភិក្ខុ អគ្គធីរោ ផិត សាវ៉េត គង់នៅវត្តមុនីសុតារាម • វត្តមុនីសុតារាម contributed $800 toward the new Watt Mahasanghadhipati land fund on Nov 27, 2026.",
    "photos": [
      {
        "id": "donor-26-1",
        "src": "/images/donors/donor-26-1.jpg",
        "caption": "ភិក្ខុ អគ្គធីរោ ផិត សាវ៉េត គង់នៅវត្តមុនីសុតារាម (វត្តមុនីសុតារាម) — ឧបត្ថម្ភ $800 • ១៦ ម៉ែត្រការ៉េ",
        "captionEn": "ភិក្ខុ អគ្គធីរោ ផិត សាវ៉េត គង់នៅវត្តមុនីសុតារាម • វត្តមុនីសុតារាម — Donated $800"
      }
    ]
  },
  {
    "id": "album-donor-27",
    "date": "2026-11-26",
    "dateLabel": "២៦ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 26, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $50 • ១ ការ៉េ",
    "eventEn": "Donated $50",
    "title": "ឧ.សិ សេង ជីវ៉ា និង ចេនណា",
    "titleEn": "ឧ.សិ សេង ជីវ៉ា និង ចេនណា",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-27-1.jpg",
    "description": "ឧ.សិ សេង ជីវ៉ា និង ចេនណា បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $50 • ១ ការ៉េ នៅថ្ងៃទី ២៦ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "ឧ.សិ សេង ជីវ៉ា និង ចេនណា contributed $50 toward the new Watt Mahasanghadhipati land fund on Nov 26, 2026.",
    "photos": [
      {
        "id": "donor-27-1",
        "src": "/images/donors/donor-27-1.jpg",
        "caption": "ឧ.សិ សេង ជីវ៉ា និង ចេនណា — ឧបត្ថម្ភ $50 • ១ ការ៉េ",
        "captionEn": "ឧ.សិ សេង ជីវ៉ា និង ចេនណា — Donated $50"
      }
    ]
  },
  {
    "id": "album-donor-28",
    "date": "2026-11-26",
    "dateLabel": "២៦ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 26, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $50 • ១ ការ៉េ",
    "eventEn": "Donated $50",
    "title": "អ្នកនាង Mony Pen + គ្រួសារ",
    "titleEn": "អ្នកនាង Mony Pen + គ្រួសារ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-28-1.jpg",
    "description": "អ្នកនាង Mony Pen + គ្រួសារ បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $50 • ១ ការ៉េ នៅថ្ងៃទី ២៦ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "អ្នកនាង Mony Pen + គ្រួសារ contributed $50 toward the new Watt Mahasanghadhipati land fund on Nov 26, 2026.",
    "photos": [
      {
        "id": "donor-28-1",
        "src": "/images/donors/donor-28-1.jpg",
        "caption": "អ្នកនាង Mony Pen + គ្រួសារ — ឧបត្ថម្ភ $50 • ១ ការ៉េ",
        "captionEn": "អ្នកនាង Mony Pen + គ្រួសារ — Donated $50"
      }
    ]
  },
  {
    "id": "album-donor-33",
    "date": "2026-11-25",
    "dateLabel": "២៥ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 25, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $200 • ៤ ការ៉េ",
    "eventEn": "Donated $200 • Rochester, Minnesota",
    "title": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ",
    "titleEn": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-33-1.jpg",
    "description": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ (Rochester, Minnesota) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $200 • ៤ ការ៉េ នៅថ្ងៃទី ២៥ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ • Rochester, Minnesota contributed $200 toward the new Watt Mahasanghadhipati land fund on Nov 25, 2026.",
    "photos": [
      {
        "id": "donor-33-1",
        "src": "/images/donors/donor-33-1.jpg",
        "caption": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ (Rochester, Minnesota) — ឧបត្ថម្ភ $200 • ៤ ការ៉េ (រូបទី ១)",
        "captionEn": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ • Rochester, Minnesota — Donated $200 (Photo 1)"
      },
      {
        "id": "donor-33-2",
        "src": "/images/donors/donor-33-2.jpg",
        "caption": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ (Rochester, Minnesota) — ឧបត្ថម្ភ $200 • ៤ ការ៉េ (រូបទី ២)",
        "captionEn": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ • Rochester, Minnesota — Donated $200 (Photo 2)"
      },
      {
        "id": "donor-33-3",
        "src": "/images/donors/donor-33-3.jpg",
        "caption": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ (Rochester, Minnesota) — ឧបត្ថម្ភ $200 • ៤ ការ៉េ (រូបទី ៣)",
        "captionEn": "អ្នកស្រី សុខជា ព្រមទាំងគ្រួសារ • Rochester, Minnesota — Donated $200 (Photo 3)"
      }
    ]
  },
  {
    "id": "album-donor-38",
    "date": "2026-11-24",
    "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 24, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $100 • ២ ការ៉េ",
    "eventEn": "Donated $100 • Des Moines, IA",
    "title": "Ret Chin , Hiemolly Thach",
    "titleEn": "Ret Chin , Hiemolly Thach",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-38-1.jpg",
    "description": "Ret Chin , Hiemolly Thach (Des Moines, IA) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $100 • ២ ការ៉េ នៅថ្ងៃទី ២៤ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "Ret Chin , Hiemolly Thach • Des Moines, IA contributed $100 toward the new Watt Mahasanghadhipati land fund on Nov 24, 2026.",
    "photos": [
      {
        "id": "donor-38-1",
        "src": "/images/donors/donor-38-1.jpg",
        "caption": "Ret Chin , Hiemolly Thach (Des Moines, IA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ១)",
        "captionEn": "Ret Chin , Hiemolly Thach • Des Moines, IA — Donated $100 (Photo 1)"
      },
      {
        "id": "donor-38-2",
        "src": "/images/donors/donor-38-2.jpg",
        "caption": "Ret Chin , Hiemolly Thach (Des Moines, IA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ២)",
        "captionEn": "Ret Chin , Hiemolly Thach • Des Moines, IA — Donated $100 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-42",
    "date": "2026-11-24",
    "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 24, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $50 • ១ ការ៉េ",
    "eventEn": "Donated $50 • Des Moines, IA",
    "title": "San Bend ព្រមទាំងគ្រួសារ",
    "titleEn": "San Bend ព្រមទាំងគ្រួសារ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-42-1.jpg",
    "description": "San Bend ព្រមទាំងគ្រួសារ (Des Moines, IA) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $50 • ១ ការ៉េ នៅថ្ងៃទី ២៤ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "San Bend ព្រមទាំងគ្រួសារ • Des Moines, IA contributed $50 toward the new Watt Mahasanghadhipati land fund on Nov 24, 2026.",
    "photos": [
      {
        "id": "donor-42-1",
        "src": "/images/donors/donor-42-1.jpg",
        "caption": "San Bend ព្រមទាំងគ្រួសារ (Des Moines, IA) — ឧបត្ថម្ភ $50 • ១ ការ៉េ (រូបទី ១)",
        "captionEn": "San Bend ព្រមទាំងគ្រួសារ • Des Moines, IA — Donated $50 (Photo 1)"
      },
      {
        "id": "donor-42-2",
        "src": "/images/donors/donor-42-2.jpg",
        "caption": "San Bend ព្រមទាំងគ្រួសារ (Des Moines, IA) — ឧបត្ថម្ភ $50 • ១ ការ៉េ (រូបទី ២)",
        "captionEn": "San Bend ព្រមទាំងគ្រួសារ • Des Moines, IA — Donated $50 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-43",
    "date": "2026-11-24",
    "dateLabel": "២៤ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 24, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $100 • ២ ការ៉េ",
    "eventEn": "Donated $100 • Des Moines, IA",
    "title": "Chhoum Cheakong ព្រមទាំងគ្រួសារ",
    "titleEn": "Chhoum Cheakong ព្រមទាំងគ្រួសារ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-43-1.jpg",
    "description": "Chhoum Cheakong ព្រមទាំងគ្រួសារ (Des Moines, IA) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $100 • ២ ការ៉េ នៅថ្ងៃទី ២៤ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "Chhoum Cheakong ព្រមទាំងគ្រួសារ • Des Moines, IA contributed $100 toward the new Watt Mahasanghadhipati land fund on Nov 24, 2026.",
    "photos": [
      {
        "id": "donor-43-1",
        "src": "/images/donors/donor-43-1.jpg",
        "caption": "Chhoum Cheakong ព្រមទាំងគ្រួសារ (Des Moines, IA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ១)",
        "captionEn": "Chhoum Cheakong ព្រមទាំងគ្រួសារ • Des Moines, IA — Donated $100 (Photo 1)"
      },
      {
        "id": "donor-43-2",
        "src": "/images/donors/donor-43-2.jpg",
        "caption": "Chhoum Cheakong ព្រមទាំងគ្រួសារ (Des Moines, IA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ២)",
        "captionEn": "Chhoum Cheakong ព្រមទាំងគ្រួសារ • Des Moines, IA — Donated $100 (Photo 2)"
      },
      {
        "id": "donor-43-3",
        "src": "/images/donors/donor-43-3.jpg",
        "caption": "Chhoum Cheakong ព្រមទាំងគ្រួសារ (Des Moines, IA) — ឧបត្ថម្ភ $100 • ២ ការ៉េ (រូបទី ៣)",
        "captionEn": "Chhoum Cheakong ព្រមទាំងគ្រួសារ • Des Moines, IA — Donated $100 (Photo 3)"
      }
    ]
  },
  {
    "id": "album-donor-46",
    "date": "2026-11-23",
    "dateLabel": "២៣ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 23, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $40",
    "eventEn": "Donated $40 • Rochester, MN",
    "title": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ",
    "titleEn": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-46-1.jpg",
    "description": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ (Rochester, MN) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $40 នៅថ្ងៃទី ២៣ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ • Rochester, MN contributed $40 toward the new Watt Mahasanghadhipati land fund on Nov 23, 2026.",
    "photos": [
      {
        "id": "donor-46-1",
        "src": "/images/donors/donor-46-1.jpg",
        "caption": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ (Rochester, MN) — ឧបត្ថម្ភ $40 (រូបទី ១)",
        "captionEn": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ • Rochester, MN — Donated $40 (Photo 1)"
      },
      {
        "id": "donor-46-2",
        "src": "/images/donors/donor-46-2.jpg",
        "caption": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ (Rochester, MN) — ឧបត្ថម្ភ $40 (រូបទី ២)",
        "captionEn": "លោក ផ្លុង ខន និងអ្នកស្រី អែម ផានន្នី ព្រមទាំងគ្រួសារ • Rochester, MN — Donated $40 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-47",
    "date": "2026-11-21",
    "dateLabel": "២១ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 21, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $1,000 • ២០ ការ៉េ",
    "eventEn": "Donated $1,000",
    "title": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ",
    "titleEn": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-47-1.jpg",
    "description": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $1,000 • ២០ ការ៉េ នៅថ្ងៃទី ២១ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ contributed $1,000 toward the new Watt Mahasanghadhipati land fund on Nov 21, 2026.",
    "photos": [
      {
        "id": "donor-47-1",
        "src": "/images/donors/donor-47-1.jpg",
        "caption": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ — ឧបត្ថម្ភ $1,000 • ២០ ការ៉េ (រូបទី ១)",
        "captionEn": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ — Donated $1,000 (Photo 1)"
      },
      {
        "id": "donor-47-2",
        "src": "/images/donors/donor-47-2.jpg",
        "caption": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ — ឧបត្ថម្ភ $1,000 • ២០ ការ៉េ (រូបទី ២)",
        "captionEn": "ឧ.ស បួ សំណាង និងឧ.សិ លឹម រ៉ើន និងកូនចៅ — Donated $1,000 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-50",
    "date": "2026-11-19",
    "dateLabel": "១៩ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 19, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $500 • ១០ ការ៉េ",
    "eventEn": "Donated $500",
    "title": "Yorn Yan ប្រធាន UCAM and family",
    "titleEn": "Yorn Yan ប្រធាន UCAM and family",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-50-1.jpg",
    "description": "Yorn Yan ប្រធាន UCAM and family បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $500 • ១០ ការ៉េ នៅថ្ងៃទី ១៩ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "Yorn Yan ប្រធាន UCAM and family contributed $500 toward the new Watt Mahasanghadhipati land fund on Nov 19, 2026.",
    "photos": [
      {
        "id": "donor-50-1",
        "src": "/images/donors/donor-50-1.jpg",
        "caption": "Yorn Yan ប្រធាន UCAM and family — ឧបត្ថម្ភ $500 • ១០ ការ៉េ (រូបទី ១)",
        "captionEn": "Yorn Yan ប្រធាន UCAM and family — Donated $500 (Photo 1)"
      },
      {
        "id": "donor-50-2",
        "src": "/images/donors/donor-50-2.jpg",
        "caption": "Yorn Yan ប្រធាន UCAM and family — ឧបត្ថម្ភ $500 • ១០ ការ៉េ (រូបទី ២)",
        "captionEn": "Yorn Yan ប្រធាន UCAM and family — Donated $500 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-52",
    "date": "2026-11-19",
    "dateLabel": "១៩ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 19, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $500 • ១០ ការ៉េ",
    "eventEn": "Donated $500 • ប្រទេសអូស្ត្រាលី (Australia)",
    "title": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ",
    "titleEn": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-52-1.jpg",
    "description": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ (ប្រទេសអូស្ត្រាលី (Australia)) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $500 • ១០ ការ៉េ នៅថ្ងៃទី ១៩ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ • ប្រទេសអូស្ត្រាលី (Australia) contributed $500 toward the new Watt Mahasanghadhipati land fund on Nov 19, 2026.",
    "photos": [
      {
        "id": "donor-52-1",
        "src": "/images/donors/donor-52-1.jpg",
        "caption": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ (ប្រទេសអូស្ត្រាលី (Australia)) — ឧបត្ថម្ភ $500 • ១០ ការ៉េ (រូបទី ១)",
        "captionEn": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ • ប្រទេសអូស្ត្រាលី (Australia) — Donated $500 (Photo 1)"
      },
      {
        "id": "donor-52-2",
        "src": "/images/donors/donor-52-2.jpg",
        "caption": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ (ប្រទេសអូស្ត្រាលី (Australia)) — ឧបត្ថម្ភ $500 • ១០ ការ៉េ (រូបទី ២)",
        "captionEn": "ឧ.ស កែវ រេយ៏ និងឧ.សិ ត្រាមុជ នារីរ័ត្ន ព្រមទាំងកូនចៅ • ប្រទេសអូស្ត្រាលី (Australia) — Donated $500 (Photo 2)"
      }
    ]
  },
  {
    "id": "album-donor-61",
    "date": "2026-11-01",
    "dateLabel": "០១ វិច្ឆិកា ២០២៦",
    "dateLabelEn": "Nov 1, 2026",
    "monthKey": "2026-11",
    "monthLabel": "ខែវិច្ឆិកា ២០២៦",
    "monthLabelEn": "November 2026",
    "event": "ឧបត្ថម្ភ $150",
    "eventEn": "Donated $150 • Sioux City, IA",
    "title": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ",
    "titleEn": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ",
    "category": "អ្នកចូលរួមកសាង",
    "categoryEn": "Contributors",
    "src": "/images/donors/donor-61-1.jpg",
    "description": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ (Sioux City, IA) បានចូលរួមបច្ច័យជាវដីកសាងវត្តមហាសង្ឃាធិបតី ចំនួន $150 នៅថ្ងៃទី ០១ វិច្ឆិកា ២០២៦។",
    "descriptionEn": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ • Sioux City, IA contributed $150 toward the new Watt Mahasanghadhipati land fund on Nov 1, 2026.",
    "photos": [
      {
        "id": "donor-61-1",
        "src": "/images/donors/donor-61-1.jpg",
        "caption": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ (Sioux City, IA) — ឧបត្ថម្ភ $150 (រូបទី ១)",
        "captionEn": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ • Sioux City, IA — Donated $150 (Photo 1)"
      },
      {
        "id": "donor-61-2",
        "src": "/images/donors/donor-61-2.jpg",
        "caption": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ (Sioux City, IA) — ឧបត្ថម្ភ $150 (រូបទី ២)",
        "captionEn": "បងស្រី នង នីន (Nin Norng) និងកូនចៅ • Sioux City, IA — Donated $150 (Photo 2)"
      }
    ]
  },
  {
    id: 'album-land-appeal',
    date: '2026-11-15',
    dateLabel: '១៥ វិច្ឆិកា ២០២៦',
    dateLabelEn: 'Nov 15, 2026',
    monthKey: '2026-11',
    monthLabel: 'ខែវិច្ឆិកា ២០២៦',
    monthLabelEn: 'November 2026',
    event: 'ទិវាផ្ដួចផ្ដើម និងបង់ដីវត្តថ្មី',
    eventEn: 'New Temple Land Appeal Launch',
    title: 'លិខិតអំពាវនាវ ព្រះគ្រូចៅអធិការ និងទិដ្ឋភាពដីវត្តថ្មី ១០.៧១ អេកឺ',
    titleEn: 'Official Land Appeal, Founding Abbot & 10.71-Acre Grounds',
    category: 'ព្រះសង្ឃ និងដីវត្តថ្មី',
    categoryEn: 'Monks & New Land',
    src: '/images/abbot.jpg',
    description:
      'កម្រងរូបភាពព្រះគ្រូចៅអធិការ ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ លិខិតអំពាវនាវផ្លូវការ និងទីតាំងដីវត្តថ្មីនៅ Sioux City, IA។',
    descriptionEn:
      'Photos of Founding Abbot Bhikkhu Chandaravoth Hou, the official land appeal letter, and the 10.71-acre Sioux City grounds.',
    photos: [
      {
        id: 'land-1',
        src: '/images/abbot.jpg',
        caption: 'ព្រះគ្រូចៅអធិការ ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ ដឹកនាំកសាងវត្តថ្មី',
        captionEn: 'Founding Abbot Bhikkhu Phurivaddho Chandaravoth Hou',
      },
      {
        id: 'land-2',
        src: '/images/appeal-letter.jpg',
        caption: 'លិខិតអំពាវនាវសុំបិណ្ឌបាតបង់ដីវត្តថ្មី ១០.៧១ អេកឺ ($360,000)',
        captionEn: 'Official Land Fund Appeal Letter ($50/m²)',
      },
      {
        id: 'land-3',
        src: '/images/hero-pagoda.jpg',
        caption: 'ចក្ខុវិស័យព្រះវិហារ និងស្រះឈូកវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា',
        captionEn: 'Sanctuary & Lotus Pond Architectural Vision',
      },
      {
        id: 'land-4',
        src: '/images/pagoda-masterplan.jpg',
        caption: 'ប្លង់មេអភិវឌ្ឍន៍ទីធ្លាវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា',
        captionEn: 'Watt Mahasanghadhipati Masterplan Overview',
      },
    ],
  },
  {
    id: 'album-dhamma-retreat',
    date: '2026-09-20',
    dateLabel: '២០ កញ្ញា ២០២៦',
    dateLabelEn: 'Sep 20, 2026',
    monthKey: '2026-09',
    monthLabel: 'ខែកញ្ញា ២០២៦',
    monthLabelEn: 'September 2026',
    event: 'វគ្គសមាធិ និងសូត្រមន្តថ្ងៃសីល',
    eventEn: 'Holy Day Meditation & Chanting',
    title: 'ការប្រតិបត្តិសមាធិ សមាទានសីល និងសូត្រមន្តពេលព្រឹក-ល្ងាច',
    titleEn: 'Daily Chanting, Precepts & Mindfulness Meditation',
    category: 'ការប្រតិបត្តិធម៌',
    categoryEn: 'Dhamma Practice',
    src: '/images/dhamma-practice.jpg',
    description:
      'ព្រះសង្ឃ និងឧបាសក ឧបាសិកាជួបជុំសមាទានសីល ស្ដាប់ធម្មទេសនា និងចម្រើនអានាបានស្សតិកម្មដ្ឋាន។',
    descriptionEn:
      'Monks and devotees practicing mindfulness breathing, Paritta chanting, and Dhamma reflection.',
    photos: [
      {
        id: 'dhamma-1',
        src: '/images/dhamma-practice.jpg',
        caption: 'ព្រះសង្ឃគង់សមាធិ និងសូត្រធម៌នមស្ការពេលព្រឹក',
        captionEn: 'Morning Monastic Chanting & Meditation',
      },
      {
        id: 'dhamma-2',
        src: '/images/buddha-6.jpg',
        caption: 'ព្រះពុទ្ធរូបមាស និងភាពស្ងប់ស្ងាត់នាថ្ងៃសីល',
        captionEn: 'Golden Buddha Statue on Monthly Holy Day',
      },
      {
        id: 'dhamma-3',
        src: '/images/buddha-4.jpg',
        caption: 'ការរៀបចំទីធ្លាភាវនា និងតាំងសមាធិ',
        captionEn: 'Contemplative Sanctuary Corner',
      },
      {
        id: 'dhamma-4',
        src: '/images/buddha-5.jpg',
        caption: 'បរិយាកាសសន្តិភាពផ្លូវចិត្តក្នុងសាលាធម្មសភា',
        captionEn: 'Peaceful Dhamma Hall Atmosphere',
      },
    ],
  },
]
