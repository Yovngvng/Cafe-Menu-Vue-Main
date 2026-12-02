import { enrichMenu } from "./catalog.js";

const rawMenu = [
  {
    category: "اسپرسو",
    items: [
      { name: "۶۰/۴۰ ربوستا تک", price: "115" },
      { name: "۶۰/۴۰ ربوستا دوبل", price: "140" },
      { name: "۵۰/۵۰ تک", price: "115" },
      { name: "۵۰/۵۰ دوبل", price: "140" },
      { name: "۸۰/۲۰ ربوستا تک", price: "95" },
      { name: "۸۰/۲۰ ربوستا دوبل", price: "110" },
      { name: "۸۰/۲۰ عربیکا تخصصی تک", price: "130" },
      { name: "۸۰/۲۰ عربیکا تخصصی دوبل", price: "180" },
      { name: "۷۰/۳۰ عربیکا تک", price: "150" },
      { name: "۷۰/۳۰ عربیکا دوبل", price: "180" },
      { name: "۷۰/۳۰ ربوستا دارک تک", price: "70" },
      { name: "۷۰/۳۰ ربوستا دارک دوبل", price: "90" },
      { name: "۷۰/۳۰ ربوستا مدیوم تک", price: "115" },
      { name: "۷۰/۳۰ ربوستا مدیوم دوبل", price: "140" },
      { name: "۱۰۰ ربوستا دارک تک", price: "75" },
      { name: "۱۰۰ ربوستا دارک دوبل", price: "95" },
      { name: "۱۰۰ ربوستا مدیوم تک", price: "115" },
      { name: "۱۰۰ ربوستا مدیوم دوبل", price: "140" },
      { name: "۱۰۰ عربیکا تک", price: "140" },
      { name: "۱۰۰ عربیکا دوبل", price: "160" },
      { name: "۱۰۰ عربیکا تخصصی تک", price: "190" },
      { name: "۱۰۰ عربیکا تخصصی دوبل", price: "230" },
      { name: "۱۰۰ عربیکا اقتصادی تک", price: "115" },
      { name: "۱۰۰ عربیکا اقتصادی دوبل", price: "140" },
      { name: "قهوه ترک", price: "120" },
      { name: "قهوه دمی", price: "150" },
    ],
  },

  {
    category: "چای گرم",
    items: [
      {
        name: "چای ساده",
        image: "images/Chaii.jpg",
        description: "چایی سیاه",
        featured: true,
        sizes: [
          { size: "تک نفره", price: 160 },
          { size: "دو نفره", price: 200 },
          { size: "چهار نفره", price: 240 },
        ],
      },
      {
        name: "چای زعفران",
        sizes: [
          { size: "تک نفره", price: 250 },
          { size: "دو نفره", price: 280 },
        ],
      },
      { name: "چای هل", price: "220" },
      { name: "چای سبز", price: "170" },
      { name: "چای آویشن کوهی", price: "230" },
      { name: "چای تیبگ با نبات", price: "100" },
      { name: "چای خواب", price: "230" },
      { name: "چای میوه‌ای", price: "220" },
      { name: "چای فلفل", price: "200" },
    ],
  },

  {
    category: "دمنوش گرم",
    items: [
      { name: "دمنوش صلح", price: "200" },
      { name: "دمنوش میکس بری", price: "190" },
      { name: "دمنوش پراگ", price: "190" },
      { name: "دمنوش پرسیکا", price: "190" },
      { name: "دمنوش آنیل", price: "190" },
      { name: "دمنوش زعفران", price: "250" },
      { name: "دمنوش زنجبیل", price: "220" },
      { name: "دمنوش آویشن کوهی", price: "220" },
      { name: "دمنوش انتخابی دو نفره", price: "250" },
    ],
  },

  {
    category: "بار گرم",
    items: [
      { name: "لاته", price: "220" },
      { name: "لاته ژوان", price: "260" },
      { name: "کاپوچینو", price: "200" },
      { name: "کاپوچینو ژوان", price: "240" },
      { name: "آمریکانو", price: "180" },
      { name: "آمریکانو ژوان", price: "200" },
      { name: "ماچا لاته", price: "250" },
      { name: "لاته اسپرولینا", price: "280" },
      { name: "موکا", price: "230" },
      { name: "موکا ژوان", price: "280" },
      { name: "کافی نات", price: "200" },
      { name: "ماکیاتو", price: "150" },
      { name: "کورتادو", price: "150" },
      { 
        name: "آفوگاتو",
        price: "220",
        image: "images/Afogato.jpg",
        description: "بستنی و دبل اسپرسو",
        featured: true
      },
      { name: "کاپوچینو پودری", price: "160" },
      { name: "شیر نسکافه", price: "160" },
      { name: "نسکافه", price: "150" },
      { name: "سیروپ", price: "40" },
    ],
  },

  {
    category: "نوشیدنی گرم",
    items: [
      { name: "هات چاکلت", price: "200" },
      { name: "وایت چاکلت", price: "200" },
      { name: "دارک چاکلت", price: "200" },
      { name: "بینک چاکلت", price: "210" },
      {
        name: "مارشملو چاکلت",
        price: "185",
        image: "images/Marshmelo Chocolate.jpg",
        description: "هات چاکلت به همراه مارشملو",
        featured: false
      },
      {
        name: "هات چاپلت",
        price: "210",
        image: "images/Hot Chaplet.jpg",
        description: "هات چاکلت همراه با چیپلت",
        featured: true
      },

      { name: "چای ماسالا", price: "190" },
      { name: "چای کرک زعفرانی", price: "200" },
      { name: "چای کرک هل", price: "200" },
      { name: "چای کرک ماسالا", price: "190" },
      { name: "شیر چای کاراملی", price: "210" },
      { name: "شیر شکلات فندقی", price: "240" },
      { name: "شیر داغ", price: "120" },
      { name: "شیر عسل", price: "150" },
      { name: "شیر لوتوس", price: "220" },
      { name: "شیر پسته", price: "200" },
      { name: "شیر کاکائو", price: "150" },
    ],
  },

  {
    category: "شیک",
    items: [
      {
        name: "شیک نوتلا",
        price: "380",
        image: "images/Shake Nuttella.jpg",
        description: "بستنی وانیل, نوتلا, شیر, موز",
        featured: true
      },
      {
        name: "شیک کوکی گردو",
        price: "310",
        image: "images/Shake cookie Gerdo.jpg",
        description: "بستنی کره گردو, دارچین, شیر, کوکی",
        featured: false
      },
      { name: "شیک بنانا نات", price: "310" },
      {
        name: "شیک اسنیکرز",
        price: "320",
        image: "images/Shake Sneakers.jpg",
        description: "بستنی شکلاتی, کره بادام زمینی, شیر, بادام زمینی",
        featured: false
      },
      { name: "شیک چاکلت مینت", price: "310" },
      { name: "شیک بادام زمینی موز", price: "320" },
      { name: "شیک نسکافه بیسکوییت", price: "310" },
      {
        name: "شیک لوتوس",
        price: "310",
        image: "images/Shake Lotus.jpg",
        description: "بستنی وانیل, کره لوتوس, شیر, موز",
        featured: false
      },
      { name: "شیک میکس بری", price: "290" },
      { name: "شیک کارامل کیک", price: "320" },
      { name: "شیک دارک", price: "380" },
      { name: "شیک زرشک", price: "285" },
      { name: "شیک قهوه", price: "295" },
      {
        name: "شیک توت فرنگی",
        price: "310",
        image: "images/Shake straberry.jpg",
        description: "بستنی توت فرنگی و وانیل, توت فرنگی, شیر",
        featured: false
      },
      { name: "شیک سیگنیچر", price: "310" },
    ],
  },

  {
    category: "نوشیدنی سرد",
    items: [
      {
        name: "موهیتو",
        price: "230",
        image: "images/Mojito.jpg",
        description: "نعنا و لیمو",
        featured: false
      },
      {
        name: "رد موهیتو",
        price: "250",
        image: "images/Red Mojito.jpg",
        description: "نعنا و لیمو و توت فرنگی",
        featured: false
      },
      { name: "لیموناد", price: "190" },
      { 
        name: "بری نات",
        price: "240",
        image: "images/Berry Nut.jpg",
        description: "آب پرتقال، توت فرنگی، سیروپ نارگیل",
        featured: true
      },
      {
        name: "بلو هاوایی",
        price: "250",
        image: "images/Blue Hawaii.jpg",
        description: "آب آناناس، شیر یا سیروپ نارگیل",
        featured: false
      },
      { name: "شیر سرد", price: "120" },
      { name: "شیرموز", price: "300" },
      { name: "پیناکولادا", price: "240" },
      { name: "موهیتو پشن", price: "250" },
      { name: "ژولیت", price: "260" },
      { name: "سیگنیچر", price: "200" },
    ],
  },

  {
    category: "آبمیوه",
    items: [
      { name: "آب سیب", item_key: "آبمیوه/آب-سیب", price: "250" },
      { name: "آب پرتقال", item_key: "آبمیوه/آب-پرتقال", price: "290" },
      { name: "آب هویج", item_key: "آبمیوه/آب-هویج", price: "160" },
      { name: "آب انار", item_key: "آبمیوه/آب-انار", price: "260" },
      { name: "آب هندوانه", item_key: "آبمیوه/آب-هندوانه", price: "220" },
      { name: "آب طالبی", item_key: "آبمیوه/آب-طالبی", price: "240" },
      { name: "آب سیب هویج", item_key: "آبمیوه/آب-سیب-هویج", price: "210" },
      { name: "آب پرتقال هویج", item_key: "آبمیوه/آب-پرتقال-هویج", price: "240" },
      { name: "آب سیب پرتقال", item_key: "آبمیوه/آب-سیب-پرتقال", price: "150" },
      { name: "آب سیب کرفس", item_key: "آبمیوه/آب-سیب-کرفس", price: "189" },
      { name: "آب هویج بستنی", item_key: "آبمیوه/آب-هویج-بستنی", price: "200" },
      { name: "آب سیب ۱ لیتری", item_key: "آبمیوه/آب-سیب-۱-لیتری", price: "500" },
      { name: "آب پرتقال ۱ لیتری", item_key: "آبمیوه/آب-پرتقال-۱-لیتری", price: "560" },
      { name: "آب هویج ۱ لیتری", item_key: "آبمیوه/آب-هویج-۱-لیتری", price: "300" },
      { name: "آب انار ۱ لیتری", item_key: "آبمیوه/آب-انار-۱-لیتری", price: "255" },
      { name: "آب سیب هویج ۱ لیتری", item_key: "آبمیوه/آب-سیب-هویج-۱-لیتری", price: "230" },
      { name: "آب پرتقال هویج ۱ لیتری", item_key: "آبمیوه/آب-پرتقال-هویج-۱-لیتری", price: "380" },
      { name: "آب پرتقال سیب ۱ لیتری", item_key: "آبمیوه/آب-پرتقال-سیب-۱-لیتری", price: "285" },
      { name: "آب سیب کرفس ۱ لیتری", item_key: "آبمیوه/آب-سیب-کرفس-۱-لیتری", price: "165" },
      { name: "آب طالبی ۱ لیتری", item_key: "آبمیوه/آب-طالبی-۱-لیتزی", price: "360" },
    ],
  },
  
  {
    category: "بار سرد",
    items: [
      {
        name: "آیس لاته",
        price: "230",
        image: "images/Ice Latte.jpg",
        description: "قهوه, شیر سرد",
        featured: true
      },
      {
        name: "آیس لاته ژوان",
        price: "250",
        image: "images/Ice Latte.jpg",
        description: "قهوه عربیکا تک خواستگاهی, شیر سرد",
        featured: false
      },
      { name: "آیس آمریکانو", price: "190" },
      { name: "آیس آمریکانو ژوان", price: "210" },
      {
        name: "آیس اسپیرولینا",
        price: "310",
        image: "images/Ice Sprollina.jpg",
        description: "اسپرولینا و شیر سرد",
        featured: false
      },
      { name: "آیس ماچا", price: "280" },
      {
        name: "آیس ماچا بری",
        price: "300",
        image: "images/Ice Machaberry.jpg",
        description: "ماچا، توت فرنگی، شیر",
        featured: true
      },
      { name: "آیس ماکیاتو", price: "200" },
      {
        name: "آیس موکا",
        price: "240",
        image: "images/Ice Mooka.jpg",
        description: "قهوه, شیر سرد، شکلات آب شده",
        featured: false
      },
      { name: "کوکو کافی", price: "190" },
      {
        name: "اورنج کافی",
        price: "210",
        image: "images/Orange Coffee.jpg",
        description: "شات دبل اسپرسو، آب پرتقال",
        featured: false
      },
      { name: "کن هیلو", price: "240" },
      { name: "سیروپ", price: "40" },
    ],
  },

  {
    category: "اسموتی",
    items: [
      {
        name: "اسموتی منگو پیچ",
        price: "250",
        image: "images/Smoothie Mango Pitch.jpg",
        description: "انبه و هلو",
        featured: true
      },
      {
        name: "اسموتی بری",
        price: "240",
        image: "images/Smoothie Berry.jpg",
        description: "توت فرنگی به همراه طعم های ترش",
        featured: true
      },
      { name: "اسموتی منگو بری", price: "250" },
      { name: "اسموتی گرین", price: "240" },
      { name: "اسموتی هندوانه", price: "240" },
      {
        name: "اسموتی اورنج بری",
        price: "240",
        image: "images/Orange Berry.jpg",
        description: "توت فرنگی و پرتقال",
        featured: false
      },
      { name: "رزالیا", price: "200" },
      { name: "ممیسابو", price: "200" },
      { name: "اسموتی گرینویچ", price: "210" },
    ],
  },

  {
    category: "فراپه",
    items: [
      { name: "فراپه کلاسیک", price: "240" },
      { name: "فراپه کوکو", price: "260" },
      {
        name: "فراپه تیرامیسو نعنا",
        price: "260",
        image: "images/Frappe Tiramisoo Nana.jpg",
        description: "بستنی براوونی، شات اسپرسو، نعنا، شکلات",
        featured: false
      },
      { name: "فراپه کوکی نات", price: "250" },
      { name: "چاکلت بری فراپه", price: "270" },
    ],
  },

  {
    category: "بستنی اسکوپی ۱۰۰ گرمی",
    items: [
      { name: "وانیلی", price: "100" },
      { name: "شکلاتی", price: "100" },
      { name: "کاراملی", price: "100" },
      { name: "براوونی", price: "110" },
      { name: "کره گردو", price: "120" },
      { name: "دارک", price: "125" },
      { name: "کیت کت", price: "120" },
      { name: "تیرامیسو", price: "120" },
      { name: "نوتلا", price: "150" },
      { name: "زعفرانی", price: "110" },
      { name: "انبه", price: "120" },
      { name: "طالبی", price: "110" },
      { name: "سیب ترش", price: "85" },
      { name: "توت فرنگی", price: "110" },
      { name: "بلوبری", price: "115" },
      { name: "موزی", price: "100" },
      { name: "سه رنگ", price: "120" },
      { name: "معجون ترش", price: "120" },
      { name: "نون بستنی", price: "10" },
    ],
  },

   {
    category: "کیک و دسر",
    items: [
      { name: "کیک نوتلا", item_key: "کیک-و-دسر/کیک-نوتلا", price: "290" },
      { name: "کیک سه شیر", item_key: "کیک-و-دسر/کیک-سه-شیر", price: "280" },
      { name: "کیک پیتزا براوونی", item_key: "کیک-و-دسر/کیک-پیتزا-براوونی", price: "290" },
      { name: "کیک آناناس", item_key: "کیک-و-دسر/کیک-آناناس", price: "280" },
      { name: "کیک شکلات خامه", item_key: "کیک-و-دسر/کیک-شکلات-خامه", price: "295" },
      { name: "کیک موز شکلات", item_key: "کیک-و-دسر/کیک-موز-شکلات", price: "280" },
      { name: "کیک براوونی", item_key: "کیک-و-دسر/کیک-براوونی", price: "270" },
      { name: "کیک بلغاری", item_key: "کیک-و-دسر/کیک-بلغاری", price: "260" },
      { name: "کیک تلاتوس", item_key: "کیک-و-دسر/کیک-تلاتوس", price: "280" },
      { name: "کیک شوکوبری", item_key: "کیک-و-دسر/کیک-شوکوبری", price: "270" },
      { name: "کیک تاکسیدو", item_key: "کیک-و-دسر/کیک-تاکسیدو", price: "290" },
      { name: "کیک ماربل", item_key: "کیک-و-دسر/کیک-ماربل", price: "270" },
      { name: "کیک رافائلو", item_key: "کیک-و-دسر/کیک-رافائلو", price: "260" },
      { name: "کیک توت فرنگی", item_key: "کیک-و-دسر/کیک-توت-فرنگی", price: "290" },
      { name: "کیک سه شیر شکلاتی", item_key: "کیک-و-دسر/کیک-سه-شیر-شکلاتی", price: "280" },
      { name: "کیک موکا", item_key: "کیک-و-دسر/کیک-موکا", price: "290" },
      { name: "کیک پسته", item_key: "کیک-و-دسر/کیک-پسته", price: "290" },
      { name: "کیک اپرا", item_key: "کیک-و-دسر/کیک-اپرا", price: "300" },
      { name: "کیک زعفران", item_key: "کیک-و-دسر/کیک-زعفران", price: "280" },
      { name: "کیک موس شکلات", item_key: "کیک-و-دسر/کیک-موس-شکلات", price: "290" },
      { name: "کیک موکا بیسکویتی", item_key: "کیک-و-دسر/کیک-موکا-بیسکویتی", price: "290" },
      { name: "کیک دوبوس بلغاری", item_key: "کیک-و-دسر/کیک-دوبوس-بلغاری", price: "290" },
      { name: "کیک شکلات خیس", item_key: "کیک-و-دسر/کیک-شکلات-خیس", price: "290" },
      { name: "تیرامیسو", item_key: "کیک-و-دسر/تیرامیسو", price: "280" },
      { name: "گاتا", item_key: "کیک-و-دسر/گاتا", price: "270" },
      { name: "وافل ویژه", item_key: "کیک-و-دسر/وافل-ویژه", price: "430", image: "images/waffel.jpg" },
      { name: "چیزکیک شاتوت", item_key: "کیک-و-دسر/چیزکیک-شاتوت", price: "270" },
      { name: "چیزکیک نیویورکی", item_key: "کیک-و-دسر/کیک-نیویورکی", price: "280" },
      { name: "چیزکیک لوتوس", item_key: "کیک-و-دسر/چیزکیک-لوتوس", price: "260" },
      { name: "چیزکیک دبل چاکلت", item_key: "کیک-و-دسر/چیزکیک-دبل-چاکلت", price: "280" },
      { name: "چیزکیک اسنیکرز", item_key: "کیک-و-دسر/چیزکیک-اسنیکرز", price: "280" },
      { name: "چیزکیک نوتلا با گاناش", item_key: "کیک-و-دسر/چیزکیک-نوتلا-با-گاناش", price: "270" },
      { name: "چیزکیک نوتلا", item_key: "کیک-و-دسر/چیزکیک-نوتلا", price: "270" },
      { name: "چیزکیک پسته", item_key: "کیک-و-دسر/چیزکیک-پسته", price: "280" },
      { name: "چیزکیک کوکی", item_key: "کیک-و-دسر/چیزکیک-کوکی", price: "270" },
      { name: "کوکی تر", item_key: "کیک-و-دسر/کوکی-تر", price: "30" },
      { name: "کوکی خشک", item_key: "کیک-و-دسر/کوکی-خشک", price: "25" },
      { name: "انرژی بار گردویی", item_key: "کیک-و-دسر/انرژی-بار-گردویی", price: "270" },
      { name: "انرژی بار کره بادام زمینی", item_key: "کیک-و-دسر/انرژی-بار-کره-بادام-زمینی", price: "270" },
    ],
  },
  
  {
    category: "صبحانه",
    items: [
      {
        name: "املت",
        sizes: [
          { size: "تک نفره", price: 350 },
          { size: "دو نفره", price: 450 },
        ],
      },
      {
        name: "نیمرو عسلی",
        sizes: [
          { size: "تک نفره", price: 250 },
          { size: "دو نفره", price: 350 },
        ],
      },
      {
        name: "سوسیس تخم مرغ",
        sizes: [
          { size: "تک نفره", price: 380 },
          { size: "دو نفره", price: 580 },
        ],
      },
      { name: "کردنبلو", price: "430" },
      { name: "صبحانه انگلیسی", price: "720" },
      {
        name: "املت ژوان",
        sizes: [
          { size: "تک نفره", price: 380 },
          { size: "دو نفره", price: 480 },
        ],
      },
      { name: "ساندویچ کره بادام زمینی", price: "234" },
      { name: "ساندویچ گوجه ریحان", price: "218" },
      { name: "ساندویچ کره عسل", price: "165" },
      { name: "ساندویچ خامه عسل", price: "174" },
      { name: "ساندویچ پنیر و مربا آلبالو", price: "174" },
      { name: "ساندویچ کره مربا هویج و عسل", price: "210" },
      { name: "ساندویچ کره مربا آلبالو و هویج", price: "150" },
      { name: "ساندویچ نوتلا موز", price: "276" },
      { name: "ساندویچ کره مربا انتخابی", price: "165" },
    ],
  },

  {
    category: "میان وعده",
    items: [
      {
        name: "ساندویچ بیکن بوقلمون",
        price: "464",
        image: "images/Baken Boghalamon.jpg",
        description: "نون چاباتا، بیکن بوقلمون، ریحان، گوجه، پنیر گودا",
        featured: true,
        optionalTopping: { name: "قارچ و پنیر", price: 80 },
      },
      {
        name: "ساندویچ بیکن گوشت",
        price: "456",
        optionalTopping: { name: "قارچ و پنیر", price: 80 },
      },
      {
        name: "ساندویچ بیکن مخلوط",
        price: "461",
        optionalTopping: { name: "قارچ و پنیر", price: 80 },
      },
      {
        name: "هات چیپس",
        sizes: [
          { size: "تک نفره", price: 769 },
          { size: "دو نفره", price: 982 },
        ],
      },
      {
        name: "هات چیپس پپرونی",
        sizes: [
          { size: "تک نفره", price: 670 },
          { size: "دو نفره", price: 908 },
        ],
      },
      {
        name: "پاستا آلفردو",
        sizes: [
          { size: "تک نفره", price: 682 },
          { size: "دو نفره", price: 784 },
        ],
      },
      {
        name: "پاستا پستو",
        sizes: [
          { size: "تک نفره", price: 682 },
          { size: "دو نفره", price: 784 },
        ],
      },
      {
        name: "سیب زمینی ساده",
        image: "images/sib-sade.jpg",
        featured: false,
        sizes: [
          { size: "تک نفره", price: 320 },
          { size: "دو نفره", price: 420 },
        ],
      },
      {
        name: "سیب زمینی چدار",
        sizes: [
          { size: "تک نفره", price: 360 },
          { size: "دو نفره", price: 450 },
        ],
      },
      {
        name: "سیب زمینی بیکن",
        sizes: [
          { size: "تک نفره", price: 500 },
          { size: "دو نفره", price: 680 },
        ],
      },
      {
        name: "سیب زمینی بیکن پنیری",
        sizes: [
          { size: "تک نفره", price: 600 },
          { size: "دو نفره", price: 780 },
        ],
      },
      {
        name: "سالاد سزار",
        image: "images/Salad Sezar.jpg",
        description: "فیله مرغ، کاهو، زیتون، نون سیر، گوجه و سس سزار",
        featured: false,
        sizes: [
          { size: "تک نفره", price: 620 },
          { size: "دو نفره", price: 860 },
        ],
      },
      {
        name: "برگرد کلاسیک",
        description: "برگر دست ساز, کاهو, گوجه, خیار شور",
        price: "550"
      },
      {
        name: "چیزبرگرد",
        description: "برگر دست ساز, کاهو, گوجه, خیار شور, پنیر چدار",
        price: "600"
      },
      {
        name: "ماشروم برگرد",
        description: "برگر دست ساز, کاهو, گوجه, خیار شور, قارچ",
        price: "580"
      },
      { 
        name: "گریل برگرد",
        description: "برگر دست ساز گریل شده, کاهو, گوجه, خیار شور",
        price: "600"
      },
    ],
  },
  
  {
    category: "آیس باکس",
    items: [
      { name: "ایستک", price: "40" },
      { name: "انرژی‌زا", price: "120" },
      { name: "ویتامین سی", price: "36" },
      { name: "آب معدنی کوچک", price: "25" },
      { name: "زندیه", price: "50" },
      { name: "تکه نارگیل اورجینال", price: "70" },
      { name: "آب معدنی بزرگ", price: "45" },
      { name: "آب معدنی مینی", price: "20" },
      { name: "جینیس", price: "50" },
      { name: "کرونا", price: "145" },
      { name: "لیموناد", price: "72" },
      { name: "نوشابه زمزم", price: "67" },
      { name: "لایف", price: "75" },
      { name: "جینجر شات", price: "93" },
      { name: "جینجر شات زرشک", price: "110" },
      { name: "آبجو", price: "300" },
      { name: "پینک وولف", price: "300" },
    ],
  },
];

export const menu = enrichMenu(rawMenu);
