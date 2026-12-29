import { Lesson } from '../types';
import { SUBJECT_IMAGES } from './translations';

export const LESSONS: Lesson[] = [
  {
    id: 'math-ratios-fields',
    subject: 'math',
    grade: '6-8',
    durationMin: 12,
    sizeKB: 18,
    image: SUBJECT_IMAGES.math,
    title: {
      en: 'Ratios, Area & Seed Planning',
      hi: 'अनुपात, क्षेत्रफल और बीज योजना',
    },
    summary: {
      en: 'Use simple ratios and rectangle area formulas to plan crop spacing, fertilizer mix, and classroom exam problems.',
      hi: 'फसल की दूरी, खाद के मिश्रण और परीक्षा के प्रश्नों के लिए सरल अनुपात और क्षेत्रफल सूत्र सीखें।',
    },
    objective: {
      en: 'Calculate land area in square meters and scale seed or water quantities accurately with ratios.',
      hi: 'वर्ग मीटर में भूमि का क्षेत्रफल निकालें और अनुपात से बीज या पानी की सही मात्रा तय करें।',
    },
    interactiveWidget: 'ratio-field',
    steps: [
      {
        heading: { en: '1. Understanding Area', hi: '1. क्षेत्रफल को समझना' },
        body: {
          en: 'Area tells us how much flat surface is inside a shape. For a rectangular plot or school garden, multiply length by width. Keep both sides in the same unit, such as meters.',
          hi: 'क्षेत्रफल बताता है कि किसी आकृति के भीतर कितनी समतल जगह है। आयताकार खेत या बगीचे के लिए लंबाई को चौड़ाई से गुणा करें। दोनों माप एक ही इकाई (जैसे मीटर) में रखें।',
        },
        example: {
          en: 'A 20 m long and 12 m wide plot has area = 20 × 12 = 240 sq. meters.',
          hi: '20 मीटर लंबे और 12 मीटर चौड़े खेत का क्षेत्रफल = 20 × 12 = 240 वर्ग मीटर।',
        },
        keyTerm: {
          en: 'Area = L × W',
          hi: 'क्षेत्रफल = लंबाई × चौड़ाई',
          meaning: {
            en: 'Total flat surface measured in square units.',
            hi: 'वर्ग इकाइयों में मापी गई कुल समतल जगह।',
          },
        },
      },
      {
        heading: { en: '2. Scaling with Ratios', hi: '2. अनुपात से मात्रा बढ़ाना या घटाना' },
        body: {
          en: 'A ratio compares two quantities. If 100 sq. meters needs 2 kg of millet seed, then 300 sq. meters (3 times larger) needs 3 × 2 = 6 kg of seed.',
          hi: 'अनुपात दो मात्राओं की तुलना करता है। यदि 100 वर्ग मीटर में 2 किग्रा बाजरे का बीज लगता है, तो 300 वर्ग मीटर (3 गुना बड़ा) में 3 × 2 = 6 किग्रा बीज लगेगा।',
        },
        example: {
          en: 'Ratio of compost to soil = 1 : 4. For 20 buckets total, divide 20 ÷ (1 + 4) = 4 buckets of compost and 16 buckets of soil.',
          hi: 'खाद और मिट्टी का अनुपात = 1 : 4। कुल 20 बाल्टियों के लिए 20 ÷ (1 + 4) = 4 बाल्टी खाद और 16 बाल्टी मिट्टी।',
        },
      },
    ],
    quiz: [
      {
        id: 'mr-1',
        prompt: {
          en: 'A rectangular vegetable bed is 8 meters long and 5 meters wide. What is its area?',
          hi: 'एक आयताकार सब्ज़ी की क्यारी 8 मीटर लंबी और 5 मीटर चौड़ी है। उसका क्षेत्रफल क्या है?',
        },
        options: [
          { en: '13 sq. meters', hi: '13 वर्ग मीटर' },
          { en: '26 sq. meters', hi: '26 वर्ग मीटर' },
          { en: '40 sq. meters', hi: '40 वर्ग मीटर' },
          { en: '45 sq. meters', hi: '45 वर्ग मीटर' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Area of a rectangle = length × width = 8 × 5 = 40 sq. meters.',
          hi: 'आयत का क्षेत्रफल = लंबाई × चौड़ाई = 8 × 5 = 40 वर्ग मीटर।',
        },
      },
      {
        id: 'mr-2',
        prompt: {
          en: 'If organic spray is mixed with water in a 1 : 5 ratio, how many liters of water are needed for 3 liters of spray?',
          hi: 'यदि जैविक घोल और पानी का अनुपात 1 : 5 है, तो 3 लीटर घोल के लिए कितना पानी चाहिए?',
        },
        options: [
          { en: '8 liters', hi: '8 लीटर' },
          { en: '12 liters', hi: '12 लीटर' },
          { en: '15 liters', hi: '15 लीटर' },
          { en: '18 liters', hi: '18 लीटर' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Multiply both parts of the ratio by 3: 1×3 : 5×3 = 3 liters spray to 15 liters water.',
          hi: 'अनुपात के दोनों भागों को 3 से गुणा करें: 1×3 : 5×3 = 3 लीटर घोल और 15 लीटर पानी।',
        },
      },
    ],
  },
  {
    id: 'math-percentages-market',
    subject: 'math',
    grade: '9-10',
    durationMin: 14,
    sizeKB: 16,
    image: SUBJECT_IMAGES.math,
    title: {
      en: 'Percentages, Profit & Market Discounts',
      hi: 'प्रतिशत, लाभ और बाज़ार छूट',
    },
    summary: {
      en: 'Master profit percentage, selling price, and simple discount calculations useful for exams and family trade.',
      hi: 'परीक्षा और घर के हिसाब-किताब के लिए लाभ प्रतिशत, विक्रय मूल्य और छूट की गणना सीखें।',
    },
    objective: {
      en: 'Compute final prices after discounts and determine true profit percentage on cost price.',
      hi: 'छूट के बाद अंतिम मूल्य निकालें और क्रय मूल्य पर सही लाभ प्रतिशत ज्ञात करें।',
    },
    steps: [
      {
        heading: { en: '1. Finding a Percentage Quickly', hi: '1. तेज़ी से प्रतिशत निकालना' },
        body: {
          en: 'Percent means "out of 100". To find 10% of any number, simply divide by 10. For 5%, take half of 10%.',
          hi: 'प्रतिशत का अर्थ है "100 में से"। किसी भी संख्या का 10% निकालने के लिए उसे 10 से भाग दें। 5% के लिए 10% का आधा करें।',
        },
        example: {
          en: '10% of ₹850 is ₹85. So 20% discount on ₹850 is 2 × ₹85 = ₹170 off (final price ₹680).',
          hi: '₹850 का 10% = ₹85। इसलिए 20% छूट = 2 × ₹85 = ₹170 कम (अंतिम कीमत ₹680)।',
        },
      },
      {
        heading: { en: '2. Profit Percentage Formula', hi: '2. लाभ प्रतिशत का सूत्र' },
        body: {
          en: 'Always divide profit by the original Cost Price (not the selling price), then multiply by 100.',
          hi: 'लाभ को हमेशा मूल क्रय मूल्य (न कि विक्रय मूल्य) से भाग दें और 100 से गुणा करें।',
        },
        example: {
          en: 'Cost ₹400, sold for ₹500 → Profit = ₹100 → (100 ÷ 400) × 100 = 25% profit.',
          hi: 'लागत ₹400, बिक्री ₹500 → लाभ = ₹100 → (100 ÷ 400) × 100 = 25% लाभ।',
        },
      },
    ],
    quiz: [
      {
        id: 'mp-1',
        prompt: {
          en: 'A textbook costs ₹200 and is sold at a 15% discount. What do you pay?',
          hi: 'एक किताब का मूल्य ₹200 है और उस पर 15% की छूट है। आपको कितना देना होगा?',
        },
        options: [
          { en: '₹170', hi: '₹170' },
          { en: '₹180', hi: '₹180' },
          { en: '₹185', hi: '₹185' },
          { en: '₹160', hi: '₹160' },
        ],
        correctIndex: 0,
        explanation: {
          en: '10% of 200 is ₹20, 5% is ₹10. Total discount = ₹30, so ₹200 − ₹30 = ₹170.',
          hi: '200 का 10% = ₹20 और 5% = ₹10। कुल छूट = ₹30, इसलिए ₹200 − ₹30 = ₹170।',
        },
      },
      {
        id: 'mp-2',
        prompt: {
          en: 'If grains bought for ₹1,000 are sold for ₹1,200, what is the profit percentage?',
          hi: 'यदि ₹1,000 में खरीदा अनाज ₹1,200 में बेचा जाए, तो लाभ प्रतिशत कितना है?',
        },
        options: [
          { en: '15%', hi: '15%' },
          { en: '16.6%', hi: '16.6%' },
          { en: '20%', hi: '20%' },
          { en: '25%', hi: '25%' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Profit = ₹200. Profit % = (200 ÷ 1000) × 100 = 20%.',
          hi: 'लाभ = ₹200। लाभ % = (200 ÷ 1000) × 100 = 20%।',
        },
      },
    ],
  },
  {
    id: 'math-geometry-triangles',
    subject: 'math',
    grade: '11-12',
    durationMin: 15,
    sizeKB: 15,
    image: SUBJECT_IMAGES.math,
    title: {
      en: 'Right Triangles & Height Estimation',
      hi: 'समकोण त्रिभुज और ऊँचाई मापन',
    },
    summary: {
      en: 'Apply the Pythagorean theorem to measure diagonals, roof slopes, and water tank support braces accurately.',
      hi: 'पाइथागोरस प्रमेय का उपयोग करके तिरछी लंबाई, छत की ढलान और सहारे की सटीक माप निकालना सीखें।',
    },
    objective: {
      en: 'Solve for the hypotenuse or missing side using a² + b² = c².',
      hi: 'a² + b² = c² सूत्र से कर्ण या किसी भी अज्ञात भुजा की लंबाई ज्ञात करें।',
    },
    steps: [
      {
        heading: { en: '1. The Pythagorean Theorem', hi: '1. पाइथागोरस प्रमेय' },
        body: {
          en: 'In any right-angled triangle, the square of the longest side (hypotenuse, c) equals the sum of the squares of the other two sides (a and b).',
          hi: 'किसी भी समकोण त्रिभुज में सबसे लंबी भुजा (कर्ण, c) का वर्ग अन्य दो भुजाओं (a और b) के वर्गों के योग के बराबर होता है।',
        },
        example: {
          en: 'If a ladder base is 3 m from a wall and reaches 4 m high: c² = 3² + 4² = 9 + 16 = 25, so ladder length c = 5 m.',
          hi: 'यदि सीढ़ी का निचला सिरा दीवार से 3 मीटर दूर और ऊँचाई 4 मीटर है: c² = 3² + 4² = 25, इसलिए लंबाई c = 5 मीटर।',
        },
        keyTerm: {
          en: 'a² + b² = c²',
          hi: 'लंब² + आधार² = कर्ण²',
          meaning: {
            en: 'Relationship linking all three sides of a right triangle.',
            hi: 'समकोण त्रिभुज की तीनों भुजाओं के बीच का संबंध।',
          },
        },
      },
    ],
    quiz: [
      {
        id: 'mg-1',
        prompt: {
          en: 'A right triangle has legs of 6 m and 8 m. What is the length of its hypotenuse?',
          hi: 'एक समकोण त्रिभुज की दो छोटी भुजाएँ 6 मीटर और 8 मीटर हैं। कर्ण की लंबाई क्या होगी?',
        },
        options: [
          { en: '10 m', hi: '10 मीटर' },
          { en: '12 m', hi: '12 मीटर' },
          { en: '14 m', hi: '14 मीटर' },
          { en: '9 m', hi: '9 मीटर' },
        ],
        correctIndex: 0,
        explanation: {
          en: '6² + 8² = 36 + 64 = 100. Square root of 100 is 10 m.',
          hi: '6² + 8² = 36 + 64 = 100। 100 का वर्गमूल 10 मीटर है।',
        },
      },
    ],
  },
  {
    id: 'sci-plant-transport',
    subject: 'science',
    grade: '6-8',
    durationMin: 12,
    sizeKB: 17,
    image: SUBJECT_IMAGES.science,
    title: {
      en: 'How Plants Move Water & Nutrients',
      hi: 'पौधे पानी और पोषक तत्व कैसे पहुँचाते हैं',
    },
    summary: {
      en: 'Explore xylem vessels, phloem food pathways, and why soil pH shapes how well roots absorb minerals.',
      hi: 'जाइलम और फ्लोएम वाहिकाओं को समझें और जानें कि मिट्टी का pH जड़ों के पोषण को कैसे प्रभावित करता है।',
    },
    objective: {
      en: 'Distinguish between xylem and phloem transport and identify healthy soil pH ranges.',
      hi: 'जाइलम और फ्लोएम के कार्य में अंतर बताएं और स्वस्थ मिट्टी का pH स्तर पहचानें।',
    },
    interactiveWidget: 'soil-ph',
    steps: [
      {
        heading: { en: '1. Xylem Moves Water Upward', hi: '1. जाइलम पानी को ऊपर ले जाता है' },
        body: {
          en: 'Xylem acts like tiny vertical pipes carrying water and dissolved minerals from the roots up through the stem to every leaf.',
          hi: 'जाइलम पतली नलियों की तरह काम करता है जो जड़ों से पानी और घुले हुए खनिज तने के माध्यम से हर पत्ती तक पहुँचाता है।',
        },
        keyTerm: {
          en: 'Xylem',
          hi: 'जाइलम (दारु)',
          meaning: {
            en: 'Plant tissue carrying water upward from roots.',
            hi: 'जड़ों से ऊपर की ओर पानी ले जाने वाला ऊतक।',
          },
        },
      },
      {
        heading: { en: '2. Phloem Distributes Food', hi: '2. फ्लोएम भोजन बाँटता है' },
        body: {
          en: 'After leaves make sugars during photosynthesis, phloem transports that energy both upward to buds and downward to roots and fruits.',
          hi: 'प्रकाश संश्लेषण के बाद पत्तियों में बना भोजन फ्लोएम द्वारा ऊपर कलियों और नीचे जड़ों व फलों तक पहुँचाया जाता है।',
        },
        example: {
          en: 'Most food crops absorb nutrients best when soil pH stays near 6.0 to 7.0 (slightly acidic to neutral).',
          hi: 'अधिकांश फसलें 6.0 से 7.0 pH वाली मिट्टी (हल्की अम्लीय से उदासीन) में पोषक तत्व सबसे अच्छी तरह सोखती हैं।',
        },
      },
    ],
    quiz: [
      {
        id: 'sp-1',
        prompt: {
          en: 'Which plant tissue carries water and minerals from roots to leaves?',
          hi: 'कौन सा पादप ऊतक जड़ों से पत्तियों तक पानी और खनिज ले जाता है?',
        },
        options: [
          { en: 'Phloem', hi: 'फ्लोएम' },
          { en: 'Xylem', hi: 'जाइलम' },
          { en: 'Epidermis', hi: 'एपिडर्मिस' },
          { en: 'Stomata', hi: 'रंध्र (स्टोमेटा)' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Xylem carries water and minerals upward; phloem distributes sugars produced in the leaves.',
          hi: 'जाइलम पानी और खनिज ऊपर ले जाता है; फ्लोएम पत्तियों में बने भोजन को बाँटता है।',
        },
      },
      {
        id: 'sp-2',
        prompt: {
          en: 'What soil pH range is neutral and ideal for most vegetables?',
          hi: 'कौन सा मिट्टी pH स्तर उदासीन और अधिकांश सब्ज़ियों के लिए उपयुक्त है?',
        },
        options: [
          { en: '3.0 to 4.0', hi: '3.0 से 4.0' },
          { en: '6.0 to 7.0', hi: '6.0 से 7.0' },
          { en: '9.5 to 10.5', hi: '9.5 से 10.5' },
          { en: '1.5 to 2.5', hi: '1.5 से 2.5' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'pH 7.0 is neutral. Between 6.0 and 7.0, essential minerals stay dissolved and accessible to roots.',
          hi: 'pH 7.0 उदासीन होता है। 6.0 से 7.0 के बीच मुख्य पोषक तत्व आसानी से जड़ों को मिलते हैं।',
        },
      },
    ],
  },
  {
    id: 'sci-solar-electricity',
    subject: 'science',
    grade: '9-10',
    durationMin: 13,
    sizeKB: 14,
    image: SUBJECT_IMAGES.science,
    title: {
      en: 'Electricity Basics & Solar Panels',
      hi: 'बिजली की मूल बातें और सोलर पैनल',
    },
    summary: {
      en: 'Learn voltage, current, and watt-hour power calculations to size household lamps and phone chargers safely.',
      hi: 'घरेलू बल्ब और फ़ोन चार्जर के लिए वोल्टेज, करंट और वॉट-ऑवर की सुरक्षित गणना करना सीखें।',
    },
    objective: {
      en: 'Calculate power (Watts = Volts × Amps) and understand safe wiring practices.',
      hi: 'शक्ति (वॉट = वोल्ट × एम्पियर) निकालें और सुरक्षित वायरिंग के नियम जानें।',
    },
    steps: [
      {
        heading: { en: '1. Watts Measure Energy Speed', hi: '1. वॉट से ऊर्जा की गति मापते हैं' },
        body: {
          en: 'An LED bulb uses around 9 Watts while an old filament bulb uses 60 Watts for similar brightness—saving over 80% battery power.',
          hi: 'एक LED बल्ब लगभग 9 वॉट लेता है जबकि पुराना बल्ब उतनी ही रोशनी के लिए 60 वॉट लेता है—जिससे 80% से अधिक बैटरी बचती है।',
        },
        example: {
          en: 'Running a 9 W LED bulb for 5 hours uses 9 × 5 = 45 Watt-hours (Wh).',
          hi: '9 W का LED बल्ब 5 घंटे चलाने पर 9 × 5 = 45 वॉट-ऑवर (Wh) ऊर्जा लगती है।',
        },
      },
      {
        heading: { en: '2. Keeping Solar Batteries Healthy', hi: '2. सोलर बैटरी की सही देखभाल' },
        body: {
          en: 'Angle solar panels toward direct midday sun, wipe off dust weekly, and never connect mismatched bare wires directly to battery terminals.',
          hi: 'सोलर पैनल को दोपहर की सीधी धूप की ओर रखें, हर सप्ताह धूल साफ़ करें और नंगे तारों को बैटरी टर्मिनल से सीधे न जोड़ें।',
        },
      },
    ],
    quiz: [
      {
        id: 'ss-1',
        prompt: {
          en: 'How many Watt-hours does a 10 W lamp use in 4 hours?',
          hi: '10 वॉट का बल्ब 4 घंटे में कितने वॉट-ऑवर ऊर्जा खर्च करेगा?',
        },
        options: [
          { en: '14 Wh', hi: '14 Wh' },
          { en: '40 Wh', hi: '40 Wh' },
          { en: '25 Wh', hi: '25 Wh' },
          { en: '4 Wh', hi: '4 Wh' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Energy (Wh) = Power (W) × Time (hours) = 10 × 4 = 40 Wh.',
          hi: 'ऊर्जा (Wh) = शक्ति (W) × समय (घंटे) = 10 × 4 = 40 Wh।',
        },
      },
    ],
  },
  {
    id: 'sci-clean-water',
    subject: 'science',
    grade: '6-8',
    durationMin: 10,
    sizeKB: 13,
    image: SUBJECT_IMAGES.science,
    title: {
      en: 'Water Filtration & Safe Drinking Habits',
      hi: 'जल शुद्धिकरण और सुरक्षित पेयजल',
    },
    summary: {
      en: 'Understand how sand-gravel-charcoal filtration works alongside boiling and solar disinfection.',
      hi: 'समझें कि रेत-बजरी-कोयला फ़िल्टर, पानी उबालने और सौर शुद्धिकरण की प्रक्रिया कैसे काम करती है।',
    },
    objective: {
      en: 'Explain the role of each physical filter layer and why boiling kills invisible microbes.',
      hi: 'फ़िल्टर की हर परत का कार्य बताएँ और समझें कि उबालने से कीटाणु क्यों नष्ट होते हैं।',
    },
    steps: [
      {
        heading: { en: '1. Physical Layers Trap Dirt', hi: '1. परतें गंदगी को रोकती हैं' },
        body: {
          en: 'Coarse gravel stops leaves and pebbles, fine sand catches mud particles, and clean charcoal reduces bad odor and taste.',
          hi: 'मोटी बजरी पत्तियों व कंकड़ों को रोकती है, महीन रेत मिट्टी को छानती है और साफ कोयला गंध व स्वाद सुधारता है।',
        },
      },
      {
        heading: { en: '2. Filtration Is Not Disinfection', hi: '2. छानना ही कीटाणुनाशन नहीं है' },
        body: {
          en: 'Even clear filtered water can contain invisible bacteria. Bring drinking water to a rolling boil for 1 full minute before storing in a covered vessel.',
          hi: 'साफ दिखने वाले छने पानी में भी सूक्ष्म कीटाणु हो सकते हैं। पीने के पानी को ढके बर्तन में रखने से पहले 1 मिनट अच्छी तरह उबालें।',
        },
      },
    ],
    quiz: [
      {
        id: 'sw-1',
        prompt: {
          en: 'Which step reliably kills bacteria remaining in clear filtered water?',
          hi: 'साफ़ छने हुए पानी में बचे कीटाणुओं को कौन सा कदम सुरक्षित रूप से मारता है?',
        },
        options: [
          { en: 'Stirring with a stick', hi: 'डंडी से हिलाना' },
          { en: 'Adding coarse pebbles', hi: 'मोटी बजरी डालना' },
          { en: 'Rolling boil for at least 1 minute', hi: 'कम से कम 1 मिनट उबालना' },
          { en: 'Leaving uncovered overnight', hi: 'रात भर खुला छोड़ना' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Filtering removes visible dirt, while boiling destroys invisible bacteria and viruses.',
          hi: 'छानने से केवल मिट्टी निकलती है, जबकि उबालने से सूक्ष्म कीटाणु नष्ट होते हैं।',
        },
      },
    ],
  },
  {
    id: 'agri-savings-interest',
    subject: 'agriculture',
    grade: '9-10',
    durationMin: 14,
    sizeKB: 17,
    image: SUBJECT_IMAGES.agriculture,
    title: {
      en: 'Simple vs. Compound Interest on Loans',
      hi: 'ऋण पर साधारण और चक्रवृद्धि ब्याज',
    },
    summary: {
      en: 'Compare bank rates, cooperative credit, and informal loans using clear side-by-side interest calculations.',
      hi: 'बैंक, सहकारी समिति और निजी ऋण की ब्याज दरों की तुलना सरल गणना से करना सीखें।',
    },
    objective: {
      en: 'Compute total repayment under simple and compound interest before signing any agreement.',
      hi: 'किसी भी ऋण से पहले साधारण और चक्रवृद्धि ब्याज के अनुसार कुल देय राशि निकालें।',
    },
    interactiveWidget: 'crop-interest',
    steps: [
      {
        heading: { en: '1. Simple Interest Formula', hi: '1. साधारण ब्याज का सूत्र' },
        body: {
          en: 'Simple interest is charged only on the original principal amount: Interest = (P × R × T) ÷ 100.',
          hi: 'साधारण ब्याज केवल मूलधन पर लगता है: ब्याज = (मूलधन × दर × समय) ÷ 100।',
        },
        example: {
          en: 'On ₹10,000 at 8% per year for 2 years: (10000 × 8 × 2) ÷ 100 = ₹1,600 interest.',
          hi: '₹10,000 पर 8% वार्षिक दर से 2 वर्ष का ब्याज: (10000 × 8 × 2) ÷ 100 = ₹1,600।',
        },
      },
      {
        heading: { en: '2. Watch Out for Monthly Rates', hi: '2. मासिक ब्याज दर से सावधान रहें' },
        body: {
          en: 'A rate of "2% per month" actually equals 24% per year before compounding—much higher than a typical 7–9% annual bank crop loan.',
          hi: '"2% मासिक" दर वास्तव में 24% वार्षिक के बराबर होती है—जो सामान्य 7–9% वार्षिक बैंक ऋण से कहीं अधिक है।',
        },
      },
    ],
    quiz: [
      {
        id: 'ai-1',
        prompt: {
          en: 'What is the equivalent yearly rate of a loan charging 2% simple interest per month?',
          hi: 'यदि किसी ऋण पर 2% मासिक साधारण ब्याज लगे, तो वार्षिक दर क्या होगी?',
        },
        options: [
          { en: '12%', hi: '12%' },
          { en: '18%', hi: '18%' },
          { en: '24%', hi: '24%' },
          { en: '20%', hi: '20%' },
        ],
        correctIndex: 2,
        explanation: {
          en: '2% × 12 months = 24% per year.',
          hi: '2% × 12 महीने = 24% वार्षिक।',
        },
      },
    ],
  },
  {
    id: 'agri-drip-irrigation',
    subject: 'agriculture',
    grade: '6-8',
    durationMin: 11,
    sizeKB: 15,
    image: SUBJECT_IMAGES.agriculture,
    title: {
      en: 'Water-Saving Drip Irrigation & Mulching',
      hi: 'जल बचत के लिए ड्रिप सिंचाई और मल्चिंग',
    },
    summary: {
      en: 'Learn how placing water directly near plant roots cuts evaporation loss and improves harvest consistency.',
      hi: 'जानें कि जड़ों के पास सीधे पानी देने और मिट्टी ढकने से पानी की बचत और पैदावार कैसे बढ़ती है।',
    },
    objective: {
      en: 'Identify practical ways to lower water waste in dry seasons using mulching and drip lines.',
      hi: 'सूखे मौसम में मल्चिंग और ड्रिप पाइप से पानी बचाने के व्यावहारिक तरीके पहचानें।',
    },
    steps: [
      {
        heading: { en: '1. Why Direct Root Watering Saves Water', hi: '1. जड़ों में सीधा पानी क्यों बेहतर है' },
        body: {
          en: 'Open flood irrigation loses water to evaporation and weeds. Drip tubes deliver steady drops right to the root zone, saving up to 40–60% water.',
          hi: 'खुली सिंचाई में पानी धूप से उड़ जाता है और खरपतवार में बँटता है। ड्रिप पाइप सीधे जड़ों को पानी देता है, जिससे 40–60% पानी बचता है।',
        },
      },
      {
        heading: { en: '2. Natural Mulching', hi: '2. प्राकृतिक मल्चिंग (पलवार)' },
        body: {
          en: 'Covering soil around crops with dry straw or fallen leaves keeps moisture locked in longer and suppresses weed growth without extra cost.',
          hi: 'फसल के आसपास की मिट्टी को सूखे पुआल या पत्तियों से ढकने से नमी लंबे समय तक रहती है और खरपतवार कम उगती है।',
        },
      },
    ],
    quiz: [
      {
        id: 'ad-1',
        prompt: {
          en: 'What is the main benefit of placing dry straw mulch around young crops?',
          hi: 'नए पौधों के पास सूखा पुआल (मल्च) बिछाने का मुख्य लाभ क्या है?',
        },
        options: [
          { en: 'Increases water evaporation', hi: 'वाष्पीकरण बढ़ाता है' },
          { en: 'Holds soil moisture and slows weeds', hi: 'नमी बचाता है और खरपतवार रोकता है' },
          { en: 'Attracts deep flooding', hi: 'खेत में बाढ़ लाता है' },
          { en: 'Blocks root oxygen completely', hi: 'जड़ों की हवा बंद करता है' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Mulch shades the soil surface, reduces evaporation, and prevents weeds from receiving sunlight.',
          hi: 'मल्च मिट्टी को छाया देकर नमी बचाता है और खरपतवार को बढ़ने से रोकता है।',
        },
      },
    ],
  },
  {
    id: 'digital-safe-payments',
    subject: 'digital',
    grade: '9-10',
    durationMin: 10,
    sizeKB: 15,
    image: SUBJECT_IMAGES.digital,
    title: {
      en: 'Safe Online Payments & Scam Prevention',
      hi: 'सुरक्षित ऑनलाइन भुगतान और ठगी से बचाव',
    },
    summary: {
      en: 'Recognize fake OTP calls, phishing links, and PIN rules so your family stays safe when using mobile banking.',
      hi: 'फर्जी OTP कॉल, धोखाधड़ी लिंक और PIN नियमों को पहचानें ताकि डिजिटल भुगतान सुरक्षित रहे।',
    },
    objective: {
      en: 'Apply three golden safety rules: never share an OTP, never enter a PIN to receive money, and verify caller identity.',
      hi: 'तीन ज़रूरी नियम लागू करें: OTP कभी साझा न करें, पैसा पाने के लिए PIN न डालें और कॉल करने वाले की पुष्टि करें।',
    },
    steps: [
      {
        heading: { en: '1. Receiving Money Never Needs Your PIN', hi: '1. पैसे प्राप्त करने के लिए PIN नहीं लगता' },
        body: {
          en: 'You only type your UPI PIN or password when money is LEAVING your account. Anyone asking you to enter a PIN to "claim a prize or refund" is attempting fraud.',
          hi: 'UPI PIN या पासवर्ड केवल तब डालना होता है जब आपके खाते से पैसा बाहर जा रहा हो। इनाम या रिफंड के नाम पर PIN माँगना ठगी है।',
        },
      },
      {
        heading: { en: '2. Protect Your OTP Like a House Key', hi: '2. OTP को घर की चाबी की तरह सुरक्षित रखें' },
        body: {
          en: 'Banks and scholarship offices never call to ask for your 4- or 6-digit One-Time Password. End the call calmly and check the official app directly.',
          hi: 'बैंक या छात्रवृत्ति कार्यालय कभी फ़ोन पर आपका OTP नहीं माँगते। शांत होकर कॉल काटें और सीधे आधिकारिक ऐप में जाँचें।',
        },
      },
    ],
    quiz: [
      {
        id: 'ds-1',
        prompt: {
          en: 'A caller claims you won a scholarship refund and asks you to enter your UPI PIN to receive it. What should you do?',
          hi: 'कोई कॉलर कहता है कि आपको रिफंड मिला है और पैसे लेने के लिए UPI PIN डालने को कहता है। आपको क्या करना चाहिए?',
        },
        options: [
          { en: 'Enter the PIN quickly', hi: 'जल्दी PIN डाल दें' },
          { en: 'Share the OTP first', hi: 'पहले OTP बता दें' },
          { en: 'Hang up immediately without sharing any code', hi: 'कोई कोड बताए बिना तुरंत कॉल काट दें' },
          { en: 'Forward the link to friends', hi: 'लिंक दोस्तों को भेजें' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Receiving money never requires entering your UPI PIN or reading out an OTP.',
          hi: 'पैसे प्राप्त करने के लिए कभी भी UPI PIN डालने या OTP बताने की आवश्यकता नहीं होती।',
        },
      },
    ],
  },
  {
    id: 'digital-files-documents',
    subject: 'digital',
    grade: '6-8',
    durationMin: 12,
    sizeKB: 14,
    image: SUBJECT_IMAGES.digital,
    title: {
      en: 'Organizing Files, Forms & Study Notes',
      hi: 'फ़ाइलें, फ़ॉर्म और नोट्स व्यवस्थित रखना',
    },
    summary: {
      en: 'Create clear folders, save lightweight PDFs, and back up important school documents carefully.',
      hi: 'साफ़ फ़ोल्डर बनाना, हल्की PDF सहेजना और ज़रूरी स्कूली दस्तावेज़ सुरक्षित रखना सीखें।',
    },
    objective: {
      en: 'Name files clearly with dates and choose low-size formats for reliable uploads on weak networks.',
      hi: 'तारीख़ के साथ सही फ़ाइल नाम रखें और कम नेटवर्क में अपलोड के लिए हल्के फ़ॉर्मेट चुनें।',
    },
    steps: [
      {
        heading: { en: '1. Clear File Naming Habits', hi: '1. साफ़ फ़ाइल नाम रखने की आदत' },
        body: {
          en: 'Instead of naming a document "scan1.pdf", write "Asha_Marksheet_2026.pdf". This makes scholarship and admission uploads fast and error-free.',
          hi: '"scan1.pdf" लिखने के बजाय "Asha_Marksheet_2026.pdf" लिखें। इससे छात्रवृत्ति और प्रवेश फ़ॉर्म भरना आसान और सुरक्षित होता है।',
        },
      },
      {
        heading: { en: '2. Saving Bandwidth with Compact PDFs', hi: '2. कम डेटा में हल्की PDF भेजना' },
        body: {
          en: 'Photographs taken on phones are often 4–6 MB each. Scanning into a black-and-white document PDF shrinks the size under 300 KB so it uploads smoothly on 3G.',
          hi: 'फ़ोन से खींची फ़ोटो अक्सर 4–6 MB की होती है। उसे ब्लैक-एंड-व्हाइट PDF में स्कैन करने पर आकार 300 KB से कम हो जाता है और वह धीमे नेटवर्क पर भी अपलोड हो जाती है।',
        },
      },
    ],
    quiz: [
      {
        id: 'df-1',
        prompt: {
          en: 'Which file name is easiest to recognize during a scholarship application?',
          hi: 'छात्रवृत्ति आवेदन के समय कौन सा फ़ाइल नाम सबसे आसानी से पहचाना जाएगा?',
        },
        options: [
          { en: 'IMG_0492.jpg', hi: 'IMG_0492.jpg' },
          { en: 'newfile2.pdf', hi: 'newfile2.pdf' },
          { en: 'Rohan_Class10_Certificate_2026.pdf', hi: 'Rohan_Class10_Certificate_2026.pdf' },
          { en: 'doc_final_final.pdf', hi: 'doc_final_final.pdf' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Including student name, document type, and year prevents uploading the wrong file.',
          hi: 'नाम, दस्तावेज़ प्रकार और वर्ष लिखने से ग़लत फ़ाइल अपलोड होने की संभावना नहीं रहती।',
        },
      },
    ],
  },
  {
    id: 'eng-formal-letter',
    subject: 'english',
    grade: '9-10',
    durationMin: 12,
    sizeKB: 16,
    image: SUBJECT_IMAGES.english,
    title: {
      en: 'Writing a Clear Formal Application',
      hi: 'स्पष्ट औपचारिक आवेदन पत्र लिखना',
    },
    summary: {
      en: 'Structure respectful, concise leave requests, certificate applications, and scholarship inquiries in English.',
      hi: 'अंग्रेज़ी में अवकाश, प्रमाण-पत्र और छात्रवृत्ति के लिए स्पष्ट और संक्षिप्त आवेदन पत्र लिखना सीखें।',
    },
    objective: {
      en: 'Write the five essential parts of a formal letter with polite, direct sentences.',
      hi: 'औपचारिक पत्र के पाँच मुख्य भागों को विनम्र और सरल वाक्यों में लिखें।',
    },
    steps: [
      {
        heading: { en: '1. Five Simple Parts', hi: '1. पत्र के पाँच सरल भाग' },
        body: {
          en: 'Every strong application includes: (1) Recipient & Date, (2) Short Subject line, (3) Respectful greeting, (4) One clear paragraph explaining your request, and (5) Closing with your full name and class.',
          hi: 'हर अच्छे आवेदन में होते हैं: (1) प्राप्तकर्ता और दिनांक, (2) संक्षिप्त विषय, (3) आदरणीय संबोधन, (4) अनुरोध का स्पष्ट अनुच्छेद, और (5) नाम व कक्षा के साथ समापन।',
        },
        example: {
          en: 'Subject: Request for Bonafide Certificate. "I am a student of Class 10-A. Kindly issue my bonafide certificate for my district scholarship application."',
          hi: 'Subject: Request for Bonafide Certificate. सरल और सीधा कारण एक से दो वाक्यों में लिखें।',
        },
      },
    ],
    quiz: [
      {
        id: 'ef-1',
        prompt: {
          en: 'Which closing fits a formal letter to your school principal?',
          hi: 'प्रधानाचार्य को लिखे औपचारिक पत्र के अंत में कौन सा वाक्य सबसे उपयुक्त है?',
        },
        options: [
          { en: 'See you soon,', hi: 'See you soon,' },
          { en: 'Yours sincerely,', hi: 'Yours sincerely,' },
          { en: 'Bye for now,', hi: 'Bye for now,' },
          { en: 'Hey thanks,', hi: 'Hey thanks,' },
        ],
        correctIndex: 1,
        explanation: {
          en: '"Yours sincerely," is polite, standard, and clear for formal school correspondence.',
          hi: 'औपचारिक स्कूली पत्रों के लिए "Yours sincerely," विनम्र और मानक समापन है।',
        },
      },
    ],
  },
  {
    id: 'eng-spoken-confidence',
    subject: 'english',
    grade: '6-8',
    durationMin: 10,
    sizeKB: 15,
    image: SUBJECT_IMAGES.english,
    title: {
      en: 'Everyday Spoken English Phrases',
      hi: 'दैनिक बातचीत के सरल अंग्रेज़ी वाक्य',
    },
    summary: {
      en: 'Practice introducing yourself, asking directions, and speaking politely during interviews or group visits.',
      hi: 'अपना परिचय देना, रास्ता पूछना और साक्षात्कार या समूह चर्चा में विनम्रता से बोलना सीखें।',
    },
    objective: {
      en: 'Use short, natural sentences aloud with the built-in Read Aloud tool for pronunciation practice.',
      hi: 'उच्चारण अभ्यास के लिए इन छोटे वाक्यों को ऑडियो टूल के साथ बोलकर दोहराएँ।',
    },
    steps: [
      {
        heading: { en: '1. Introducing Yourself Clearly', hi: '1. अपना स्पष्ट परिचय देना' },
        body: {
          en: 'Keep it calm and simple: "Good morning. My name is Kiran. I study in Class 8 at Greenfield Village School. I enjoy mathematics and science."',
          hi: 'शांत और सरल रखें: "Good morning. My name is Kiran. I study in Class 8. I enjoy mathematics and science."',
        },
      },
      {
        heading: { en: '2. Asking for Help Politely', hi: '2. विनम्रता से मदद माँगना' },
        body: {
          en: 'Use "Could you please repeat that slowly?" whenever you miss a word. Clear listeners always respect honest questions.',
          hi: 'जब कोई शब्द समझ न आए तो कहें: "Could you please repeat that slowly?"। स्पष्ट प्रश्न पूछना अच्छे विद्यार्थी की पहचान है।',
        },
      },
    ],
    quiz: [
      {
        id: 'es-1',
        prompt: {
          en: 'What is the politest way to ask a teacher to explain a point again?',
          hi: 'शिक्षक से किसी विषय को दोबारा समझाने के लिए सबसे विनम्र वाक्य कौन सा है?',
        },
        options: [
          { en: 'Speak louder!', hi: 'ज़ोर से बोलो!' },
          { en: 'I did not hear.', hi: 'मैंने नहीं सुना।' },
          { en: 'Could you please explain that again?', hi: 'Could you please explain that again?' },
          { en: 'Repeat it now.', hi: 'अभी दोहराओ।' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Using "Could you please..." keeps the conversation polite and clear.',
          hi: '"Could you please..." का प्रयोग बातचीत को विनम्र और सम्मानजनक बनाता है।',
        },
      },
    ],
  },
];

export const STARTER_PACK_IDS = LESSONS.slice(0, 5).map((l) => l.id);
