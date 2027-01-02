// Every app on the site, described for people who search in English or Roman Urdu.
// Used by the "In English" part of each app page, the /apps page, the sitemap and
// the details Google reads. Say only what the app really does.
// price: rupees, 0 = free. Leave it out when the price is given on WhatsApp.

export const SITE_URL = "https://www.hmtfinancialservices.com";

export const APPS_INFO = [
  {
    slug: "test-prep", name: "HMT Test Preparation", group: "Study", category: "EducationalApplication", price: 1000, trial: "2 days free, then Rs 1,000 once",
    icon: "/test-prep/icon.png", share: "/test-prep/share.jpg", android: true,
    line: "ETEA and KPPSC teaching tests: PST, CT, TT, AT, PET, DM, Qari, CT-IT and SST",
    english: "HMT Test Preparation is an Android app for teaching job tests in Khyber Pakhtunkhwa. It has questions from 69 past papers, 115 lessons that start from zero, and the reason for every answer in Urdu.",
    points: ["PST, CT, TT, AT, PET, DM, Qari, CT-IT, SST General, SST-IT and Computer Operator", "Timed past papers, most of them from 2019 to 2025", "Questions from class 1 to 12 books by chapter and by topic, with book exercises", "109 tables to revise at a glance: poems and poets, dates, units, formulas", "Maths solved step by step, 41 kinds of question", "Your mistakes are saved and asked again", "Works without internet"],
    roman: "ETEA test ki tayari Urdu mein: PST, CT, TT, AT, PET aur DM ke purane papers, har jawab ki wajah aur maths qadam ba qadam. Pehle 2 din muft hain.",
  },
  {
    slug: "gas-khata", name: "Gas Khata", group: "Shops", category: "BusinessApplication", trial: "5 days free, then a licence",
    icon: "/gas-khata/icon.png", share: "/gas-khata/share.jpg", android: true,
    line: "LPG shop and gas agency accounts: sales by kg, cylinders, security and udhaar",
    english: "Gas Khata is an Android app for LPG shops and gas agencies in Pakistan. It keeps gas sales, cylinders, security deposits, customer accounts and daily profit in one place, in Urdu.",
    points: ["Sell gas by kg or by rupees", "Filled and empty cylinders, and who has which one", "Security deposits for cylinders", "Customer khata with rates, as PDF or picture", "Daily cash and profit on the owner's phone"],
    roman: "LPG gas ki dukan ka hisab: cylinder, security, udhaar khata, roz ki sale aur munafa, sab Urdu mein mobile par. Pehle 5 din muft hain.",
  },
  {
    slug: "catering", name: "HMT Catering", group: "Shops", category: "BusinessApplication", price: 1000, trial: "2 days free, then Rs 1,000 once",
    icon: "/catering/icon.png", share: "/catering/share.jpg", android: true,
    line: "Caterers and pakwan centres: bookings, degs and ration, khata and profit of every event",
    english: "HMT Catering is an Android app for caterers and pakwan centres in Pakistan. It keeps bookings on a calendar, works out the degs and the ration for the number of guests, and keeps customer, supplier and worker accounts and the profit of each event, in Urdu or English.",
    points: ["Bookings calendar with date, guests, venue and advance", "Per head menus, degs, tables and chairs, waiters and stage in one booking", "Ration list and estimated cost worked out from the menu", "Kitchen sheet for the cook, without prices", "Quotation and bill with your logo, as picture or PDF", "Customer, supplier and worker khata with WhatsApp reminders", "Profit of every event and of the month"],
    roman: "Catering aur pakwan center ka hisab: booking, degon ka ration, advance aur baqaya, supplier aur mazdoori ka khata aur har taqreeb ka munafa, sab mobile par. Pehle 2 din muft hain.",
  },
  {
    slug: "khushboo", name: "HMT Khushboo", group: "Shops", category: "BusinessApplication", price: 1500, trial: "2 days free, then Rs 1,500 once",
    icon: "/khushboo/icon.png", share: "/khushboo/share.jpg", android: true,
    line: "Attar and perfume shop: tola and ml, mixing, bottles, discounts, khata and profit",
    english: "HMT Khushboo is an Android app for attar and perfume shops in Pakistan. It sells by tola, ml or bottle, works out how much of each attar and spirit to pour, and keeps stock, customer accounts and profit, in Urdu or English.",
    points: ["Attar by tola and ml, spray perfume, bakhoor and empty bottles", "Mixing: choose bottle size and strength, see how many ml of each attar to pour", "Saved recipes for regular customers", "Discount in rupees or percent, and a limit for staff", "Bills with your shop's logo, as picture or PDF", "Customer and supplier khata with WhatsApp reminders", "Profit after cost, testers, waste and expenses"],
    roman: "Attar aur perfume ki dukan ka hisab: tola aur ml mein sale, khushboo ki mixing, bottlen, discount, udhaar khata aur munafa, sab mobile par. Pehle 2 din muft hain.",
  },
  {
    slug: "pos", name: "HMT POS", group: "Shops", category: "BusinessApplication", price: 0, trial: "Free",
    icon: "/pos/icon.png", share: "/pos/share.png", android: true,
    line: "Shop billing, barcode, stock and udhaar for kiryana, clothes, mobile and medical shops",
    english: "HMT POS is a free billing and stock app for small shops in Pakistan. It turns an Android phone into a shop counter, in Urdu or English, and works without internet.",
    points: ["Scan barcodes with the phone camera", "Cash, Easypaisa, JazzCash, bank or udhaar on one bill", "Print on a Bluetooth receipt printer or send the bill on WhatsApp", "Low stock and expiry warnings", "Daily sales, expenses and profit"],
    roman: "Kiryana store, kapray, mobile ya medical store ka hisab: bill banayen, stock dekhen aur udhaar khata rakhen. Bilkul muft, internet ke baghair.",
  },
  {
    slug: "doodh", name: "HMT Doodh", group: "Shops", category: "BusinessApplication", price: 0, trial: "Free",
    icon: "/doodh/icon.png", share: "/doodh/share.png", android: true,
    line: "Milk shop and home delivery accounts with monthly bills",
    english: "HMT Doodh is a free Android app for milk shops and milk delivery in Pakistan. It records counter sales and home delivery, and makes each customer's monthly bill.",
    points: ["Morning and evening delivery lists by street", "Missed days (nagha) taken off the bill", "Monthly bill on WhatsApp", "Milk suppliers and their payments", "Stock of dahi, barfi, ghee and makhan"],
    roman: "Doodh ki dukan aur ghar ghar doodh ka hisab: nagha, mahana bill aur gawalon ki payment. Muft Urdu app.",
  },
  {
    slug: "darzi", name: "HMT Darzi", group: "Shops", category: "BusinessApplication", price: 0, trial: "Free",
    icon: "/darzi/icon.png", share: "/darzi/share.png", android: true,
    line: "Tailor shop measurements, orders and delivery dates",
    english: "HMT Darzi is a free Android app for tailor shops. It replaces the measurement book: every customer's naap, every order and every delivery date stays on the phone.",
    points: ["Measurements for each family member", "Men's and women's suits, waistcoat, pant, coat and children", "Warning when a day has too many orders", "Worker wages and advances", "WhatsApp message when the suit is ready"],
    roman: "Darzi ki dukan ke liye naap ki copy mobile par: naap, order, tareekh aur karigar ki mazdoori. Muft Urdu app.",
  },
  {
    slug: "repair", name: "HMT Repair", group: "Shops", category: "BusinessApplication", price: 0, trial: "Free",
    icon: "/repair/icon.png", share: "/repair/share.png", android: true,
    line: "Mobile and electronics repair shop: job slips, parts and warranty",
    english: "HMT Repair is a free Android app for mobile phone and electronics repair shops. Every item gets a job slip, so both sides know the fault, the price and the warranty.",
    points: ["Job slip with fault, IMEI and accessories", "Price approval from the customer on WhatsApp", "Spare parts stock", "Warranty end date on the slip", "Technician's share and monthly profit"],
    roman: "Mobile repairing ki dukan ka hisab: har cheez ki parchi, parts ka stock, warranty aur karigar ka hissa. Muft Urdu app.",
  },
  {
    slug: "qist", name: "HMT Qist", group: "Shops", category: "BusinessApplication", price: 0, trial: "Free",
    icon: "/qist/icon.png", share: "/qist/share.png", android: true,
    line: "Instalment shop accounts: schedules, late dues and receipts",
    english: "HMT Qist is a free Android app for shops that sell on instalments. It makes the instalment schedule, shows who is late, and keeps the guarantor's number with the account. HMT does not sell goods on instalments or give loans.",
    points: ["Schedule made from price, advance and months", "Paid, late and remaining instalments in every account", "Guarantor details", "WhatsApp receipt with the balance and next date", "No fine or interest is added"],
    roman: "Qiston ki dukan ka hisab: kis ki qist baqi hai, kaun late hai, zamin ka number aur WhatsApp raseed. Muft Urdu app.",
  },
  {
    slug: "committee", name: "HMT Committee", group: "Home and money", category: "FinanceApplication", price: 0, trial: "Free",
    icon: "/committee/icon.png", share: "/committee/share.png", android: true,
    line: "Committee (BC, kameti) instalments, draw and payouts",
    english: "HMT Committee is a free Android app for people who run a committee, also called BC or kameti. It records who has paid, draws the name and keeps the payout record. HMT does not run committees or hold anyone's money.",
    points: ["Mark an instalment paid with one tap", "Draw a name in front of everyone", "Members with more than one share", "WhatsApp reminders and receipts", "Works without internet"],
    roman: "Committee ya BC ka hisab: qist, qura andazi aur kis ko raqam mil chuki hai. Muft Urdu app, internet ke baghair.",
  },
  {
    slug: "ghar", name: "HMT Ghar", group: "Home and money", category: "FinanceApplication", price: 0, trial: "Free",
    icon: "/ghar/icon.png", share: "/ghar/share.png", android: true,
    line: "Home register: milk, maid, expenses and electricity units",
    english: "HMT Ghar is a free home expense app in Urdu. It keeps the small daily accounts of a house: milk, newspaper, the maid's attendance, monthly spending and electricity units.",
    points: ["Milk calendar with missed days and the monthly bill", "House staff attendance, advance and salary", "Monthly budget and where the money went", "Estimate of electricity units before the bill comes", "Udhaar given and taken"],
    roman: "Ghar ka hisab: doodh ka nagha, maasi ki hazri, mahine ka kharcha aur bijli ke unit. Muft Urdu app.",
  },
  {
    slug: "tuition", name: "HMT Tuition", group: "Schools", category: "EducationalApplication", price: 0, trial: "Free",
    icon: "/tuition/icon.png", share: "/tuition/share.png", android: true,
    line: "Tuition centre and academy: fees, attendance, tests and parent reports",
    english: "HMT Tuition is a free Android app for tuition centres and academies. One teacher can keep fees, attendance and test marks on a phone and send reports to parents on WhatsApp.",
    points: ["Monthly fees, arrears, discounts and advance fees", "Attendance in about a minute", "Test marks and positions", "Monthly report for each parent on WhatsApp", "Works without internet"],
    roman: "Tuition centre ya academy ka register: fees, hazri, test ke number aur walidain ko report. Muft Urdu app.",
  },
  {
    slug: "madrasa-manager", name: "HMT School & Madrasa Manager", group: "Schools", category: "BusinessApplication", trial: "5 days free, then a licence", os: "Windows 7 or newer",
    icon: null, share: "/madrasa-manager/HMT-post-2.png", android: false,
    line: "School and madrasa management: admissions, Hifz, exams, fees and salaries",
    roman: "School aur madrasa ka software Urdu mein: dakhla, hazri, hifz ka record, imtihan, result card, fees aur tankhwah. Internet ke baghair chalta hai.",
  },
  {
    slug: "urdu-writer", name: "HMT Urdu Writer", group: "Writing and files", category: "UtilitiesApplication", price: 0, trial: "Free",
    icon: "/urdu-writer/icon.png", share: "/urdu-writer/share.png", android: true,
    line: "Write Urdu in Nastaleeq, edit PDFs, make book covers, Word and Excel files",
    english: "HMT Urdu Writer is a free Android app for writing Urdu in Nastaleeq, like a small word processor on the phone. It has its own Urdu keyboard and also reads PDF files.",
    points: ["Save as PDF, Word or picture", "Ready formats for a CV, application, letter and question paper", "Excel sheets in Urdu: results, attendance, bills and budget", "PDF editor: change text, sign, highlight, move pages", "Links on any word, clickable in PDF and Word", "20 designs for book covers, certificates and invitations", "PDF reader with bookmarks and night mode", "Text from a photo (OCR), which needs internet"],
    roman: "Mobile par Urdu likhne ki app: Nastaleeq font, Urdu keyboard, PDF aur Word file, Urdu CV aur darkhwast ke namoone. Bilkul muft.",
  },
  {
    slug: "unzipper", name: "HMT Unzipper", group: "Writing and files", category: "UtilitiesApplication", price: 0, trial: "Free",
    icon: "/unzipper/icon.png", share: "/unzipper/share.png", android: true,
    line: "Open ZIP files on Android and take out only what you need",
    english: "HMT Unzipper is a free Android app that opens ZIP files. It shows what is inside first, then takes out only the files you choose. It does not open RAR or 7z files.",
    points: ["See every file name and size before extracting", "Opens password ZIPs when you have the password", "No ads and no account", "No internet permission, so files stay on the phone", "Only about 360 KB"],
    roman: "Mobile par ZIP file kaise kholen? Yeh app ZIP ke andar ki files dikhati hai aur jo chahiye wahi nikalti hai. Muft, ishtihar ke baghair.",
  },
  {
    slug: "calculator", name: "HMT Calculator", group: "Shops", category: "UtilitiesApplication", price: 0, trial: "Free, opens in the browser", os: "Any",
    icon: "/calculator/icon-192.png", share: "/calculator/share.png", android: false,
    line: "Shop calculator online: bill, cash count, profit and discount",
    roman: "Dukandar ka online calculator: bill banayen, note ginen, munafa, discount aur qist nikalen. Muft, download ke baghair.",
  },
];

export const getApp = (slug) => APPS_INFO.find((a) => a.slug === slug);
