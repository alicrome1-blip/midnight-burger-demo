/* منيو ميدنايت برجر — منقول حرفياً من صورة المنيو الرسمية
   المصدر: هايلايت "Menu" في انستقرام @midnight.b.f (نُشر قبل أسبوعين من 6 ديسمبر 2026)
   نسخة الصورة: reference/menu-story-screenshot.png
   العدد: 18 صنف (2 رئيسية + 4 جانبية + 6 مشروبات + 3 صوصات + 3 إضافات)
   الأسعار بالريال السعودي كما في المنيو (أيقونة الريال). لا تعدّل أي رقم. */
window.MIDNIGHT_MENU = {
  currency: "ر.س",
  source: "Instagram highlight 'Menu' @midnight.b.f — checked 2026-12-06",
  sections: [
    {
      id: "main", ar: "الأطباق الرئيسية", en: "Main Dishes",
      items: [
        { ar: "برقر ميدنايت", en: "Midnight Burger", price: 21, cal: 830,
          descAr: "شريحتان لحم - صوص ميدنايت - شريحتان جبنة",
          descEn: "Two beef patties - Midnight sauce - two slices of cheese",
          photo: "assets/img/midnight-burger.jpg", signature: true },
        { ar: "برقر دجاج", en: "Chicken Burger", price: 19, cal: 640,
          descAr: "قطعة صدر دجاج - صوص ميدنايت - صوص جبن",
          descEn: "Chicken breast piece - Midnight sauce - Cheese sauce" }
      ]
    },
    {
      id: "sides", ar: "الأطباق الجانبية", en: "Side Dishes",
      items: [
        { ar: "تندرز", en: "Tenders", price: 14, cal: 590 },
        { ar: "أصابع موزاريلا", en: "Mozzarella Sticks", price: 13, cal: 520 },
        { ar: "بطاطس حلوة", en: "Sweet Potato Fries", price: 7, cal: 360 },
        { ar: "بطاطس", en: "Fries", price: 6, cal: 310 }
      ]
    },
    {
      id: "drinks", ar: "المشروبات", en: "Drinks",
      items: [
        { ar: "بيبسي", en: "Pepsi", price: 3, cal: 150 },
        { ar: "بيبسي دايت", en: "Pepsi Diet", price: 3, cal: 0 },
        { ar: "سفن أب", en: "7 UP", price: 3, cal: 140 },
        { ar: "حمضيات", en: "Citrus", price: 3, cal: 160 },
        { ar: "ميرندا برتقال", en: "Mirinda", price: 3, cal: 170 },
        { ar: "ماء", en: "Water", price: 1, cal: 0 }
      ]
    },
    {
      id: "sauces", ar: "الصوصات", en: "Sauces",
      items: [
        { ar: "صوص ميدنايت", en: "Midnight Sauce", price: 3, cal: 160 },
        { ar: "صوص حار", en: "Hot Sauce", price: 2, cal: 45 },
        { ar: "صوص باربكيو", en: "BBQ Sauce", price: 2, cal: 80 }
      ]
    },
    {
      id: "addons", ar: "الإضافات", en: "Add-ons",
      items: [
        { ar: "مخلل", en: "Pickles", price: 1, cal: 5 },
        { ar: "شريحة بيكون", en: "Bacon Slice", price: 3, cal: 90 },
        { ar: "شريحة جبن", en: "Cheese Slice", price: 3, cal: 80 }
      ]
    }
  ],
  allergens: {
    ar: "يرجى العلم أن بعض الأصناف تحتوي على واحد أو أكثر من مسببات الحساسية التالية: الغلوتين - الحليب ومشتقاته - البيض - الصويا - المكسرات - السمسم - الأسماك - المحاريات",
    en: "Gluten - Milk and dairy products - Eggs - Soy - Nuts - Sesame - Fish - Shellfish",
    noteAr: "يرجى إبلاغ فريق العمل عن أي حساسية غذائية قبل الطلب"
  }
};
