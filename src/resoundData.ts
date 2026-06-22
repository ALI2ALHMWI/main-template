import type { CardTemplate, Language, Occasion, Product, WrappingStyle } from './types';
import giftWrappingImage from './assets/images/gift_wrapping_1780873727156.png';
import luxuryFlowersImage from './assets/images/luxury_flowers_1780873684175.png';
import luxuryGiftsImage from './assets/images/luxury_gifts_1780873711033.png';
import luxuryPerfumesImage from './assets/images/luxury_perfumes_1780873697555.png';

export const WHATSAPP_NUMBER = '971562078883';

export const formatPrice = (value: number, language: Language) =>
  language === 'ar' ? `${value.toLocaleString('ar-SA')} ر.س` : `SAR ${value.toLocaleString('en-US')}`;

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const CATEGORIES = [
  {
    id: 'perfume',
    title: { ar: 'عطور ومسك', en: 'Perfumes & Musk' },
    image: luxuryPerfumesImage,
  },
  {
    id: 'incense',
    title: { ar: 'مباخر وبخور', en: 'Burners & Oudh' },
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'quran',
    title: { ar: 'مصاحف وسجادات', en: 'Quran & Prayer Gifts' },
    image: 'https://images.unsplash.com/photo-1609511654631-7b00afbf6d4a?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'flowers',
    title: { ar: 'زهور وشموع', en: 'Flowers & Candles' },
    image: luxuryFlowersImage,
  },
];

export const OCCASIONS: Occasion[] = [
  {
    id: 'wedding',
    name: { ar: 'أفراح وخطوبة', en: 'Weddings & Engagements' },
    description: { ar: 'شاركهم فرحة العمر بأرقى الهدايا التي تليق ببدايتهم الجديدة وتدوم كذكرى.', en: 'Celebrate their new beginning with refined gifts that become lasting keepsakes.' },
    emoji: '💍',
    tags: ['أفراح', 'خطوبة', 'زواج', 'wedding'],
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'graduation',
    name: { ar: 'تخرج ونجاح', en: 'Graduation & Success' },
    description: { ar: 'كلل مسيرة الجد بهدية فريدة تخليد لحظة الفرح والتميز.', en: 'Honor achievement with a personalized gift worthy of the milestone.' },
    emoji: '🎓',
    tags: ['تخرج', 'نجاح', 'graduation'],
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 'hajj_umrah',
    name: { ar: 'حج وعمرة', en: 'Hajj & Umrah' },
    description: { ar: 'تهنئة راقية لزوار بيت الله بأطقم دينية وعطور عود فاخرة.', en: 'Send heartfelt congratulations with spiritual, fragrant, and refined selections.' },
    emoji: '🕋',
    tags: ['حج', 'عمرة', 'hajj', 'umrah'],
    image: 'https://images.unsplash.com/photo-1590075865003-e48277adc558?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 'newborn',
    name: { ar: 'مولود جديد', en: 'Newborn' },
    description: { ar: 'استقبل الروح الجديدة بصندوق ناعم مليء بالود والتفاصيل الهادئة.', en: 'Welcome a little one with soft, gentle, lovingly arranged details.' },
    emoji: '🍼',
    tags: ['مولود', 'بيبي', 'newborn'],
    image: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 'get_well',
    name: { ar: 'سلامة وشفاء', en: 'Get Well Soon' },
    description: { ar: 'تمنيات صادقة بالشفاء مع عطور لافندر وورود نقية.', en: 'Send comfort with calming florals, lavender, and warm wishes.' },
    emoji: '🌸',
    tags: ['سلامة', 'شفاء', 'get well'],
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 'birthday',
    name: { ar: 'عيد ميلاد', en: 'Birthday' },
    description: { ar: 'اجعل يومهم أكثر بهجة بهدية تشبه تفاصيلهم المفضلة.', en: 'Make their day brighter with a gift that feels made for them.' },
    emoji: '🎂',
    tags: ['عيد ميلاد', 'birthday'],
    image: 'https://images.unsplash.com/photo-1530103862677-de3c9de89c23?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'new_home',
    name: { ar: 'منزل مبارك', en: 'New Home' },
    description: { ar: 'بارك بيتهم الجديد بمباخر وتحف وروائح تليق بالمجالس.', en: 'Bless a new home with incense, crafted objects, and warm scents.' },
    emoji: '🏡',
    tags: ['منزل', 'بيت جديد', 'new home'],
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'thanks',
    name: { ar: 'شكر وتقدير', en: 'Thanks & Appreciation' },
    description: { ar: 'لمن تركوا أثرا لا ينسى، عبر عن امتنانك بلمسة فاخرة.', en: 'Express gratitude with a composed, memorable premium gift.' },
    emoji: '🏆',
    tags: ['شكر', 'تقدير', 'thanks'],
    image: luxuryGiftsImage,
  },
  {
    id: 'quran_memorize',
    name: { ar: 'حفظ القرآن الكريم', en: 'Quran Memorization' },
    description: { ar: 'تهنئة مشرفة بإنجاز مبارك مع مصاحف مخملية وتفاصيل مذهبة.', en: 'Celebrate a sacred achievement with velvet-bound Quran gifts and golden details.' },
    emoji: '📖',
    tags: ['قرآن', 'حفظ', 'quran'],
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=1000',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 101,
    slug: 'pink-musk-rose',
    name: { ar: 'عطر مسك روز الفاخر', en: 'Signature Pink Musk Rose Elixir' },
    description: { ar: 'عطر يمزج بين المسك الصافي والجوري الطائفي المخملي، مثالي للأفراح والولادة.', en: 'A graceful blend of pure musk and velvet Taif rose, perfect for weddings and newborn gifts.' },
    price: 135,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'عطور ومسك', en: 'Perfumes & Musk' },
    brand: 'Resound',
    occasions: ['wedding', 'birthday', 'newborn', 'get_well'],
    isNew: true,
  },
  {
    id: 102,
    slug: 'aged-cambodian-oud',
    name: { ar: 'ربع توله دهن عود كمبودي معتق', en: 'Aged Cambodian Oud Oil' },
    description: { ar: 'دهن عود كلاسيكي دافئ يدوم طويلا، مناسب للإهداءات الرسمية والحج والعمرة.', en: 'Warm aged oud with a deep traditional profile for formal, spiritual, and refined gifting.' },
    price: 190,
    image: luxuryPerfumesImage,
    category: { ar: 'عطور ومسك', en: 'Perfumes & Musk' },
    brand: 'Resound',
    occasions: ['thanks', 'hajj_umrah', 'new_home', 'wedding'],
  },
  {
    id: 103,
    slug: 'powder-musk',
    name: { ar: 'مسك البودرة ناعم الملمس', en: 'Velvety Powder Musk Mist' },
    description: { ar: 'مسك ناعم برائحة النظافة والانتعاش، مناسب للمواليد والزيارات اللطيفة.', en: 'Soft clean musk with powdery comfort, ideal for newborn and get-well selections.' },
    price: 75,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'عطور ومسك', en: 'Perfumes & Musk' },
    brand: 'Resound',
    occasions: ['newborn', 'get_well', 'birthday'],
  },
  {
    id: 104,
    slug: 'marble-burner',
    name: { ar: 'مبخرة رخام محفورة بالاسم', en: 'Name-Engraved Marble Burner' },
    description: { ar: 'مبخرة رخامية مصنوعة يدويا مع لوحة ذهبية تنقش بالاسم حسب الطلب.', en: 'Hand-finished marble incense burner with a golden personalized name plate.' },
    price: 175,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'مباخر وبخور', en: 'Burners & Oudh' },
    brand: 'Resound',
    occasions: ['new_home', 'wedding', 'thanks', 'graduation'],
    options: [{ ar: 'نقش الاسم', en: 'Name engraving' }],
  },
  {
    id: 105,
    slug: 'maroki-oud',
    name: { ar: 'كسر عود مروكي طبيعي', en: 'Wild Maroki Oud Chips' },
    description: { ar: 'رائحة عود فواحة تضيف طابعا مخمليا للمجالس والمناسبات.', en: 'Naturally fragrant oud chips for warm gatherings and refined home rituals.' },
    price: 120,
    image: 'https://images.unsplash.com/photo-1628144413155-05e8e3d36ffc?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'مباخر وبخور', en: 'Burners & Oudh' },
    brand: 'Resound',
    occasions: ['new_home', 'hajj_umrah', 'thanks', 'wedding'],
  },
  {
    id: 106,
    slug: 'pink-velvet-quran',
    name: { ar: 'مصحف مخملي وردي بحواف مذهبة', en: 'Soft Velvet Quran With Gilded Edges' },
    description: { ar: 'مصحف فاخر بغلاف مخملي وردي وحواف مذهبة تحاكي جمال التفاصيل.', en: 'A refined velvet-bound Quran with gilded details for spiritual milestones.' },
    price: 85,
    image: 'https://images.unsplash.com/photo-1609511654631-7b00afbf6d4a?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'مصحف وسجادة', en: 'Quran & Prayer Gifts' },
    brand: 'Resound',
    occasions: ['quran_memorize', 'hajj_umrah', 'wedding', 'new_home'],
  },
  {
    id: 107,
    slug: 'embroidered-prayer-rug',
    name: { ar: 'سجادة صلاة مبطنة بتطريز كلاسيكي', en: 'Elite Embroidered Prayer Rug' },
    description: { ar: 'سجادة غنية بنقوش إسلامية مريحة وتتماشى مع مصحف ريسوند.', en: 'A cushioned prayer rug with classical motifs, paired beautifully with Quran gifts.' },
    price: 110,
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'مصحف وسجادة', en: 'Quran & Prayer Gifts' },
    brand: 'Resound',
    occasions: ['hajj_umrah', 'quran_memorize', 'wedding', 'new_home'],
  },
  {
    id: 108,
    slug: 'belgian-chocolate',
    name: { ar: 'بوكس شوكولاتة بلجيكية فاخرة', en: 'Belgian Artisan Chocolates' },
    description: { ar: 'تشكيلة متناغمة من الكراميل والفستق والبندق بطبقة شوكولاتة غنية.', en: 'A composed box of salted caramel, pistachio, and hazelnut Belgian chocolates.' },
    price: 140,
    image: 'https://images.unsplash.com/photo-1549007994-cb92ca21df67?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'شوكولاتة وحلويات', en: 'Chocolates & Sweets' },
    brand: 'Resound',
    occasions: ['wedding', 'graduation', 'birthday', 'get_well', 'newborn'],
  },
  {
    id: 109,
    slug: 'preserved-rose',
    name: { ar: 'باقة جوري وردي طبيعي مجفف', en: 'Preserved Pink Rose Bouquet' },
    description: { ar: 'باقة جوري طبيعي مجفف بتقنيات حديثة لتدوم كذكرى جميلة.', en: 'Preserved pink roses designed to last beautifully without water.' },
    price: 80,
    image: luxuryFlowersImage,
    category: { ar: 'زهور وشموع', en: 'Flowers & Candles' },
    brand: 'Resound',
    occasions: ['wedding', 'graduation', 'get_well', 'birthday'],
    isNew: true,
  },
  {
    id: 110,
    slug: 'graduation-sash',
    name: { ar: 'وشاح تخرج مخملي مطرز بالاسم', en: 'Velvet Graduation Sash With Golden Text' },
    description: { ar: 'وشاح وردي فاخر مطرز بخيوط ذهبية مخصص باسم الخريج وسنة التخرج.', en: 'A bespoke velvet sash embroidered with golden name and graduation year.' },
    price: 150,
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=900',
    category: { ar: 'مقتنيات أخرى', en: 'Other Accessories' },
    brand: 'Resound',
    occasions: ['graduation'],
    options: [{ ar: 'اسم الخريج وسنة التخرج', en: 'Graduate name and year' }],
  },
];

export const WRAPPING_STYLES: WrappingStyle[] = [
  {
    id: 'wrap-pink-luxury',
    name: { ar: 'صندوق ريسوند الوردي المخملي', en: 'Resound Signature Pink Velvet Chest' },
    description: { ar: 'صندوق متين بلون ريسوند الوردي ومبطن بشريط ساتان وحشو داخلي رقيق.', en: 'A sturdy signature pink velvet chest with satin ribbon and soft interior padding.' },
    price: 45,
    image: giftWrappingImage,
    colorName: { ar: 'وردي ريسوند', en: 'Resound Dusty Pink' },
  },
  {
    id: 'wrap-acrylic-ribbon',
    name: { ar: 'علبة الأكريليك الملكية الشفافة', en: 'Clear Acrylic Presentation Box' },
    description: { ar: 'علبة شفافة تعرض المحتويات وتزين بشرائط ذهبية وورود جافة.', en: 'A clear presentation box that reveals the curation, finished with gold bands.' },
    price: 65,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=900',
    colorName: { ar: 'شفاف ذهبي', en: 'Clear Gold' },
  },
  {
    id: 'wrap-wooden-lavender',
    name: { ar: 'سلة خشبية محفورة برائحة لافندر', en: 'Wooden Lavender Basket' },
    description: { ar: 'سلة خشبية ممتلئة بلافندر طبيعي وحشو دافئ يضيف أصالة وهدوءا.', en: 'A warm wooden basket with lavender stems and rustic filling.' },
    price: 55,
    image: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=900',
    colorName: { ar: 'خشبي طبيعي', en: 'Natural Pine' },
  },
  {
    id: 'wrap-paper-bag',
    name: { ar: 'حقيبة ريسوند الفاخرة بحبال حريرية', en: 'Resound Matte Carrier Bag' },
    description: { ar: 'تغليف عصري مطفأ باللون الأبيض والوردي مناسب للزيارات السريعة.', en: 'A modern matte white and pink carrier for elegant quick visits.' },
    price: 25,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=900',
    colorName: { ar: 'أبيض ووردي', en: 'White & Coral' },
  },
];

export const CARD_TEMPLATES: CardTemplate[] = [
  {
    id: 'card-resound-signature',
    name: { ar: 'ريسوند الزهري الفاخر', en: 'Resound Signature Pink Card' },
    backgroundStyle: { background: 'linear-gradient(135deg, #e61974 0%, #a2084b 100%)', border: '4px double #c5a059' },
    textColor: '#ffffff',
    fontFamily: 'font-serif',
    ornament: 'زهرة',
  },
  {
    id: 'card-royal-gold',
    name: { ar: 'الذهبي الملكي الهادئ', en: 'Royal Gilded Minimalist Card' },
    backgroundStyle: { backgroundColor: '#fbfaf5', backgroundImage: 'radial-gradient(#c5a059 1px, transparent 0)', backgroundSize: '24px 24px', border: '3px solid #c5a059' },
    textColor: '#120e12',
    fontFamily: 'font-serif',
    ornament: 'ذهب',
  },
  {
    id: 'card-botanical-roses',
    name: { ar: 'إكليل الورد الكلاسيكي', en: 'Classic Botanical Rose Garland' },
    backgroundStyle: { backgroundColor: '#fff0f5', border: '2px solid #e1b2c6', borderRadius: '8px' },
    textColor: '#2d3748',
    fontFamily: 'font-serif',
    ornament: 'ورد',
  },
  {
    id: 'card-minimalist-chic',
    name: { ar: 'الخط العربي والبساطة المعاصرة', en: 'Arabic Calligraphy Minimal Card' },
    backgroundStyle: { backgroundColor: '#120e12', borderLeft: '8px solid #c5a059', borderRight: '1px solid #222' },
    textColor: '#f7f3eb',
    fontFamily: 'font-serif',
    ornament: 'خط',
  },
];
