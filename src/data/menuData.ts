import { MenuItem } from "../types";

// Import generated images
import heroBannerImg from "../assets/images/joulan_hero_banner_1787384250532.jpg";
import mathafiWrapImg from "../assets/images/mathafi_special_wrap_1787384263433.jpg";
import drinksImg from "../assets/images/karak_tea_juices_1787384276407.jpg";
import clubBurgerImg from "../assets/images/joulan_club_burger_1787384290168.jpg";

export const HERO_BANNER_IMAGE = heroBannerImg;
export const MATHAFI_IMAGE = mathafiWrapImg;
export const DRINKS_IMAGE = drinksImg;
export const CLUB_BURGER_IMAGE = clubBurgerImg;

export const MENU_ITEMS: MenuItem[] = [
  // Mathafi & Wraps
  {
    id: "mathafi-special",
    nameEn: "Mathafi Special With Potatoes",
    nameAr: "مطافي سبيشل مع بطاطس",
    category: "mathafi_wraps",
    price: 15,
    calories: 580,
    descriptionEn: "Crispy spicy chicken fillet wrapped in a toasted golden paratha with melted cheddar, lettuce, fries, and our signature Al Joulan fire sauce.",
    descriptionAr: "فيليه دجاج مقرمش حار ملفوف في خبز البراتا الذهبي مع جبنة شيدر ذائبة، خس، بطاطا مقلية وصلصة الجولان الخاصة.",
    image: mathafiWrapImg,
    popular: true,
    spicy: true,
    breadOptions: ["Golden Porotta", "Samoon (Arabic Bread)", "Tortilla Wrap", "Khubz"],
    options: [
      { name: "Add Extra Melted Cheese", extraPrice: 2 },
      { name: "Add Crushed Chips Oman", extraPrice: 1.5 },
      { name: "Add Jalapeno Slices", extraPrice: 1 },
      { name: "Double Chicken Fillet", extraPrice: 4 }
    ]
  },
  {
    id: "double-mathafi-combo",
    nameEn: "Double Mathafi Combo Platter",
    nameAr: "كومبو دبل مطافي مع بطاطس ومشروب",
    category: "mathafi_wraps",
    price: 24,
    calories: 890,
    descriptionEn: "Two jumbo spicy Mathafi paratha rolls served with seasoned crispy French fries, garlic sauce & a refreshing cold beverage or Karak tea.",
    descriptionAr: "سندويشين مطافي حجم كبير مع بطاطس مقلية متبلة وثومية ومشروب بارد أو شاي كرك.",
    image: mathafiWrapImg,
    popular: true,
    spicy: true,
    breadOptions: ["Golden Porotta", "Samoon Bread", "Tortilla Wrap"],
    options: [
      { name: "Upgrade to Potato Wedges", extraPrice: 2 },
      { name: "Extra Garlic Dip (Toum)", extraPrice: 1.5 },
      { name: "Add Cheddar Slice", extraPrice: 2 }
    ]
  },
  {
    id: "zinker-turkish",
    nameEn: "Zinker Turkish With Potatoes",
    nameAr: "زنجر تركي مع بطاطا",
    category: "mathafi_wraps",
    price: 14,
    calories: 520,
    descriptionEn: "Crunchy spicy Zinger chicken strips wrapped in fresh Turkish flatbread with garlic mayo, pickled cucumber, and golden potatoes.",
    descriptionAr: "قطع زنجر دجاج مقرمشة في خبز تركي طازج مع مايونيز بالثوم، مخلل وبطاطس مقلية.",
    image: clubBurgerImg,
    popular: true,
    spicy: true,
    breadOptions: ["Turkish Flatbread", "Porotta", "Samoon"],
    options: [
      { name: "Extra Spicy Dynamite Sauce", extraPrice: 1.5 },
      { name: "Add Chips Oman", extraPrice: 1.5 }
    ]
  },
  {
    id: "hassan-mattar",
    nameEn: "Classic Hassan Mattar Sandwich",
    nameAr: "سندويش حسن مطر الأصلي",
    category: "mathafi_wraps",
    price: 13,
    calories: 490,
    descriptionEn: "The UAE legendary cafeteria icon: spicy shredded grilled chicken, melted Kraft cheese, crispy potato fries, and spicy mayo inside a warm paratha.",
    descriptionAr: "الأسطورة الإماراتية: دجاج مشوي متبل مع جبنة كرافت وبطاطس ومايونيز حار داخل براتا مقرمشة.",
    image: mathafiWrapImg,
    popular: true,
    spicy: true,
    breadOptions: ["Paratha", "Arabic Bread (Khubz)", "Samoon"],
    options: [
      { name: "Add Chips Oman", extraPrice: 1.5 },
      { name: "Extra Kraft Cheese", extraPrice: 2 }
    ]
  },
  {
    id: "francisco-wrap",
    nameEn: "Francisco Chicken Paratha",
    nameAr: "سندويش فرانسيسكو دجاج",
    category: "mathafi_wraps",
    price: 14,
    calories: 510,
    descriptionEn: "Tender grilled chicken strips sauteed with corn, mushrooms, mozzarella cheese, and our secret creamy sauce in flaky paratha.",
    descriptionAr: "شرائح دجاج طرية متبلة مع ذرة وفطر وجبنة موزاريلا وصلصة كريمية في خبز براتا.",
    image: mathafiWrapImg,
    popular: false,
    spicy: false,
    breadOptions: ["Paratha", "Sub Roll", "Samoon"],
    options: [
      { name: "Add Jalapenos", extraPrice: 1 },
      { name: "Extra Mozzarella", extraPrice: 2 }
    ]
  },
  {
    id: "falafel-supreme-roll",
    nameEn: "Falafel Supreme Porotta",
    nameAr: "سندويش فلافل سوبريم بالبراتا",
    category: "mathafi_wraps",
    price: 8,
    calories: 410,
    descriptionEn: "Golden fried crispy falafel with tahini sauce, chopped tomatoes, mint, crunchy pickles, and spiced fries wrapped in warm paratha.",
    descriptionAr: "حبات فلافل مقرمشة مع طحينة وخضار طازجة ومخلل وبطاطا في خبز براتا دافئ.",
    image: mathafiWrapImg,
    popular: false,
    isVegetarian: true,
    spicy: false,
    breadOptions: ["Porotta", "Arabic Bread", "Samoon"],
    options: [
      { name: "Add Kraft Cheese", extraPrice: 2 },
      { name: "Add Spicy Shatta Sauce", extraPrice: 1 }
    ]
  },

  // Club Sandwiches
  {
    id: "joulan-mega-club",
    nameEn: "Al Joulan Mega Club Sandwich",
    nameAr: "كلوب ساندوتش الجولان ميجا",
    category: "clubs",
    price: 18,
    calories: 740,
    descriptionEn: "Triple-decker toasted bread filled with roasted chicken, boiled egg, beef bacon slices, cheddar cheese, crisp lettuce, tomato, served with a big mound of French fries.",
    descriptionAr: "ثلاث طبقات من التوست المحمص محشوة بالدجاج المشوي، البيض، البيكون، الجبن، الخس والطماطم مع كمية وفيرة من البطاطس المقرمشة.",
    image: clubBurgerImg,
    popular: true,
    spicy: false,
    options: [
      { name: "Upgrade with Cheesy Fries", extraPrice: 3 },
      { name: "Add Garlic Sauce Cup", extraPrice: 1.5 }
    ]
  },
  {
    id: "zinger-club-platter",
    nameEn: "Zinger Club Platter with Wedges",
    nameAr: "كلوب زنجر حار مع ودجز",
    category: "clubs",
    price: 20,
    calories: 820,
    descriptionEn: "4 toasted club quarters loaded with ultra-crispy spicy Zinger breast, melted cheese, spicy relish, alongside seasoned potato wedges.",
    descriptionAr: "أربعة مثلثات كلوب محشوة بصدر زنجر مقرمش حار وجبنة وصوص حار مع ودجز البطاطا المتبلة.",
    image: clubBurgerImg,
    popular: true,
    spicy: true,
    options: [
      { name: "Extra Jalapenos & Cheese", extraPrice: 2.5 }
    ]
  },
  {
    id: "royal-egg-cheese-club",
    nameEn: "Royal Egg & Cheese Club",
    nameAr: "كلوب رويال بالبيض والجبن",
    category: "clubs",
    price: 14,
    calories: 560,
    descriptionEn: "Light and savory vegetarian club sandwich with fluffy omelette, double cheddar, sliced tomatoes, cucumber, mayo and golden fries.",
    descriptionAr: "كلوب خفيف وشهي مع أومليت بيض، طبقتين جبن شيدر، طماطم وخيار مع بطاطس مقلية.",
    image: clubBurgerImg,
    popular: false,
    isVegetarian: true,
    spicy: false
  },

  // Burgers
  {
    id: "double-beef-charcoal-burger",
    nameEn: "Double Beef Charcoal Burger",
    nameAr: "برجر لحم مشوي دبل بالجبنة",
    category: "burgers",
    price: 16,
    calories: 680,
    descriptionEn: "Two flame-grilled beef patties layered with melted American cheese, caramelized onions, pickles, and Al Joulan burger secret sauce in a soft brioche bun.",
    descriptionAr: "شريحتان من اللحم المشوي على الفحم مع جبنة أمريكية ذائبة وبصل مكرمل وصوص الجولان الخاص في خبز البريوش الطري.",
    image: clubBurgerImg,
    popular: true,
    spicy: false,
    options: [
      { name: "Add Fried Egg", extraPrice: 2 },
      { name: "Add Beef Bacon", extraPrice: 3 },
      { name: "Make it a Combo (Fries + Drink)", extraPrice: 6 }
    ]
  },
  {
    id: "zinger-crunch-burger",
    nameEn: "Zinger Supreme Crunch Burger",
    nameAr: "برجر زنجر سوبريم المقرمش",
    category: "burgers",
    price: 15,
    calories: 620,
    descriptionEn: "Whole crispy spicy chicken breast, coleslaw, cheese slice, spicy mayo, and pickles.",
    descriptionAr: "صدر دجاج زنجر مقرمش وحار مع كول سلو وشريحة جبن ومايونيز حار.",
    image: clubBurgerImg,
    popular: true,
    spicy: true,
    options: [
      { name: "Make it a Combo (Fries + Drink)", extraPrice: 6 },
      { name: "Add Jalapenos", extraPrice: 1 }
    ]
  },

  // Snacks & Fries
  {
    id: "potato-wedges-cup",
    nameEn: "Potato Wedges Cup with Dip",
    nameAr: "كوب ودجز البطاطس المقرمشة مع صوص",
    category: "snacks_fries",
    price: 8,
    calories: 340,
    descriptionEn: "Crisp seasoned potato wedges served in a grab-and-go cup with your choice of cheddar dip or garlic mayonnaise.",
    descriptionAr: "قطع بطاطا ودجز متبلة ومقرمشة تقدم في كوب مع صوص الجبن أو الثومية.",
    image: heroBannerImg,
    popular: true,
    spicy: false,
    options: [
      { name: "Extra Cheddar Cheese Sauce", extraPrice: 2 },
      { name: "Spicy Cajun Seasoning", extraPrice: 1 }
    ]
  },
  {
    id: "cheesy-curly-fries",
    nameEn: "Loaded Cheesy Curly Fries",
    nameAr: "بطاطا كيرلي مغطاة بالجبنة المذوبة",
    category: "snacks_fries",
    price: 12,
    calories: 480,
    descriptionEn: "Twister spiral fries drenched in hot cheddar cheese, jalapeno bits, and a sprinkle of crushed Chips Oman.",
    descriptionAr: "بطاطا لولبية مقرمشة مغطاة بجبنة شيدر ساخنة، قطع هلابينو ورشة بطاطس شيبس عمان.",
    image: heroBannerImg,
    popular: true,
    spicy: true
  },
  {
    id: "crispy-chicken-nuggets-10pc",
    nameEn: "Crispy Chicken Nuggets (10 Pcs)",
    nameAr: "ناجتس دجاج مقرمش (10 قطع)",
    category: "snacks_fries",
    price: 12,
    calories: 450,
    descriptionEn: "10 pieces of golden fried chicken nuggets served with barbecue sauce, garlic toum, and crispy French fries.",
    descriptionAr: "10 قطع ناجتس دجاج ذهبية مع صوص الباربكيو والثومية وبطاطس مقلية.",
    image: heroBannerImg,
    popular: false,
    spicy: false
  },

  // Fresh Juices & Cocktails
  {
    id: "abood-cocktail",
    nameEn: "Iconic 'Abood' Cocktail Juice",
    nameAr: "عصير عبود المشهور",
    category: "juices",
    price: 12,
    calories: 290,
    descriptionEn: "The quintessential UAE cafeteria drink: layered fresh mango, strawberry, and creamy avocado juice topped with ice cream and honey.",
    descriptionAr: "العصير الإماراتي الشهير: طبقات من المانجو الطازج والفراولة والأفوكادو يعلوها آيس كريم وعسل طبيعي.",
    image: drinksImg,
    popular: true,
    spicy: false,
    options: [
      { name: "Add Crushed Pistachio & Nuts", extraPrice: 2 },
      { name: "Extra Scoop of Ice Cream", extraPrice: 2 }
    ]
  },
  {
    id: "burj-al-arab-juice",
    nameEn: "Burj Al Arab Layered Special",
    nameAr: "عصير برج العرب الطبقات",
    category: "juices",
    price: 14,
    calories: 340,
    descriptionEn: "Rich multi-tier fruit smoothie blending fresh avocado, pomegranate, mango, kiwi chunks, and sweet condensed drizzle.",
    descriptionAr: "سموذي متعدد الطبقات من الأفوكادو والرمان والمانجو مع قطع الكيوي ولمسة حليب مكثف.",
    image: drinksImg,
    popular: true,
    spicy: false
  },
  {
    id: "awar-qalb-cocktail",
    nameEn: "Awar Qalb (Heart Throbbing) Smoothie",
    nameAr: "عصير عوار قلب المنعش",
    category: "juices",
    price: 13,
    calories: 310,
    descriptionEn: "Sweet fresh strawberry puree blended smoothly with ripe banana, vanilla milk, and pomegranate seeds.",
    descriptionAr: "خلطة الفراولة الطازجة مع الموز وحليب الفانيليا وحبات الرمان.",
    image: drinksImg,
    popular: true,
    spicy: false
  },
  {
    id: "avocado-honey-nuts",
    nameEn: "Fresh Avocado with Honey & Nuts",
    nameAr: "عصير أفوكادو بالعسل والمكسرات",
    category: "juices",
    price: 14,
    calories: 380,
    descriptionEn: "Thick creamy Hass avocado smoothie loaded with pure mountain honey, roasted almonds, and cashews.",
    descriptionAr: "عصير أفوكادو كريمي غني بالعسل الطبيعي واللوز والكاجو المحمص.",
    image: drinksImg,
    popular: true,
    spicy: false
  },
  {
    id: "fresh-lemon-mint",
    nameEn: "Iced Fresh Lemon Mint",
    nameAr: "ليمون بالنعناع الطازج مثلج",
    category: "juices",
    price: 9,
    calories: 140,
    descriptionEn: "Ultra-refreshing freshly squeezed lime juice with fresh garden mint leaves and crushed ice.",
    descriptionAr: "عصير ليمون طازج مع أوراق النعناع المنعشة والثلج المجروش.",
    image: drinksImg,
    popular: false,
    spicy: false
  },

  // Karak & Hot Drinks
  {
    id: "saffron-karak-tea",
    nameEn: "Royal Saffron Karak Chai (Glass)",
    nameAr: "شاي كرك بالزعفران الملكي",
    category: "karak_hot",
    price: 2,
    calories: 90,
    descriptionEn: "Slow-brewed rich black tea infused with real saffron strands, cracked green cardamom, evaporated Rainbow milk, and gentle sweetness.",
    descriptionAr: "شاي أسود مغلي على نار هادئة مع خيوط الزعفران الأصلي، الهيل وحليب أبو قوس الشهير.",
    image: drinksImg,
    popular: true,
    spicy: false,
    options: [
      { name: "Large Flask / Dallah (Takeaway)", extraPrice: 12 },
      { name: "Extra Strong / Kadak", extraPrice: 0.5 },
      { name: "Sugar Free / Low Sugar", extraPrice: 0 }
    ]
  },
  {
    id: "cardamom-karak-cup",
    nameEn: "Classic Cardamom Karak Tea",
    nameAr: "شاي كرك بالهيل الأصلي",
    category: "karak_hot",
    price: 1.5,
    calories: 85,
    descriptionEn: "The all-time neighborhood favorite Karak tea with fragrant cardamom and creamy evaporated milk.",
    descriptionAr: "الشاي الشعبي المفضل مع الهيل العطري والحليب المكثف الخاثر.",
    image: drinksImg,
    popular: true,
    spicy: false
  },
  {
    id: "zaatar-herbal-tea",
    nameEn: "Wild Zaatar Herbal Tea",
    nameAr: "شاي الزعتر البري الساخن",
    category: "karak_hot",
    price: 2,
    calories: 20,
    descriptionEn: "Aromatic mountain wild thyme infusion with a squeeze of fresh lemon, perfect for digestion and late evenings.",
    descriptionAr: "مشروب الزعتر البري العطري الدافئ مع لمسة ليمون طازج.",
    image: drinksImg,
    popular: false,
    spicy: false
  },
  {
    id: "hot-horlicks-malts",
    nameEn: "Hot Creamy Horlicks",
    nameAr: "مشروب هورليكس دافئ بالحليب",
    category: "karak_hot",
    price: 3,
    calories: 160,
    descriptionEn: "Comforting malt drink prepared with creamy hot milk, sugar, and a dusting of cocoa.",
    descriptionAr: "مشروب المالت الدافئ مع الحليب الكامل الدسم ورشة كاكاو.",
    image: drinksImg,
    popular: false,
    spicy: false
  }
];

export const CATEGORIES = [
  { id: "all", nameEn: "All Items", nameAr: "جميع الأصناف", icon: "Utensils" },
  { id: "mathafi_wraps", nameEn: "Mathafi & Porotta Wraps", nameAr: "مطافي وسندويشات براتا", icon: "Flame" },
  { id: "clubs", nameEn: "Club Sandwiches & Platters", nameAr: "كلوب ساندوتش وأطباق", icon: "Layers" },
  { id: "burgers", nameEn: "Charcoal Burgers", nameAr: "برجر على الفحم", icon: "Ham" },
  { id: "snacks_fries", nameEn: "Fries & Crispy Snacks", nameAr: "بطاطس ومقبلات", icon: "Sparkles" },
  { id: "juices", nameEn: "Fresh Juices & Smoothies", nameAr: "عصائر طبيعية ومثلجات", icon: "Wine" },
  { id: "karak_hot", nameEn: "Karak Chai & Hot Drinks", nameAr: "شاي كرك ومشروبات ساخنة", icon: "Coffee" },
];
