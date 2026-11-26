export type Item = {
  id: string; cat: string; icon: string; price: number; priceNoteEn: string; priceNoteAr: string;
  rating: number; reviews: number; locationEn: string; locationAr: string;
  titleEn: string; titleAr: string; descEn: string; descAr: string; detailEn: string; detailAr: string;
  metaEn: string; metaAr: string; tagEn?: string; tagAr?: string; date?: string; providerEn?: string; providerAr?: string;
}

export const PROJECT = { slug: "086-real-estate-marketplace", accent: "#92400e", tint: "#f7ede3", icon: "house", kind: "realestate" as 'assets' | 'services' | 'realestate' | 'events' | 'restaurants' }

export const CATEGORIES = [
  { id: "flat", icon: "buildings", labelEn: "Flats", labelAr: "شقق" },
  { id: "house", icon: "house", labelEn: "Houses", labelAr: "منازل" },
  { id: "studio", icon: "sparkle", labelEn: "Studios", labelAr: "استوديوهات" },
] as const

export const PRICE_BANDS = [
  { id: "under1500", min: 0, max: 1500, labelEn: "Under $1,500", labelAr: "أقل من 1500 دولار" },
  { id: "1500to300k", min: 1501, max: 300000, labelEn: "$1,501 to $300,000", labelAr: "من 1501 إلى 300000 دولار" },
  { id: "over300k", min: 300001, max: 10000000, labelEn: "Over $300,000", labelAr: "أكثر من 300000 دولار" },
] as const

export const ITEMS: Item[] = [
  {
    id: "r1", cat: "flat", icon: "buildings", price: 185000, priceNoteEn: "sale price", priceNoteAr: "سعر البيع",
    rating: 4.8, reviews: 42, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Two bedroom flat, city view", titleAr: "شقة غرفتا نوم بإطلالة على المدينة", descEn: "A bright two bedroom flat with a balcony and a city view.", descAr: "شقة مشرقة بغرفتي نوم وشرفة وإطلالة على المدينة.",
    detailEn: "Two bedrooms, one bathroom, 86 sqm, second floor, balcony, built 2018. Agent: Rana Khalil.", detailAr: "غرفتا نوم وحمام واحد و86 متراً مربعاً والطابق الثاني وشرفة وبُنيت عام 2018. الوكيلة: رنا خليل.", metaEn: "2 beds, 1 bath, 86 sqm", metaAr: "غرفتا نوم، حمام، 86 م²",
    tagEn: "New listing", tagAr: "قائمة جديدة",
    providerEn: "Rana Khalil", providerAr: "رنا خليل",
  },
  {
    id: "r2", cat: "house", icon: "house", price: 420500, priceNoteEn: "sale price", priceNoteAr: "سعر البيع",
    rating: 4.9, reviews: 67, locationEn: "Green Hills", locationAr: "التلال الخضراء",
    titleEn: "Four bedroom family house", titleAr: "منزل عائلي بأربع غرف نوم", descEn: "A detached family house with a garden and a garage.", descAr: "منزل عائلي مستقل بحديقة ومرآب.",
    detailEn: "Four bedrooms, three bathrooms, 210 sqm, garden, garage, built 2015. Agent: Youssef Omar.", detailAr: "أربع غرف نوم وثلاثة حمامات و210 أمتار مربعة وحديقة ومرآب وبُني عام 2015. الوكيل: يوسف عمر.", metaEn: "4 beds, 3 baths, 210 sqm", metaAr: "4 غرف نوم، 3 حمامات، 210 م²",
    tagEn: "Garden", tagAr: "حديقة",
    providerEn: "Youssef Omar", providerAr: "يوسف عمر",
  },
  {
    id: "r3", cat: "studio", icon: "sparkle", price: 950, priceNoteEn: "per month", priceNoteAr: "per month",
    rating: 4.5, reviews: 88, locationEn: "University district", locationAr: "حي الجامعة",
    titleEn: "Furnished studio near campus", titleAr: "استوديو مفروش قرب الجامعة", descEn: "A furnished studio a short walk from campus, bills included.", descAr: "استوديو مفروش على مسافة قصيرة سيراً من الجامعة والفواتير مشمولة.",
    detailEn: "One room, one bathroom, 38 sqm, furnished, bills included. Agent: Rana Khalil.", detailAr: "غرفة واحدة وحمام واحد و38 متراً مربعاً ومفروش والفواتير مشمولة. الوكيلة: رنا خليل.", metaEn: "1 room, furnished, bills included", metaAr: "غرفة واحدة، مفروش، الفواتير مشمولة",
    date: "رنا خليل",
  },
  {
    id: "r4", cat: "flat", icon: "buildings", price: 1450, priceNoteEn: "per month", priceNoteAr: "per month",
    rating: 4.6, reviews: 54, locationEn: "Riverside", locationAr: "حي النهر",
    titleEn: "Three bedroom riverside flat", titleAr: "شقة ثلاث غرف نوم على النهر", descEn: "A three bedroom flat with river views and a shared garden.", descAr: "شقة بثلاث غرف نوم بإطلالات على النهر وحديقة مشتركة.",
    detailEn: "Three bedrooms, two bathrooms, 118 sqm, river view, shared garden. Agent: Omar Adel.", detailAr: "ثلاث غرف نوم وحمامان و118 متراً مربعاً وإطلالة على النهر وحديقة مشتركة. الوكيل: عمر عادل.", metaEn: "3 beds, 2 baths, 118 sqm", metaAr: "3 غرف نوم، حمامان، 118 م²",
    tagEn: "River view", tagAr: "إطلالة على النهر",
    providerEn: "Omar Adel", providerAr: "عمر عادل",
  },
  {
    id: "r5", cat: "house", icon: "house", price: 289750, priceNoteEn: "sale price", priceNoteAr: "سعر البيع",
    rating: 4.7, reviews: 39, locationEn: "Old town", locationAr: "المدينة القديمة",
    titleEn: "Renovated townhouse", titleAr: "منزل صفّي مجدد", descEn: "A renovated townhouse with a courtyard and high ceilings.", descAr: "منزل صفّي مجدد بفناء وسقوف عالية.",
    detailEn: "Three bedrooms, two bathrooms, 142 sqm, courtyard, renovated 2023. Agent: Lina Hamed.", detailAr: "ثلاث غرف نوم وحمامان و142 متراً مربعاً وفناء وجُدد عام 2023. الوكيلة: لينا حامد.", metaEn: "3 beds, 2 baths, 142 sqm", metaAr: "3 غرف نوم، حمامان، 142 م²",
    tagEn: "Renovated", tagAr: "مجدد",
    providerEn: "Lina Hamed", providerAr: "لينا حامد",
  },
  {
    id: "r6", cat: "flat", icon: "buildings", price: 1200, priceNoteEn: "per month", priceNoteAr: "per month",
    rating: 4.4, reviews: 71, locationEn: "Northside", locationAr: "الحي الشمالي",
    titleEn: "One bedroom flat, quiet street", titleAr: "شقة غرفة نوم في شارع هادئ", descEn: "A one bedroom flat on a quiet street with a small balcony.", descAr: "شقة بغرفة نوم في شارع هادئ مع شرفة صغيرة.",
    detailEn: "One bedroom, one bathroom, 54 sqm, balcony, ground floor. Agent: Omar Adel.", detailAr: "غرفة نوم وحمام واحد و54 متراً مربعاً وشرفة والطابق الأرضي. الوكيل: عمر عادل.", metaEn: "1 bed, 1 bath, 54 sqm", metaAr: "غرفة نوم، حمام، 54 م²",
    date: "عمر عادل",
  },
  {
    id: "r7", cat: "studio", icon: "sparkle", price: 780, priceNoteEn: "per month", priceNoteAr: "per month",
    rating: 4.3, reviews: 33, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Compact studio, city centre", titleAr: "استوديو صغير في وسط المدينة", descEn: "A compact studio in the city centre, ideal for one person.", descAr: "استوديو صغير في وسط المدينة مثالي لشخص واحد.",
    detailEn: "One room, one bathroom, 32 sqm, furnished. Agent: Lina Hamed.", detailAr: "غرفة واحدة وحمام واحد و32 متراً مربعاً ومفروش. الوكيلة: لينا حامد.", metaEn: "1 room, furnished", metaAr: "غرفة واحدة، مفروش",
    date: "لينا حامد",
  },
  {
    id: "r8", cat: "house", icon: "house", price: 615000, priceNoteEn: "sale price", priceNoteAr: "سعر البيع",
    rating: 4.9, reviews: 51, locationEn: "Green Hills", locationAr: "التلال الخضراء",
    titleEn: "Five bedroom villa with pool", titleAr: "فيلا بخمس غرف نوم ومسبح", descEn: "A five bedroom villa with a pool and a large garden.", descAr: "فيلا بخمس غرف نوم ومسبح وحديقة كبيرة.",
    detailEn: "Five bedrooms, four bathrooms, 320 sqm, pool, garden. Agent: Youssef Omar.", detailAr: "خمس غرف نوم وأربعة حمامات و320 متراً مربعاً ومسبح وحديقة. الوكيل: يوسف عمر.", metaEn: "5 beds, 4 baths, 320 sqm", metaAr: "5 غرف نوم، 4 حمامات، 320 م²",
    tagEn: "Pool", tagAr: "مسبح",
    providerEn: "Youssef Omar", providerAr: "يوسف عمر",
  },
  {
    id: "r9", cat: "flat", icon: "buildings", price: 210000, priceNoteEn: "sale price", priceNoteAr: "سعر البيع",
    rating: 4.7, reviews: 46, locationEn: "Riverside", locationAr: "حي النهر",
    titleEn: "Two bedroom flat, park view", titleAr: "شقة غرفتا نوم بإطلالة على حديقة", descEn: "A two bedroom flat facing the park with a modern kitchen.", descAr: "شقة بغرفتي نوم تطل على الحديقة بمطبخ حديث.",
    detailEn: "Two bedrooms, two bathrooms, 94 sqm, park view, modern kitchen. Agent: Rana Khalil.", detailAr: "غرفتا نوم وحمامان و94 متراً مربعاً وإطلالة على حديقة ومطبخ حديث. الوكيلة: رنا خليل.", metaEn: "2 beds, 2 baths, 94 sqm", metaAr: "غرفتا نوم، حمامان، 94 م²",
    date: "رنا خليل",
  },
]
