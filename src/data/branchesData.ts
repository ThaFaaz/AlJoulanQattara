import { BranchInfo } from "../types";

export const MAIN_BRANCH: BranchInfo = {
  nameEn: "Al Joulan Cafeteria (Main Branch)",
  nameAr: "كافتيريا الجولان (الفرع الرئيسي)",
  addressEn: "Opposite Al Jood School, 27 Al As'idah St, Al Khrais / Al Jimi, Al Ain, Abu Dhabi, UAE",
  addressAr: "مقابل مدرسة الجود، شارع الأسعدة 27، الخريص / الجيمي، العين، أبوظبي، الإمارات",
  coordinates: {
    lat: 24.2478967,
    lng: 55.7534816,
  },
  phone: "+971 50 255 4100",
  whatsapp: "+971502554100",
  googleMapsUrl: "https://www.google.com/maps/place/Al+Joulan+Cafeteria/@24.2478991,55.7532521,20z/data=!4m6!3m5!1s0x3e8ab3f949116d6b:0x49c753863722223e!8m2!3d24.2478967!4d55.7534816!16s%2Fg%2F11cn9rlp3f",
  hoursEn: "Daily: 12:00 PM – 02:30 AM (Late Night)",
  hoursAr: "يومياً: من 12:00 ظهراً حتى 02:30 بعد منتصف الليل",
  isOpenNow: true,
  deliveryAreas: [
    "Al Jimi (الجيمي)",
    "Al Khrais (الخريص)",
    "Al Qattarah (القطارة)",
    "Al Hili (الهيلي)",
    "Al Muwaiji (المعترض والمويجعي)",
    "Central Al Ain (وسط مدينة العين)",
    "Asharej & UAEU (عشارج وسكن الجامعة)",
    "Falaj Hazza (فلج هزاع)"
  ]
};

export const REVIEWS = [
  {
    id: "rev-1",
    author: "Saeed Al Dhaheri",
    authorAr: "سعيد الظاهري",
    rating: 5,
    date: "2 days ago",
    commentEn: "Best Mathafi in Al Ain hands down! Crispy parotta with that spicy sauce and melted cheese. Quick car service too - you honk and the boy comes right to the window in 10 seconds.",
    commentAr: "أفضل مطافي في العين بلا منازع! البراتا مقرمشة والصوص الحار مع الجبن إبداع. وخدمة السيارات سريعة جداً.",
    tag: "Mathafi Special"
  },
  {
    id: "rev-2",
    author: "Rashid K.",
    authorAr: "راشد الكعبي",
    rating: 5,
    date: "1 week ago",
    commentEn: "The Abood juice and Zinker Turkish combo at 1 AM after football is unbeatable. Saffron karak is always boiling hot and rich. 10/10 local spot.",
    commentAr: "عصير عبود مع كومبو زنجر تركي بعد منتصف الليل لا يُعلى عليه. وشاي الكرك بالزعفران دائماً حار ومضبوط.",
    tag: "Late Night Craving"
  },
  {
    id: "rev-3",
    author: "Mariam Al Shamsi",
    authorAr: "مريم الشامسي",
    rating: 4.8,
    date: "2 weeks ago",
    commentEn: "Ordered the Mega Club platter for our family picnic in Al Ain Oasis. Freshly toasted, huge portions of fries, and super clean packaging.",
    commentAr: "طلبنا كلوب ساندوتش ميجا لجمعة العائلة، كمية وفيرة ونظافة وسرعة في التوصيل.",
    tag: "Family Platter"
  },
  {
    id: "rev-4",
    author: "Mohammed Tariq",
    authorAr: "محمد طارق",
    rating: 5,
    date: "3 weeks ago",
    commentEn: "Affordable, authentic UAE cafeteria taste. Their Potato Wedges cup with cheese dip is my daily snack on the way home from work.",
    commentAr: "طعم الكافتيريا الإماراتية الأصيل وبأسعار ممتازة، ودجز البطاطس مع الجبنة لذيذ جداً.",
    tag: "Snacks & Wedges"
  }
];
