// Product text and specifications. Every pair is ["English", "Arabic"].
// A table is { title, head (optional), rows, note (optional) }.
window.PRODUCTS = [
  {
    id: "rice", img: "rice",
    name: ["Rice", "الأرز"], short: ["Egyptian and Myanmar origin", "منشأ مصري وميانماري"],
    text: ["Egyptian white rice in fine and broad grain, and premium milled long grain rice from Myanmar.", "أرز مصري أبيض رفيع وعريض الحبة، وأرز ميانماري طويل الحبة عالي الجودة."],
    tables: [
      { title: ["Egyptian white rice", "الأرز المصري الأبيض"], rows: [
        [["Crop", "المحصول"], "2026"],
        [["Grain", "نوع الحبة"], ["Fine or broad", "رفيعة أو عريضة"]],
        [["Broken rice", "نسبة الكسر"], ["3–4%, by variety", "3–4% حسب الصنف"]],
        [["Packing", "التعبئة"], ["1, 2, 5, 25 or 50 kg", "1 أو 2 أو 5 أو 25 أو 50 كجم"]]],
        note: ["Packing varies by grade and order.", "تختلف التعبئة حسب الصنف والطلب."] },
      { title: ["Myanmar long grain rice", "أرز ميانمار طويل الحبة"], rows: [
        [["Crop", "المحصول"], "2026"],
        [["Broken kernels", "الحبوب المكسورة"], ["3–5% max", "3–5% حد أقصى"]],
        [["Moisture", "الرطوبة"], ["14% max", "14% حد أقصى"]],
        [["Grain length", "طول الحبة"], ["7.5–8 mm", "7.5–8 مم"]],
        [["Grain width", "عرض الحبة"], ["2–2.5 mm", "2–2.5 مم"]],
        [["Damaged kernels", "الحبوب التالفة"], ["0.5% max", "0.5% حد أقصى"]],
        [["Yellow kernels", "الحبوب الصفراء"], ["0.5% max", "0.5% حد أقصى"]],
        [["Foreign matter", "الشوائب"], ["0.1% max", "0.1% حد أقصى"]],
        [["Milling", "الضرب والتلميع"], ["Premium milled, double polished, Sortex", "ضرب ممتاز، تلميع مزدوج، فرز سورتكس"]]] }
    ]
  },
  {
    id: "wheat-flour", img: "flour",
    name: ["Wheat and flour", "القمح والدقيق"], short: ["Grain and bakery flour", "حبوب القمح ودقيق المخابز"],
    text: ["Wheat grain, and flour for bakeries and food factories. The two are quoted separately, each with its own specification.", "حبوب القمح، ودقيق للمخابز والصناعات الغذائية. لكل منهما مواصفات وعرض سعر مستقل."],
    tables: [
      { title: ["Wheat flour", "دقيق القمح"], rows: [
        [["Protein", "البروتين"], "12.50%"], [["Gluten", "الجلوتين"], "28%"],
        [["Typical packing", "التعبئة المعتادة"], ["50 kg bags", "أجولة 50 كجم"]]] },
      { title: ["Wheat grain", "حبوب القمح"], rows: [
        [["Protein grades", "درجات البروتين"], ["11.5% and 12.5%", "11.5% و12.5%"]]] }
    ]
  },
  {
    id: "sugar", img: "sugar",
    name: ["Sugar", "السكر"], short: ["Refined white, ICUMSA 45", "أبيض مكرر، إيكومسا 45"],
    text: ["Egyptian refined white sugar for trade and food production.", "سكر أبيض مكرر مصري المنشأ للتوريد التجاري وقطاع الصناعات الغذائية."],
    tables: [
      { title: ["Refined white sugar", "السكر الأبيض المكرر"], rows: [
        [["Origin", "المنشأ"], ["Egypt", "مصر"]], [["Grade", "الدرجة"], "ICUMSA 45"],
        [["Packing", "التعبئة"], ["50 kg net bags", "أجولة 50 كجم صافي"]],
        [["Standard", "المواصفة المرجعية"], "ES 358-1/2023"],
        [["Shelf life", "الصلاحية"], ["3 years from production", "3 سنوات من تاريخ الإنتاج"]],
        [["Storage", "التخزين"], ["Dry place, away from sunlight", "مكان جاف بعيدًا عن أشعة الشمس"]]],
        note: ["Quantity, loading port and shipment schedule are agreed per order.", "تُحدد الكميات وميناء الشحن والبرنامج الزمني للتوريد بحسب كل طلب."] }
    ]
  },
  {
    id: "edible-oils", img: "oils",
    name: ["Edible oils", "الزيوت الغذائية"], short: ["Corn, soybean, sunflower and more", "ذرة وصويا وعباد شمس وغيرها"],
    text: ["Refined corn, soybean and sunflower oil. We also supply palm oil and olein, coconut oil and mixed edible oils.", "زيوت مكررة من الذرة والصويا وعباد الشمس. نورد أيضًا زيت النخيل والأولين وزيت جوز الهند والزيوت الغذائية المخلوطة."],
    tables: [
      { title: ["Refined oils", "الزيوت المكررة"],
        head: [["Parameter", "المعيار"], ["Corn", "الذرة"], ["Soybean", "الصويا"], ["Sunflower", "عباد الشمس"]],
        rows: [
          [["Red colour", "اللون الأحمر"], "1.0 ± 0.2", "0.8 ± 0.2", "0.8 ± 0.2"],
          [["Iodine value", "قيمة اليود"], "103–135", "124–139", "118–141"],
          [["Free fatty acids", "الأحماض الدهنية الحرة"], "≤ 0.1%", "≤ 0.1%", "≤ 0.1%"],
          [["Peroxide, meq/kg", "البيروكسيد، ملي مكافئ/كجم"], "≤ 1", "≤ 1", "≤ 1"],
          [["Cold test", "اختبار البرودة"], ["Negative", "سلبي"], ["Negative", "سلبي"], ["Negative", "سلبي"]]] },
      { title: ["Storage", "التخزين"], rows: [
        [["Conditions", "الظروف"], ["Ambient temperature, away from heat and air", "درجة حرارة المحيط مع تجنب التسخين المفرط والتهوية"]],
        [["Shelf life", "الصلاحية"], ["12 or 24 months in sealed drums, by grade", "12 أو 24 شهرًا للبراميل المغلقة بحسب الصنف"]]] }
    ]
  },
  {
    id: "palm-oil", img: "palm",
    name: ["Palm oil", "زيت النخيل"], short: ["Oil, olein and stearin in bulk", "زيت وأولين وستيارين بالجملة"],
    text: ["Refined palm oil, olein and stearin for industrial and commercial use, delivered in drums, flexitanks or tankers.", "زيت النخيل المكرر والأولين والستيارين للاستخدامات الصناعية والتجارية، في براميل أو فلكسي تانك أو صهاريج."],
    tables: [
      { title: ["Palm grades", "درجات النخيل"],
        head: [["Product", "المنتج"], ["Melting point", "درجة الانصهار"], ["Supply temperature", "حرارة التوريد"]],
        rows: [
          [["Palm oil", "زيت النخيل"], "38 ± 1°C", "50 ± 3°C"],
          [["Palm olein", "أولين النخيل"], "23 ± 1°C", "45 ± 3°C"],
          [["Palm stearin", "ستيارين النخيل"], "52 ± 1°C", "70 ± 5°C"]] },
      { title: ["Delivery", "التوريد"], rows: [
        [["Flexitank", "فلكسي تانك"], ["Palm olein, up to 20 tonnes each", "أولين النخيل، حتى 20 طنًا للخزان"]],
        [["Drums", "براميل"], ["Food grade, by product", "براميل غذائية وفق درجة المنتج"]],
        [["Bulk tanker", "صهاريج"], ["Where applicable", "عند الملاءمة"]]] }
    ]
  },
  {
    id: "urea", img: "urea",
    name: ["Urea 46%", "اليوريا 46%"], short: ["Granular and prilled fertilizer", "سماد محبب ومبرل"],
    text: ["Egyptian fertilizer-grade urea, granular or prilled, for agriculture and industry.", "يوريا مصرية المنشأ بدرجة الأسمدة، محببة أو مبرلة، للتوريد الزراعي والصناعي."],
    tables: [
      { title: ["Typical analysis", "التحليل الاسترشادي"],
        head: [["Parameter", "المعيار"], ["Granular", "محببة"], ["Prilled", "مبرلة"]],
        rows: [
          [["Total nitrogen", "النيتروجين الكلي"], "46.2%", "46.3%"],
          [["Biuret", "البيوريت"], "0.72%", "0.97%"],
          [["Moisture", "الرطوبة"], "0.28%", "0.20%"],
          [["Grain size", "حجم الحبيبات"], ["2–4.5 mm (96.5%)", "2–4.5 مم (96.5%)"], ["1–3.5 mm (98.0%)", "1–3.5 مم (98.0%)"]]],
        note: ["Final specification, packing and shipment terms are confirmed in the offer.", "تُعتمد المواصفات النهائية والتعبئة وشروط الشحن في العرض التجاري."] }
    ]
  },
  {
    id: "honey-coffee", img: "honey-coffee",
    name: ["Yemeni honey and coffee", "العسل والبن اليمني"], short: ["Sidr honey and coffee beans", "عسل سدر وبن يمني"],
    text: ["Natural Sidr honey and coffee from Yemen, for shops, gifting and specialty distributors.", "عسل سدر طبيعي وبن من اليمن، للتجزئة والهدايا والتوزيع المتخصص."],
    tables: [
      { title: ["What we supply", "ما نورده"], rows: [
        [["Sidr honey", "عسل السدر"], ["Natural, with or without honeycomb depending on the product", "طبيعي، مع خيار تقديم العسل بالشمع وفق الصنف المختار"]],
        [["Coffee", "البن"], ["By grade, processing and packing", "وفق الدرجة وطريقة التجهيز والتعبئة المطلوبة"]]],
        note: ["Grade, origin documents and packing are confirmed for each shipment.", "تُحدد درجة المنتج ووثائق المنشأ والتعبئة الخاصة بكل شحنة."] }
    ]
  },
  {
    id: "ghee-butter",
    name: ["Ghee and butter", "السمن والزبدة"], short: ["Retail, food service and bulk packs", "عبوات منزلية وللمطاعم وتجارية كبيرة"],
    text: ["Cooking fats for shops, restaurants and food manufacturers.", "دهون للطهي للمحلات والمطاعم ومصانع الأغذية."],
    tables: [
      { title: ["Range", "المجموعة"], rows: [
        [["Vegetable ghee", "السمن النباتي"], ["Retail and food-service packs", "عبوات منزلية وتجارية"]],
        [["Country-style ghee", "السمن البلدي"], ["Yellow or white", "أصفر أو أبيض وفق التركيبة"]],
        [["Animal and dairy ghee", "السمن الحيواني واللبني"], ["Subject to confirmed ingredients and specification", "تخضع لتأكيد المكونات ومواصفات المورد"]],
        [["Butter", "الزبدة"], ["Retail and bakery", "للتجزئة والمخابز"]]] }
    ]
  },
  {
    id: "shortening",
    name: ["Shortening", "الشورتنينج"], short: ["Baking, icing and frying", "للخبز والكريمة والقلي"],
    text: ["Bakery and industrial fats, chosen by melting point, texture and use.", "دهون للمخابز والصناعات الغذائية تُختار وفق درجة الانصهار والقوام والاستخدام."],
    tables: [
      { title: ["Grades", "الدرجات"],
        head: [["Grade", "الدرجة"], ["Melting point", "درجة الانصهار"], ["Used for", "الاستخدام"]],
        rows: [
          [["All-purpose", "متعدد الاستخدامات"], "38 / 40 / 42°C", ["Biscuits, cookies and tender baked goods", "البسكويت والكوكيز والمخبوزات الهشة"]],
          [["Hard", "صلب"], "48 / 50–54 / 57°C", ["Bouillon cubes, high-temperature processing", "مكعبات المرق والتصنيع عالي الحرارة"]],
          [["Icing", "للكريمة"], "41 / 45 / 46°C", ["Cream fillings, Swiss rolls, layer cakes", "كريمات الحشو والكيك متعدد الطبقات"]],
          [["Liquid frying", "سائل للقلي"], ["Semi-liquid", "شبه سائل"], ["Fries, doughnuts and snacks", "البطاطس والدونات والمقرمشات"]]] },
      { title: ["General and hard grades", "العام والصلب"], rows: [
        [["Free fatty acids", "الأحماض الدهنية الحرة"], ["0.08% max", "0.08% حد أقصى"]],
        [["Peroxide value", "رقم البيروكسيد"], ["1 meq/kg max", "1 ملي مكافئ/كجم حد أقصى"]],
        [["Typical packing", "التعبئة المعتادة"], ["25 kg cartons", "كراتين 25 كجم"]]] }
    ]
  },
  {
    id: "margarine",
    name: ["Margarine", "المارجرين"], short: ["Cake, bakery and puff pastry", "للكيك والمخابز والتوريق"],
    text: ["Grades for cakes, industrial dough and puff pastry lamination.", "درجات للكيك والعجن الصناعي وتوريق المعجنات."],
    tables: [
      { title: ["Grades", "الدرجات"],
        head: [["Grade", "الدرجة"], ["Melting point", "درجة الانصهار"], ["Packing", "التعبئة"]],
        rows: [
          [["General purpose", "متعدد الاستخدامات"], "41–43°C", ["1 or 10 kg", "1 أو 10 كجم"]],
          [["Bakery", "للمخابز"], "45–47°C", ["1 or 10 kg", "1 أو 10 كجم"]],
          [["Puff pastry", "للتوريق"], "44–46°C", ["1 or 10 kg", "1 أو 10 كجم"]]],
        note: ["Packing and shelf life depend on the grade and storage conditions.", "تختلف التعبئة ومدة الصلاحية بحسب الصنف وظروف التخزين."] }
    ]
  },
  {
    id: "confectionery-fats",
    name: ["Confectionery fats", "دهون الحلويات"], short: ["Fillings, coatings, moulding, spreads", "حشوات وتغطية وقوالب وكريمات للفرد"],
    text: ["Fats for confectionery, ice cream and chocolate-style spreads. We match the grade and solid-fat profile to your process.", "دهون للحلويات والآيس كريم والكريمات القابلة للفرد. تُختار الدرجة ونسبة الدهون الصلبة وفق متطلبات التصنيع."],
    tables: [
      { title: ["Range", "المجموعة"], rows: [
        [["Filling fats", "دهون الحشو"], ["Cream fillings and confectionery centres", "لحشوات الكريمة والحلويات"]],
        [["Coating fats", "دهون التغطية"], ["Coating and enrobing", "للتغطية وتغليف منتجات الحلويات"]],
        [["Moulding fats", "دهون القوالب"], ["Moulded confectionery", "لمنتجات الحلويات المصبوبة"]],
        [["Cocoa butter alternatives", "بدائل زبدة الكاكاو"], ["CBS, CBR and related grades", "CBS وCBR والدرجات ذات الصلة"]],
        [["Coconut oil", "زيت جوز الهند"], ["Selected ice cream and food uses", "لتطبيقات غذائية وآيس كريم محددة"]],
        [["Spread fats", "دهون الفرد"], ["Chocolate and confectionery spreads", "لمنتجات الشوكولاتة القابلة للفرد"]]] }
    ]
  }
];
