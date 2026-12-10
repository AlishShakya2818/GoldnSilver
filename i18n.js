/*
 * i18n.js — English / नेपाली switch for the public site.
 * Replaces visible text using the dictionary below (exact text match), including
 * text that other scripts add later. Original English is restored when you switch back.
 * Console helper: gnsI18n.missing() lists text that still has no Nepali translation.
 */
(() => {
  "use strict";
  const KEY = "gnsLang";
  const D = {
    "Home":"गृहपृष्ठ","Today's Rates":"आजको दर","Market Watch":"बजार अवलोकन","Challenge":"च्यालेन्ज",
    "Articles":"लेखहरू","Tools":"उपकरणहरू","RATES · NEPAL":"दर · नेपाल",
    "THE NEPAL PRECIOUS METALS JOURNAL":"नेपाल बहुमूल्य धातु पत्रिका","DAILY CHALLENGE":"दैनिक च्यालेन्ज",
    "Your daily question is ready.":"तपाईंको दैनिक प्रश्न तयार छ।","Go to today's quiz ↗":"आजको क्विजमा जानुहोस् ↗",
    "Sign in":"साइन इन","Signed in":"साइन इन गरिएको","Sign out":"साइन आउट","Explore Rates":"दरहरू हेर्नुहोस्",
    "Today's quiz is ready.":"आजको क्विज तयार छ।","NAVIGATION":"नेभिगेसन",
    "Gold N Silver Challenge":"गोल्ड एन सिल्भर च्यालेन्ज","Articles & Guides":"लेख तथा मार्गदर्शन",
    "Calculators":"क्याल्कुलेटरहरू","About":"हाम्रोबारे","Independent market information · Nepal":"स्वतन्त्र बजार जानकारी · नेपाल",
    "PRECIOUS METALS · NEPAL":"बहुमूल्य धातु · नेपाल","THE DAILY MARKET EDITION":"दैनिक बजार संस्करण",
    "Know the value.":"मूल्य चिन्नुहोस्।","Read between the lines.":"पङ्क्तिबीचको कुरा पढ्नुहोस्।",
    "View today's rates":"आजको दर हेर्नुहोस्","Read market stories":"बजारका कथा पढ्नुहोस्",
    "MARKET INFORMATION":"बजार जानकारी","FOR EVERYDAY DECISIONS":"दैनिक निर्णयका लागि","EDITION DATE":"संस्करण मिति",
    "GOLD · SILVER · MARKET INSIGHT":"सुन · चाँदी · बजार विश्लेषण","SCROLL TO EXPLORE ↓":"तल स्क्रोल गर्नुहोस् ↓",
    "THE NUMBERS TODAY":"आजका अङ्क","Today's":"आजको","rates":"दर","Daily Nepal rates":"दैनिक नेपाल दर",
    "Verified local rates":"प्रमाणित स्थानीय दर","Per tola · Nepalese Rupees":"प्रति तोला · नेपाली रुपैयाँ",
    "FINE GOLD · 24K":"शुद्ध सुन · 24K","Fine Gold":"शुद्ध सुन","Silver":"चाँदी","FINE SILVER":"शुद्ध चाँदी",
    "Not available":"उपलब्ध छैन","PER TOLA":"प्रति तोला","Awaiting verified source":"प्रमाणित स्रोतको प्रतीक्षामा",
    "Official Nepal market rate · NPR per tola":"नेपाल बजारको दर · रु प्रति तोला",
    "Waiting for today's published Nepal rate":"आजको प्रकाशित नेपाल दरको प्रतीक्षामा",
    "Today's rates are awaiting publication":"आजको दर प्रकाशनको प्रतीक्षामा छ",
    "Estimate from international prices":"अन्तर्राष्ट्रिय मूल्यबाट अनुमानित",
    "TRACK THE LOCAL MARKET":"स्थानीय बजार पछ्याउनुहोस्","Nepal market":"नेपाल बजार","trends":"प्रवृत्ति",
    "Historical local rates":"ऐतिहासिक स्थानीय दर","NPR per tola":"रु प्रति तोला","GOLD · NEPAL":"सुन · नेपाल",
    "Gold price history":"सुनको मूल्य इतिहास","SILVER · NEPAL":"चाँदी · नेपाल","Silver price history":"चाँदीको मूल्य इतिहास",
    "7D":"७ दिन","30D":"३० दिन","90D":"९० दिन","1Y":"१ वर्ष","A CLOSER LOOK":"नजिकबाट हेर्दा","Market":"बजार","watch":"अवलोकन",
    "INTERNATIONAL MARKET · TRADINGVIEW":"अन्तर्राष्ट्रिय बजार · TradingView",
    "International spot market · USD per troy ounce":"अन्तर्राष्ट्रिय हाजिर बजार · अमेरिकी डलर प्रति ट्रोय औंस",
    "INTERNATIONAL":"अन्तर्राष्ट्रिय","International Spot Prices":"अन्तर्राष्ट्रिय हाजिर मूल्य","Connecting...":"जडान हुँदैछ...",
    "Loading...":"लोड हुँदैछ...","Loading…":"लोड हुँदैछ…","Loading":"लोड हुँदैछ","Gold":"सुन",
    "USD / troy ounce":"अमेरिकी डलर / ट्रोय औंस","Waiting for price data":"मूल्य तथ्याङ्कको प्रतीक्षामा",
    "Open chart on TradingView":"TradingView मा चार्ट खोल्नुहोस्","NOT NEPAL RETAIL RATES":"नेपालको खुद्रा दर होइन",
    "REGIONAL OVERVIEW":"क्षेत्रीय अवलोकन","Across":"सम्पूर्ण","Nepal":"नेपाल","NATIONAL REFERENCE":"राष्ट्रिय सन्दर्भ",
    "Published Nepal rates":"प्रकाशित नेपाल दर","LEARN · PREDICT · EARN BADGES":"सिक्नुहोस् · अनुमान गर्नुहोस् · उपलब्धि चिह्न कमाउनुहोस्",
    "The Gold N Silver":"गोल्ड एन सिल्भर","Test your market knowledge":"आफ्नो बजार ज्ञान परीक्षण गर्नुहोस्",
    "One new challenge every day":"हरेक दिन एउटा नयाँ च्यालेन्ज","YOUR DAILY MARKET QUIZ":"तपाईंको दैनिक बजार क्विज",
    "How well do you know":"तपाईं कति जान्नुहुन्छ","gold and silver?":"सुन र चाँदीबारे?",
    "QUESTION OF THE DAY":"आजको प्रश्न","ONE QUESTION DAILY":"दैनिक एउटा प्रश्न","POINTS":"अङ्क","QUESTION 01":"प्रश्न ०१",
    "ONE QUESTION · FOUR CHOICES":"एउटा प्रश्न · चारवटा विकल्प","Loading today's question…":"आजको प्रश्न लोड हुँदैछ…",
    "Submit answer ↗":"उत्तर पेश गर्नुहोस् ↗","Submitting…":"पेश गर्दै…","Quit quiz":"क्विज छोड्नुहोस्",
    "GOLD N SILVER DAILY CHALLENGE":"गोल्ड एन सिल्भर दैनिक च्यालेन्ज","NO ENTRY FEE · JUST FOR FUN":"कुनै शुल्क छैन · केवल रमाइलोका लागि",
    "YOUR DAILY STREAK":"तपाईंको दैनिक निरन्तरता","days":"दिन","Play every day to keep your streak going.":"निरन्तरता कायम राख्न हरेक दिन खेल्नुहोस्।",
    "WHY PLAY?":"किन खेल्ने?","Build your knowledge":"आफ्नो ज्ञान बढाउनुहोस्","Learn useful facts about precious metals.":"बहुमूल्य धातुबारे उपयोगी कुरा सिक्नुहोस्।",
    "Collect achievements":"उपलब्धि जम्मा गर्नुहोस्","Unlock badges as you complete challenges.":"च्यालेन्ज पूरा गर्दै उपलब्धि चिह्न अनलक गर्नुहोस्।",
    "Keep your streak":"निरन्तरता कायम राख्नुहोस्","Create an account to save your progress.":"प्रगति सुरक्षित राख्न खाता बनाउनुहोस्।",
    "DON'T LOSE YOUR PROGRESS":"आफ्नो प्रगति नगुमाउनुहोस्","Your next challenge starts tomorrow.":"तपाईंको अर्को च्यालेन्ज भोलि सुरु हुन्छ।",
    "Create free account ↗":"निःशुल्क खाता बनाउनुहोस् ↗","THE MARKET CALL · NEPAL":"बजार अनुमान · नेपाल","Higher or":"बढ्छ कि","lower?":"घट्छ?",
    "LIVE NEPAL ROUNDS":"लाइभ नेपाल राउन्डहरू","NEPAL GOLD":"नेपाल सुन","Gold · NPR / tola":"सुन · रु / तोला",
    "Round opening rate":"राउन्ड सुरुको दर","Checking today's Nepal prediction round…":"आजको नेपाल अनुमान राउन्ड जाँच गर्दै…",
    "Where will the next published Nepal gold rate move?":"अर्को प्रकाशित नेपाल सुनको दर कता जान्छ?","Higher":"बढ्छ","Lower":"घट्छ",
    "Correct answer":"सही उत्तर","Not quite — 0 points this time":"ठीक भएन — यसपटक ० अङ्क"
  };
  Object.assign(D, {
    "01 / VALUE ESTIMATOR":"01 / मूल्य अनुमानक","02 / WEIGHT CONVERTER":"02 / तौल रूपान्तरक",
    "1 tola = 11.6638 grams.":"1 तोला = 11.6638 ग्राम।","A clearer view of":"अझ स्पष्ट दृष्टिकोण:",
    "A considered view of gold, silver and the market in Nepal.":"नेपालमा सुन, चाँदी र बजारबारे विचारपूर्ण दृष्टिकोण।",
    "ABOUT THIS JOURNAL":"यस पत्रिकाबारे","About us":"हाम्रोबारे","Achievements":"उपलब्धिहरू","All time":"सबै समय",
    "All topics":"सबै विषय","Answer 100 daily questions correctly":"100 दैनिक प्रश्नको सही उत्तर दिनुहोस्",
    "Approved market perspectives":"स्वीकृत बजार दृष्टिकोणहरू","At least 8 characters":"कम्तीमा 8 अक्षर",
    "Back to articles":"लेखहरूमा फर्कनुहोस्",
    "By creating an account, you agree to use the challenge for educational and entertainment purposes.":"खाता बनाउँदा तपाईं यो च्यालेन्ज शैक्षिक र मनोरञ्जनका उद्देश्यले मात्र प्रयोग गर्न सहमत हुनुहुन्छ।",
    "CHART EMBED: TRADINGVIEW · OANDA SYMBOL":"चार्ट: TradingView · OANDA सङ्केत","COMMUNITY NOTES":"समुदायका टिप्पणी",
    "Calculate estimate ↗":"अनुमान निकाल्नुहोस् ↗","Century Club":"शतक क्लब",
    "Choose gold price direction":"सुनको मूल्यको दिशा छान्नुहोस्","Choose international metal chart":"अन्तर्राष्ट्रिय धातु चार्ट छान्नुहोस्",
    "Choose silver price direction":"चाँदीको मूल्यको दिशा छान्नुहोस्",
    "City-wise Nepal rates are not available until a verified local source is connected.":"प्रमाणित स्थानीय स्रोत जोडिएसम्म सहरअनुसार नेपाल दर उपलब्ध छैन।",
    "City-wise Nepal rates will appear here after a verified local source is connected. We are not displaying estimated or invented city prices.":"प्रमाणित स्थानीय स्रोत जोडिएपछि सहरअनुसार नेपाल दर यहाँ देखिनेछ। हामी अनुमानित वा बनावटी सहरको मूल्य देखाउँदैनौं।",
    "Close":"बन्द गर्नुहोस्","Close account window":"खाता विन्डो बन्द गर्नुहोस्","Close navigation":"नेभिगेसन बन्द गर्नुहोस्",
    "Comments are reviewed by the site administrator before appearing publicly.":"टिप्पणीहरू सार्वजनिक हुनुअघि साइट प्रशासकले समीक्षा गर्छन्।",
    "Complete seven consecutive daily quizzes":"लगातार सात दिन दैनिक क्विज पूरा गर्नुहोस्",
    "Complete thirty consecutive daily quizzes":"लगातार तीस दिन दैनिक क्विज पूरा गर्नुहोस्",
    "Confirm password":"पासवर्ड पुष्टि गर्नुहोस्","Contact":"सम्पर्क",
    "Convert between the traditional tola measurement and grams.":"परम्परागत तोला र ग्रामबीच रूपान्तरण गर्नुहोस्।",
    "Convert weight ↗":"तौल रूपान्तरण गर्नुहोस् ↗",
    "Create a free account to save your streak, collect badges and track your quiz progress.":"आफ्नो निरन्तरता सुरक्षित राख्न, उपलब्धि चिह्न जम्मा गर्न र क्विज प्रगति हेर्न निःशुल्क खाता बनाउनुहोस्।",
    "Create account":"खाता बनाउनुहोस्","DEADLINE PASSED":"समय सकियो","Daily challenge":"दैनिक च्यालेन्ज",
    "Daily quiz notifications":"दैनिक क्विज सूचनाहरू","Daily quiz reminder":"दैनिक क्विज सम्झना","Disclaimer":"अस्वीकरण",
    "Dismiss reminder":"सम्झना हटाउनुहोस्","Display name":"प्रदर्शन नाम","END OF ARTICLE":"लेखको अन्त्य",
    "EST. NEPAL":"स्थापित · नेपाल","EXPLORE":"अन्वेषण गर्नुहोस्","Email address":"इमेल ठेगाना","Enter amount":"रकम राख्नुहोस्",
    "Enter weight":"तौल राख्नुहोस्","Enter your password again":"पासवर्ड फेरि राख्नुहोस्",
    "Estimate the metal value by weight and purity. Making charges and taxes are not included.":"तौल र शुद्धताका आधारमा धातुको मूल्य अनुमान गर्नुहोस्। बनाइ शुल्क र कर समावेश छैन।",
    "FACEBOOK UPDATE":"फेसबुक अपडेट","FROM OUR FACEBOOK PAGE":"हाम्रो फेसबुक पेजबाट"
  });
  const MON = { jan:"जनवरी", feb:"फेब्रुअरी", mar:"मार्च", apr:"अप्रिल", may:"मे", jun:"जुन",
    jul:"जुलाई", aug:"अगस्ट", sep:"सेप्टेम्बर", oct:"अक्टोबर", nov:"नोभेम्बर", dec:"डिसेम्बर" };
  const mon = (w) => MON[w.slice(0, 3).toLowerCase()] || w;

  Object.assign(D, {
    "Filter articles by category":"श्रेणी अनुसार लेख छान्नुहोस्","Forgot password?":"पासवर्ड बिर्सनुभयो?","From":"बाट",
    "GLOBAL MARKET":"विश्व बजार","GOLD N SILVER":"गोल्ड एन सिल्भर","GOLD N SILVER EDITORIAL":"गोल्ड एन सिल्भर सम्पादकीय",
    "GOLD N SILVER RATES":"गोल्ड एन सिल्भर रेट्स","GOLD N SILVER RATES · MEMBERS":"गोल्ड एन सिल्भर रेट्स · सदस्य",
    "GOLD N SILVER RATES · NEPAL":"गोल्ड एन सिल्भर रेट्स · नेपाल","GOLD · XAU/USD":"सुन · XAU/USD","Gold & silver":"सुन र चाँदी",
    "Gold N Silver Rates":"गोल्ड एन सिल्भर रेट्स","Gold N Silver Rates home":"गोल्ड एन सिल्भर रेट्स गृहपृष्ठ",
    "Gold N Silver Rates is a place for daily rate information, useful explanations and market-related reading for people interested in gold and silver in Nepal.":"गोल्ड एन सिल्भर रेट्स नेपालमा सुन र चाँदीमा रुचि राख्नेहरूका लागि दैनिक दर जानकारी, उपयोगी व्याख्या र बजारसम्बन्धी पठन सामग्रीको स्थान हो।",
    "Gold and silver rates, market movements and informed perspectives from Nepal. Follow the numbers, understand the trends and stay up to date with the precious metals market.":"नेपालबाट सुन र चाँदीको दर, बजारको चाल र जानकारीमूलक दृष्टिकोण। अङ्कहरू पछ्याउनुहोस्, प्रवृत्ति बुझ्नुहोस् र बहुमूल्य धातुको बजारसँग अद्यावधिक रहनुहोस्।",
    "Gold chart period":"सुनको चार्ट अवधि","Gold spot / US Dollar":"सुन हाजिर / अमेरिकी डलर","Gram":"ग्राम","grams":"ग्राम","Guides":"मार्गदर्शन",
    "Historical gold prices will appear as genuine daily records accumulate.":"वास्तविक दैनिक अभिलेख जम्मा भएपछि सुनको ऐतिहासिक मूल्य यहाँ देखिनेछ।",
    "Historical silver prices will appear as genuine daily records accumulate.":"वास्तविक दैनिक अभिलेख जम्मा भएपछि चाँदीको ऐतिहासिक मूल्य यहाँ देखिनेछ।",
    "INFORMATION":"जानकारी","INFORMATIONAL CONTENT · VERIFY RATES BEFORE PURCHASE":"जानकारीमूलक सामग्री · किन्नुअघि दर प्रमाणित गर्नुहोस्",
    "Image attached to a Gold N Silver Rates Facebook update":"गोल्ड एन सिल्भर रेट्स फेसबुक अपडेटसँग जोडिएको तस्बिर",
    "International spot-market":"अन्तर्राष्ट्रिय हाजिर बजार",
    "International spot-market reference prices, not official Nepal retail gold or silver rates. Data provided by":"अन्तर्राष्ट्रिय हाजिर बजारका सन्दर्भ मूल्य, नेपालको आधिकारिक खुद्रा सुन वा चाँदीको दर होइन। तथ्याङ्क उपलब्ध गराउने:",
    "Journal":"पत्रिका","LIVE RANKINGS":"लाइभ श्रेणीक्रम","LOCKED":"बन्द","Latest":"पछिल्लो","Leaderboard":"लिडरबोर्ड",
    "Loading Nepal gold prediction round…":"नेपाल सुन अनुमान राउन्ड लोड हुँदैछ…","Loading Nepal silver prediction round…":"नेपाल चाँदी अनुमान राउन्ड लोड हुँदैछ…",
    "Loading approved comments…":"स्वीकृत टिप्पणी लोड हुँदैछ…","Loading live rankings…":"लाइभ श्रेणीक्रम लोड हुँदैछ…",
    "Loading published stories…":"प्रकाशित कथा लोड हुँदैछ…","Loading round…":"राउन्ड लोड हुँदैछ…",
    "Loading the international TradingView chart…":"अन्तर्राष्ट्रिय TradingView चार्ट लोड हुँदैछ…","Loading the latest page updates…":"पेजका पछिल्ला अपडेट लोड हुँदैछ…",
    "MARKET INSIGHT":"बजार विश्लेषण","Market insight":"बजार विश्लेषण","Market watch":"बजार अवलोकन","Main navigation":"मुख्य नेभिगेसन",
    "Mobile navigation":"मोबाइल नेभिगेसन","Metal":"धातु","Monthly":"मासिक","More about us":"हाम्रोबारे थप",
    "NATIONAL REFERENCE · NPR / TOLA":"राष्ट्रिय सन्दर्भ · रु / तोला","NEPAL RATES · SOURCE PENDING":"नेपाल दर · स्रोत प्रतीक्षामा",
    "NEPAL SILVER":"नेपाल चाँदी","NO OPEN ROUNDS":"खुला राउन्ड छैन","Nepal gold historical rates chart":"नेपाल सुनको ऐतिहासिक दर चार्ट",
    "Nepal silver historical rates chart":"नेपाल चाँदीको ऐतिहासिक दर चार्ट",
    "Nepal rates are published by the site administrator or estimated from international prices":"नेपाल दर साइट प्रशासकले प्रकाशित गर्छन् वा अन्तर्राष्ट्रिय मूल्यबाट अनुमान गरिन्छ",
    "No approved Facebook updates are available yet. Please check back soon.":"स्वीकृत फेसबुक अपडेट अहिलेसम्म उपलब्ध छैन। कृपया केही समयपछि फेरि हेर्नुहोस्।",
    "No approved articles have been published yet. New stories will appear here after editorial content is connected and approved.":"स्वीकृत लेख अहिलेसम्म प्रकाशित भएको छैन। सम्पादकीय सामग्री जोडिएर स्वीकृत भएपछि नयाँ कथा यहाँ देखिनेछन्।",
    "No public rankings yet. Members can opt in and start playing.":"सार्वजनिक श्रेणीक्रम अहिलेसम्म छैन। सदस्यहरूले सहमति दिएर खेल्न सुरु गर्न सक्छन्।",
    "No published stories are available yet. Our editorial team will add verified articles here.":"प्रकाशित कथा अहिलेसम्म उपलब्ध छैन। हाम्रो सम्पादकीय टोलीले प्रमाणित लेख यहाँ थप्नेछ।",
    "Notes on precious metals,":"बहुमूल्य धातुबारे टिप्पणी,","Stories &":"कथा र","perspective":"दृष्टिकोण","Play, learn &":"खेल्नुहोस्, सिक्नुहोस् र",
    "Simple tools for understanding":"बुझ्नका लागि सरल उपकरण","buying and the market":"किनमेल र बजार","precious metals.":"बहुमूल्य धातु।",
    "Page updates, reviewed":"पेजका अपडेट, समीक्षापछि","before appearing here":"यहाँ देखिनुअघि","calculation":"गणना","calculator":"क्याल्कुलेटर",
    "reference charts":"सन्दर्भ चार्टहरू","weight and estimated value":"तौल र अनुमानित मूल्य","Tola":"तोला","Tola to":"तोला बाट",
    "Weight (grams)":"तौल (ग्राम)","Purity (%)":"शुद्धता (%)","Show":"देखाउनुहोस्",
    "Only members who opt in to public rankings are shown.":"सार्वजनिक श्रेणीक्रममा सहमति दिएका सदस्य मात्र देखाइन्छन्।",
    "Open navigation":"नेभिगेसन खोल्नुहोस्","Password":"पासवर्ड","Prices updated":"मूल्य अद्यावधिक भयो",
    "Predict tomorrow's published Nepal rate using today's opening rate.":"आजको सुरुको दर प्रयोग गरेर भोलि प्रकाशित हुने नेपाल दरको अनुमान गर्नुहोस्।",
    "Predictions are closed":"अनुमान बन्द भयो","Privacy policy":"गोपनीयता नीति","Published Nepal market rates":"प्रकाशित नेपाल बजार दर",
    "Recognising consistency and market knowledge.":"निरन्तरता र बजार ज्ञानको कदर।","SIGN IN":"साइन इन","SILVER · XAG/USD":"चाँदी · XAG/USD",
    "Search articles":"लेख खोज्नुहोस्","Search the journal...":"पत्रिकामा खोज्नुहोस्...",
    "See today's verified NPR-per-tola rates above. Individual jeweller quotations may differ.":"माथि आजको प्रमाणित रु प्रति तोला दर हेर्नुहोस्। व्यक्तिगत गहना पसलको भाउ फरक हुन सक्छ।",
    "Separate city-level quotations are not independently verified here. Confirm the final price with your jeweller.":"सहरस्तरका छुट्टै भाउ यहाँ स्वतन्त्र रूपमा प्रमाणित गरिएका छैनन्। अन्तिम मूल्य आफ्नो गहना पसलसँग पुष्टि गर्नुहोस्।",
    "Share your reasoning (optional)":"आफ्नो कारण साझा गर्नुहोस् (ऐच्छिक)","Show confirm password":"पासवर्ड पुष्टि देखाउनुहोस्",
    "Show my display name and quiz score on the public leaderboard":"सार्वजनिक लिडरबोर्डमा मेरो प्रदर्शन नाम र क्विज अङ्क देखाउनुहोस्",
    "Show password":"पासवर्ड देखाउनुहोस्",
    "Sign in to choose whether your display name appears on the public leaderboard.":"आफ्नो प्रदर्शन नाम सार्वजनिक लिडरबोर्डमा देखिने कि नदेखिने छान्न साइन इन गर्नुहोस्।",
    "Sign in to manage your leaderboard visibility.":"लिडरबोर्डमा आफ्नो दृश्यता व्यवस्थापन गर्न साइन इन गर्नुहोस्।",
    "Sign in to save your quiz progress, collect badges and join the community.":"क्विज प्रगति सुरक्षित राख्न, उपलब्धि चिह्न जम्मा गर्न र समुदायमा सामेल हुन साइन इन गर्नुहोस्।",
    "Sign in ↗":"साइन इन ↗","Signed out":"साइन आउट गरियो","Silver chart period":"चाँदीको चार्ट अवधि","Silver · NPR / tola":"चाँदी · रु / तोला",
    "Submit comment for review":"समीक्षाका लागि टिप्पणी पेश गर्नुहोस्","Switch theme":"थिम बदल्नुहोस्","Switch to English":"English मा हेर्नुहोस्",
    "Switch to dark theme":"गाढा थिममा बदल्नुहोस्","THE COMMUNITY":"समुदाय","THE JOURNAL":"पत्रिका",
    "THE PRECIOUS METALS JOURNAL · NEPAL":"बहुमूल्य धातु पत्रिका · नेपाल","TOP QUIZ PLAYERS":"शीर्ष क्विज खेलाडी",
    "Take a quick daily quiz, build your streak and learn something new about precious metals. You can play without creating an account.":"छोटो दैनिक क्विज खेल्नुहोस्, निरन्तरता बनाउनुहोस् र बहुमूल्य धातुबारे केही नयाँ सिक्नुहोस्। खाता नबनाई पनि खेल्न सकिन्छ।",
    "This is a free educational community challenge, not a betting product or financial advice. Opening and settlement rates use published Nepal rates in NPR per tola. Results are settled by an administrator after the next verified rate is published. Comments appear only after review.":"यो निःशुल्क शैक्षिक सामुदायिक च्यालेन्ज हो, सट्टेबाजीको उत्पादन वा वित्तीय सल्लाह होइन। सुरु र निर्धारण दरमा रु प्रति तोलाको प्रकाशित नेपाल दर प्रयोग हुन्छ। अर्को प्रमाणित दर प्रकाशित भएपछि प्रशासकले नतिजा निर्धारण गर्छन्। टिप्पणी समीक्षापछि मात्र देखिन्छ।",
    "This is an international USD chart using the selected TradingView symbol. It is not Nepal's official per-tola rate. TradingView's widget may show delayed data depending on the underlying market and data entitlement. Check the symbol and any delay/status information shown in the chart.":"यो चयन गरिएको TradingView सङ्केत प्रयोग गरेको अन्तर्राष्ट्रिय अमेरिकी डलर चार्ट हो। यो नेपालको आधिकारिक प्रति तोला दर होइन। TradingView को विजेटमा अन्तर्निहित बजार र डेटा अधिकारअनुसार ढिलो तथ्याङ्क देखिन सक्छ। चार्टमा देखिने सङ्केत र ढिलाइ/स्थितिसम्बन्धी जानकारी जाँच गर्नुहोस्।",
    "This round is no longer accepting predictions. Results will be shown after administrator settlement.":"यो राउन्डले अब अनुमान स्वीकार गर्दैन। प्रशासकद्वारा निर्धारणपछि नतिजा देखाइनेछ।",
    "Today's question is being prepared. Please check back later.":"आजको प्रश्न तयार गरिँदैछ। कृपया पछि फेरि हेर्नुहोस्।",
    "Today's question is being prepared. Please check back soon.":"आजको प्रश्न तयार गरिँदैछ। कृपया केही समयपछि फेरि हेर्नुहोस्।",
    "Today's rates":"आजको दर","TradingView international gold and silver chart":"TradingView अन्तर्राष्ट्रिय सुन र चाँदी चार्ट",
    "USD per troy ounce · GoldAPI":"अमेरिकी डलर प्रति ट्रोय औंस · GoldAPI","USEFUL EVERYDAY TOOLS":"दैनिक उपयोगी उपकरणहरू",
    "Updating...":"अद्यावधिक हुँदैछ...","View original post ↗":"मूल पोस्ट हेर्नुहोस् ↗",
    "View the original Facebook post for details.":"विवरणका लागि मूल फेसबुक पोस्ट हेर्नुहोस्।",
    "Waiting for historical records":"ऐतिहासिक अभिलेखको प्रतीक्षामा","Welcome":"स्वागत छ",
    "Where will the next published Nepal silver rate move?":"अर्को प्रकाशित नेपाल चाँदीको दर कता जान्छ?","YOUR COLLECTION":"तपाईंको सङ्कलन",
    "Your account badges are awarded by the quiz database.":"तपाईंको खाताका उपलब्धि चिह्न क्विज डेटाबेसबाट प्रदान गरिन्छ।",
    "Your display name and quiz score are visible on the public leaderboard.":"तपाईंको प्रदर्शन नाम र क्विज अङ्क सार्वजनिक लिडरबोर्डमा देखिन्छ।",
    "Your estimated value will appear here.":"तपाईंको अनुमानित मूल्य यहाँ देखिनेछ।","Your name":"तपाईंको नाम","← Back to articles":"← लेखहरूमा फर्कनुहोस्"
  });
  Object.assign(D, {
    "6M":"६ महिना","All":"सबै","High":"उच्च","Low":"न्यून","Change":"परिवर्तन","Per tola":"प्रति तोला","Date":"मिति",
    "Official rate":"आधिकारिक दर","Estimate":"अनुमान","View this range as a table":"यो अवधि तालिकामा हेर्नुहोस्",
    "Loading history…":"इतिहास लोड हुँदैछ…","Not enough records for this period.":"यो अवधिका लागि पर्याप्त अभिलेख छैन।",
    "Official rates come from FENEGOSIDA. Days marked as estimates are calculated from international prices.":"आधिकारिक दर FENEGOSIDA बाट आएको हो। अनुमानित भनिएका दिन अन्तर्राष्ट्रिय मूल्यबाट गणना गरिएका हुन्।"
  });
  Object.assign(D, {
    "For questions, corrections or suggestions, message us on our Facebook Page, Gold N Silver Rates (facebook.com/gsrnepal). We will do our best to reply, but we cannot give investment advice.":"प्रश्न, सच्याइ वा सुझावका लागि हाम्रो फेसबुक पेज, गोल्ड एन सिल्भर रेट्स (facebook.com/gsrnepal) मा सन्देश पठाउनुहोस्। हामी जवाफ दिन कोसिस गर्नेछौं, तर लगानी सल्लाह दिन सक्दैनौं।",
    "We collect only what the site needs. If you create an account we store your email address, display name and quiz progress (scores, streaks and badges). Your display name and score appear on the public leaderboard only if you opt in. Guests who play the quiz are identified by a random token kept in their browser, and your theme and language choice are also saved in your browser. The site is hosted on Cloudflare, uses Supabase for accounts and data, and loads fonts from Google Fonts, charts from TradingView and posts and pictures from our Facebook Page. These services may process technical data such as your IP address under their own policies. We do not sell personal data. To ask about or delete your data, message us on our Facebook Page.":"हामी साइटलाई चाहिने जानकारी मात्र सङ्कलन गर्छौं। खाता बनाउँदा तपाईंको इमेल ठेगाना, प्रदर्शन नाम र क्विज प्रगति (अङ्क, निरन्तरता र उपलब्धि चिह्न) सुरक्षित गरिन्छ। तपाईंले सहमति दिनुभयो भने मात्र तपाईंको प्रदर्शन नाम र अङ्क सार्वजनिक लिडरबोर्डमा देखिन्छ। क्विज खेल्ने अतिथिहरूलाई उनीहरूको ब्राउजरमा राखिएको अनियमित टोकनले चिनाइन्छ, र तपाईंको थिम तथा भाषाको छनोट पनि ब्राउजरमा सुरक्षित हुन्छ। साइट Cloudflare मा होस्ट गरिएको छ, खाता र डेटाका लागि Supabase प्रयोग गर्छ, र Google Fonts बाट फन्ट, TradingView बाट चार्ट तथा हाम्रो फेसबुक पेजबाट पोस्ट र तस्बिर लोड गर्छ। यी सेवाले आफ्नै नीति अनुसार तपाईंको IP ठेगाना जस्ता प्राविधिक डेटा प्रशोधन गर्न सक्छन्। हामी व्यक्तिगत डेटा बेच्दैनौं। आफ्नो डेटाबारे सोध्न वा मेटाउन हाम्रो फेसबुक पेजमा सन्देश पठाउनुहोस्।",
    "Nepal gold and silver rates shown on this website are either entered by the site administrator or estimated automatically from international prices. Estimated rates are labelled and may differ from official FENEGOSIDA rates and should be checked against the displayed source and date.":"यस वेबसाइटमा देखाइएका नेपाल सुन र चाँदीका दर साइट प्रशासकले राखेका हुन् वा अन्तर्राष्ट्रिय मूल्यबाट स्वतः अनुमान गरिएका हुन्। अनुमानित दर चिह्नित गरिएका हुन्छन्, तिनीहरू FENEGOSIDA को आधिकारिक दरभन्दा फरक हुन सक्छन्, र देखाइएको स्रोत तथा मिति हेरेर जाँच गर्नुपर्छ।",
    "Results are settled automatically once the day's final rate is published.":"दिनको अन्तिम दर प्रकाशित भएपछि नतिजा स्वतः निर्धारण हुन्छ।",
    "This round is no longer accepting predictions. Results will be shown after the round settles.":"यो राउन्डले अब अनुमान स्वीकार गर्दैन। राउन्ड निर्धारण भएपछि नतिजा देखाइनेछ।"
  });
  Object.assign(D, {
    "NEPAL RATES · ESTIMATED":"नेपाल दर · अनुमानित","NEPAL RATES · PUBLISHED":"नेपाल दर · प्रकाशित"
  });
  Object.assign(D, {
    "INTERNATIONAL MARKET · IN NEPALI RUPEES":"अन्तर्राष्ट्रिय बजार · नेपाली रुपैयाँमा","estimate":"अनुमान",
    "Calculated from international prices.":"अन्तर्राष्ट्रिय मूल्यबाट गणना गरिएको।","This is not the official Nepal rate.":"यो नेपालको आधिकारिक दर होइन।",
    "Estimates move with the international market. Official rates are published separately above.":"अनुमान अन्तर्राष्ट्रिय बजारसँगै बदलिन्छ। आधिकारिक दर माथि छुट्टै प्रकाशित हुन्छ।",
    "Estimated per tola":"प्रति तोला अनुमानित","vs yesterday's estimate":"हिजोको अनुमानको तुलनामा","International price":"अन्तर्राष्ट्रिय मूल्य",
    "Dollar rate":"डलर दर","Updated":"अद्यावधिक","GOLD · NEPAL":"सुन · नेपाल","Weight":"तौल","converter":"रूपान्तरक",
    "Convert between tola, aana, lal, grams and more.":"तोला, आना, लाल, ग्राम र अन्य एकाइबीच रूपान्तरण गर्नुहोस्।",
    "Aana":"आना","Lal":"लाल","Kilogram":"किलोग्राम","Troy ounce":"ट्रोय औंस","03 / JEWELLERY PRICE":"03 / गहनाको मूल्य","Jewellery price":"गहनाको मूल्य",
    "Estimate the price from weight, jarti and jyala. Fill in your jeweller's figures.":"तौल, जार्ती र ज्यालाबाट मूल्य अनुमान गर्नुहोस्। आफ्नो गहना पसलको तथ्याङ्क भर्नुहोस्।",
    "Rate per tola (Rs.)":"प्रति तोला दर (रु.)","Net weight":"खुद तौल","Unit":"एकाइ","Jarti (waste) %":"जार्ती (क्षय) %",
    "Jyala (making charge)":"ज्याला (बनाइ शुल्क)","Jyala is":"ज्याला हो","Total amount":"जम्मा रकम","% of metal value":"धातुको मूल्यको %",
    "Tax is 0.5% of the metal value.":"कर धातुको मूल्यको ०.५% हो।","Final weight":"अन्तिम तौल","Metal value":"धातुको मूल्य",
    "Tax (0.5%)":"कर (0.5%)","Jyala":"ज्याला","Total price":"जम्मा मूल्य","Latest published rate":"पछिल्लो प्रकाशित दर",
    "Use today's estimate":"आजको अनुमान प्रयोग गर्नुहोस्","Estimate only. Ask your jeweller for the final bill.":"अनुमान मात्र। अन्तिम बिल आफ्नो गहना पसलसँग सोध्नुहोस्।"
  });
  const WD = { sunday:"आइतबार", monday:"सोमबार", tuesday:"मंगलबार", wednesday:"बुधबार", thursday:"बिहीबार", friday:"शुक्रबार", saturday:"शनिबार" };
  const dstr = (t) => t.replace(/([A-Za-z]{3,9}) (\d{1,2}), (\d{4})/g, (m, mo, d, y) => `${d} ${mon(mo)} ${y}`);
  const rs = (t) => t.replace(/\bRs\.?/g, "रु.");
  const noise = (t) => !/[A-Za-z]{3,}/.test(t.replace(/\b(Rs|NPR|USD|AM|PM)\b/g, ""));
  const P = [
    [/^(Latest|Estimate) · (.*)$/, (m, k, d) => `${k === "Latest" ? "पछिल्लो" : "अनुमान"} · ${d}`],
    [/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), ([A-Za-z]+) (\d{1,2}), (\d{4})$/, (m, w, mo, d, y) => `${WD[w.toLowerCase()]}, ${d} ${mon(mo)} ${y}`],
    [/^([A-Za-z]{3}) (\d{1,2}), (\d{4})(, .*)?$/, (m, mo, d, y, t) => `${d} ${mon(mo)} ${y}${t || ""}`],
    [/^Opening rate · (.*) · Deadline (.*)$/, (m, a, b) => `सुरुको दर · ${dstr(a)} · म्याद ${dstr(b)}`],
    [/^Provider updated (.*) · Fetched (.*)$/, (m, a, b) => `प्रदायकको अद्यावधिक: ${dstr(a)} · प्राप्त: ${dstr(b)}`],
    [/^([↑↓]) Rs\.? ([\d,.]+) \(([\d.]+)%\) vs previous rate$/, (m, ar, n, p) => `${ar} रु. ${n} (${p}%) अघिल्लो दरको तुलनामा`],
    [/^(Gold|Silver): Rs\.? (.*)$/, (m, k, n) => `${k === "Gold" ? "सुन" : "चाँदी"}: रु. ${n}`],
    [/^NPR ([\d,.]+) \/ tola$/, "रु. $1 / तोला"],
    [/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/, (m, d, mo, y) => `${d} ${mon(mo)} ${y}`],
    [/^Estimate from international prices · Updated ([A-Za-z]+) (\d+), (.*)$/, (m, mo, d, t) => `अन्तर्राष्ट्रिय मूल्यबाट अनुमानित · अद्यावधिक: ${mon(mo)} ${d}, ${t}`],
    [/^Updated ([A-Za-z]+) (\d+), (.*)$/, (m, mo, d, t) => `अद्यावधिक: ${mon(mo)} ${d}, ${t}`],
    [/^(\d+) MIN READ$/, "$1 मिनेट पढाइ"],
    [/^(\d+)-Day Streak$/, "$1 दिनको निरन्तरता"],
    [/^(\d+) published records? · (.*) over this period$/, (m, n, c) => `${n} प्रकाशित अभिलेख · ${rs(c)} यस अवधिमा`],
    [/^Per 10g: (.*)$/, "प्रति १० ग्राम: $1"],
    [/^Source: (.*)$/, "स्रोत: $1"],
    [/^Correct answer! \+(\d+) points$/, "सही उत्तर! +$1 अङ्क"],
    [/^Correct answer: (.*)$/, "सही उत्तर: $1"],
  ];
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"]);
  const norm = (s) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const tr = (en) => {
    const k = norm(en);
    if (D[k]) return D[k];
    for (const [re, out] of P) if (re.test(k)) return k.replace(re, out);
    return null;
  };

  let lang = localStorage.getItem(KEY) === "ne" ? "ne" : "en";
  const missing = new Set();
  const textRec = new WeakMap();       // text node -> {en, ne}
  let busy = false, observer = null, button = null;

  function applyText(n) {
    const cur = n.nodeValue, rec = textRec.get(n);
    if (lang === "ne") {
      if (rec && cur === rec.ne) return;
      const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(cur);
      if (!/[A-Za-z]/.test(m[2])) return;
      const ne = tr(m[2]);
      if (ne) { const out = m[1] + ne + m[3]; textRec.set(n, { en: cur, ne: out }); n.nodeValue = out; }
      else if (!noise(m[2])) missing.add(norm(m[2]));
    } else if (rec && cur === rec.ne) { n.nodeValue = rec.en; textRec.delete(n); }
  }
  function applyAttrs(el) {
    el.__i18n = el.__i18n || {};
    ATTRS.forEach((a) => {
      const cur = el.getAttribute && el.getAttribute(a);
      if (!cur) return;
      const rec = el.__i18n[a];
      if (lang === "ne") {
        if (rec && cur === rec.ne) return;
        const ne = tr(cur);
        if (ne) { el.__i18n[a] = { en: cur, ne }; el.setAttribute(a, ne); } else if (!noise(cur)) missing.add(norm(cur));
      } else if (rec && cur === rec.ne) { el.setAttribute(a, rec.en); delete el.__i18n[a]; }
    });
  }
  function walk(root) {
    if (root.nodeType === 3) { if (!root.parentElement || !SKIP.has(root.parentElement.tagName) && !root.parentElement.closest("[data-no-i18n]")) applyText(root); return; }
    if (root.nodeType !== 1 || SKIP.has(root.tagName) || root.closest("[data-no-i18n]")) return;
    applyAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode;
      if (n.nodeType === 3) { const p = n.parentElement; if (p && !SKIP.has(p.tagName) && !p.closest("[data-no-i18n]")) applyText(n); }
      else if (!SKIP.has(n.tagName)) applyAttrs(n);
    }
  }
  function run(fn) { busy = true; try { fn(); } finally { if (observer) observer.takeRecords(); busy = false; } }

  function loadFonts() {
    if (document.getElementById("gnsNeFonts")) return;
    const l = document.createElement("link");
    l.id = "gnsNeFonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@500;600;700&display=swap";
    document.head.append(l);
  }
  let titleEn = null;
  function setLang(next) {
    lang = next === "ne" ? "ne" : "en";
    localStorage.setItem(KEY, lang);
    document.documentElement.lang = lang;
    if (lang === "ne") loadFonts();
    run(() => {
      walk(document.body);
      if (titleEn === null) titleEn = document.title;
      document.title = lang === "ne" ? (tr(titleEn) || "गोल्ड एन सिल्भर रेट्स | नेपाल") : titleEn;
    });
    if (button) {
      button.textContent = lang === "ne" ? "EN" : "नेपाली";
      button.setAttribute("aria-label", lang === "ne" ? "Switch to English" : "नेपालीमा हेर्नुहोस्");
    }
    document.dispatchEvent(new CustomEvent("gns:language", { detail: { lang } }));
  }

  function init() {
    button = document.createElement("button");
    button.setAttribute("data-no-i18n", ""); button.type = "button"; button.className = "lang-toggle"; button.id = "langToggle";
    button.addEventListener("click", () => setLang(lang === "ne" ? "en" : "ne"));
    const actions = document.querySelector(".header-actions");
    if (actions) actions.prepend(button); else document.body.prepend(button);

    observer = new MutationObserver((muts) => {
      if (busy || lang !== "ne") return;
      run(() => muts.forEach((m) => {
        if (m.type === "characterData") applyText(m.target);
        else if (m.type === "attributes") applyAttrs(m.target);
        else m.addedNodes.forEach(walk);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS });
    setLang(lang);
  }

  window.gnsI18n = { set: setLang, get: () => lang, missing: () => [...missing].sort() };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();