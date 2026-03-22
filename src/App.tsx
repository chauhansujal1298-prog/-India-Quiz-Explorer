/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  MapPin, 
  History, 
  Globe, 
  Palette,
  Award,
  Clock,
  Share2,
  BookOpen,
  Sparkles,
  UserCircle
} from 'lucide-react';

interface Question {
  id: number;
  category: 'Geography' | 'History' | 'Culture' | 'General' | 'Art & Literature' | 'Festivals & Celebrations';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const QUESTIONS: Question[] = [
  // Easy Questions
  {
    id: 1,
    category: 'General',
    difficulty: 'Easy',
    text: 'भारत का राष्ट्रीय पशु क्या है?',
    options: ['शेर', 'हाथी', 'बंगाल टाइगर', 'तेंदुआ'],
    correctAnswer: 'बंगाल टाइगर',
    explanation: 'रॉयल बंगाल टाइगर को अप्रैल 1973 में भारत का राष्ट्रीय पशु घोषित किया गया था।'
  },
  {
    id: 2,
    category: 'History',
    difficulty: 'Easy',
    text: 'भारत ने किस वर्ष ब्रिटिश शासन से स्वतंत्रता प्राप्त की?',
    options: ['1942', '1945', '1947', '1950'],
    correctAnswer: '1947',
    explanation: 'भारत ने 15 अगस्त 1947 को स्वतंत्रता प्राप्त की, जिससे ब्रिटिश औपनिवेशिक शासन का अंत हुआ।'
  },
  {
    id: 3,
    category: 'General',
    difficulty: 'Easy',
    text: 'भारत का राष्ट्रीय फूल क्या है?',
    options: ['गुलाब', 'कमल', 'सूरजमुखी', 'गेंदा'],
    correctAnswer: 'कमल',
    explanation: 'कमल (Nelumbo Nucifera Gaertn) भारत का राष्ट्रीय फूल है। यह पवित्रता और दिव्यता का प्रतीक है।'
  },
  {
    id: 4,
    category: 'Geography',
    difficulty: 'Easy',
    text: 'भारत की राजधानी क्या है?',
    options: ['मुंबई', 'कोलकाता', 'नई दिल्ली', 'चेन्नई'],
    correctAnswer: 'नई दिल्ली',
    explanation: 'नई दिल्ली भारत की राजधानी है। इसकी आधारशिला 1911 में रखी गई थी।'
  },
  {
    id: 5,
    category: 'General',
    difficulty: 'Easy',
    text: 'भारत का राष्ट्रीय पक्षी क्या है?',
    options: ['कबूतर', 'तोता', 'मोर', 'बाज'],
    correctAnswer: 'मोर',
    explanation: 'भारतीय मोर (Pavo cristatus) को 1963 में भारत का राष्ट्रीय पक्षी घोषित किया गया था।'
  },
  {
    id: 24,
    category: 'Culture',
    difficulty: 'Easy',
    text: 'ताजमहल भारत के किस शहर में स्थित है?',
    options: ['दिल्ली', 'आगरा', 'लखनऊ', 'जयपुर'],
    correctAnswer: 'आगरा',
    explanation: 'ताजमहल उत्तर प्रदेश के आगरा शहर में यमुना नदी के तट पर स्थित है।'
  },
  {
    id: 25,
    category: 'Geography',
    difficulty: 'Easy',
    text: 'भारत का सबसे छोटा राज्य कौन सा है?',
    options: ['सिक्किम', 'गोवा', 'त्रिपुरा', 'मिजोरम'],
    correctAnswer: 'गोवा',
    explanation: 'क्षेत्रफल के हिसाब से गोवा भारत का सबसे छोटा राज्य है।'
  },
  {
    id: 26,
    category: 'History',
    difficulty: 'Easy',
    text: 'महात्मा गांधी का जन्म कब हुआ था?',
    options: ['2 अक्टूबर', '15 अगस्त', '26 जनवरी', '14 नवंबर'],
    correctAnswer: '2 अक्टूबर',
    explanation: 'महात्मा गांधी का जन्म 2 अक्टूबर 1869 को पोरबंदर, गुजरात में हुआ था।'
  },

  // Medium Questions
  {
    id: 6,
    category: 'Culture',
    difficulty: 'Medium',
    text: 'भारत के किस शहर को "गुलाबी शहर" (Pink City) के रूप में जाना जाता है?',
    options: ['उदयपुर', 'जयपुर', 'जोधपुर', 'बीकानेर'],
    correctAnswer: 'जयपुर',
    explanation: 'जयपुर को इमारतों के विशिष्ट गुलाबी रंग के कारण गुलाबी शहर कहा जाता है, यह परंपरा 1876 में वेल्स के राजकुमार के स्वागत के लिए शुरू हुई थी।'
  },
  {
    id: 7,
    category: 'Geography',
    difficulty: 'Medium',
    text: 'किस भारतीय राज्य की तटरेखा सबसे लंबी है?',
    options: ['महाराष्ट्र', 'तमिलनाडु', 'गुजरात', 'आंध्र प्रदेश'],
    correctAnswer: 'गुजरात',
    explanation: 'गुजरात की तटरेखा भारत में सबसे लंबी है, जो अरब सागर के किनारे 1,600 किमी से अधिक फैली हुई है।'
  },
  {
    id: 8,
    category: 'Culture',
    difficulty: 'Medium',
    text: 'कौन सा भारतीय शास्त्रीय नृत्य केरल राज्य में उत्पन्न हुआ?',
    options: ['भरतनाट्यम', 'कथक', 'कथकली', 'ओडिसी'],
    correctAnswer: 'कथकली',
    explanation: 'कथकली शास्त्रीय भारतीय नृत्य-नाटक का एक प्रमुख रूप है जो केरल में उत्पन्न हुआ, जो अपने विस्तृत मेकअप और वेशभूषा के लिए जाना जाता है।'
  },
  {
    id: 9,
    category: 'Geography',
    difficulty: 'Medium',
    text: 'पूरी तरह से भारत के भीतर स्थित सबसे ऊंची पर्वत चोटी कौन सी है?',
    options: ['माउंट एवरेस्ट', 'कंचनजंगा', 'नंदा देवी', 'K2'],
    correctAnswer: 'नंदा देवी',
    explanation: 'जबकि कंचनजंगा ऊंची है, यह नेपाल की सीमा पर स्थित है। नंदा देवी पूरी तरह से भारतीय क्षेत्र में स्थित सबसे ऊंची चोटी है।'
  },
  {
    id: 10,
    category: 'History',
    difficulty: 'Medium',
    text: 'भारत के पहले राष्ट्रपति कौन थे?',
    options: ['डॉ. एस. राधाकृष्णन', 'डॉ. राजेंद्र प्रसाद', 'जवाहरलाल नेहरू', 'सरदार पटेल'],
    correctAnswer: 'डॉ. राजेंद्र प्रसाद',
    explanation: 'डॉ. राजेंद्र प्रसाद भारत के पहले राष्ट्रपति थे, जिन्होंने 1950 से 1962 तक सेवा की।'
  },
  {
    id: 11,
    category: 'Geography',
    difficulty: 'Medium',
    text: '"गेटवे ऑफ इंडिया" कहाँ स्थित है?',
    options: ['नई दिल्ली', 'मुंबई', 'कोलकाता', 'हैदराबाद'],
    correctAnswer: 'मुंबई',
    explanation: 'गेटवे ऑफ इंडिया मुंबई में स्थित है। इसे 1911 में किंग जॉर्ज पंचम और क्वीन मैरी की यात्रा की याद में बनाया गया था।'
  },
  {
    id: 12,
    category: 'Geography',
    difficulty: 'Medium',
    text: 'क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य कौन सा है?',
    options: ['उत्तर प्रदेश', 'मध्य प्रदेश', 'महाराष्ट्र', 'राजस्थान'],
    correctAnswer: 'राजस्थान',
    explanation: 'राजस्थान क्षेत्रफल के हिसाब से भारत का सबसे बड़ा राज्य है, जो देश के कुल भौगोलिक क्षेत्र का लगभग 10.4% हिस्सा है।'
  },
  {
    id: 13,
    category: 'Culture',
    difficulty: 'Medium',
    text: 'भारत का राष्ट्रगान "जन गण मन" किसने लिखा था?',
    options: ['बंकिम चंद्र चटर्जी', 'रवींद्रनाथ टैगोर', 'सरोजिनी नायडू', 'महात्मा गांधी'],
    correctAnswer: 'रवींद्रनाथ टैगोर',
    explanation: 'रवींद्रनाथ टैगोर ने मूल रूप से बंगाली में "जन गण मन" लिखा था, जिसे 1950 में भारत के राष्ट्रगान के रूप में अपनाया गया था।'
  },
  {
    id: 27,
    category: 'General',
    difficulty: 'Medium',
    text: 'भारत का राष्ट्रीय जलीय जीव कौन सा है?',
    options: ['मगरमच्छ', 'कछुआ', 'गंगा डॉल्फिन', 'शार्क'],
    correctAnswer: 'गंगा डॉल्फिन',
    explanation: 'गंगा नदी डॉल्फिन को भारत का राष्ट्रीय जलीय जीव माना जाता है।'
  },
  {
    id: 28,
    category: 'History',
    difficulty: 'Medium',
    text: 'स्वतंत्र भारत के पहले प्रधानमंत्री कौन थे?',
    options: ['लाल बहादुर शास्त्री', 'जवाहरलाल नेहरू', 'सरदार पटेल', 'डॉ. राजेंद्र प्रसाद'],
    correctAnswer: 'जवाहरलाल नेहरू',
    explanation: 'पंडित जवाहरलाल नेहरू स्वतंत्र भारत के पहले प्रधानमंत्री थे।'
  },
  {
    id: 29,
    category: 'Culture',
    difficulty: 'Medium',
    text: 'कुंभ मेला कितने वर्षों के अंतराल पर आयोजित किया जाता है?',
    options: ['4 वर्ष', '6 वर्ष', '12 वर्ष', '10 वर्ष'],
    correctAnswer: '12 वर्ष',
    explanation: 'पूर्ण कुंभ मेला हर 12 साल में एक बार आयोजित किया जाता है।'
  },

  // Hard Questions
  {
    id: 14,
    category: 'Geography',
    difficulty: 'Hard',
    text: 'किस नदी को "दक्षिण की गंगा" के रूप में जाना जाता है?',
    options: ['गोदावरी', 'कृष्णा', 'कावेरी', 'नर्मदा'],
    correctAnswer: 'कावेरी',
    explanation: 'कावेरी नदी को अक्सर इसके आध्यात्मिक और सांस्कृतिक महत्व के कारण "दक्षिण की गंगा" कहा जाता है।'
  },
  {
    id: 15,
    category: 'History',
    difficulty: 'Hard',
    text: 'भारत की पहली महिला प्रधानमंत्री कौन थीं?',
    options: ['प्रतिभा पाटिल', 'इंदिरा गांधी', 'सरोजिनी नायडू', 'सुलक्षणा स्वराज'],
    correctAnswer: 'इंदिरा गांधी',
    explanation: 'इंदिरा गांधी ने 1966 से 1977 तक और फिर 1980 से 1984 में अपनी हत्या तक भारत की प्रधानमंत्री के रूप में कार्य किया।'
  },
  {
    id: 16,
    category: 'General',
    difficulty: 'Hard',
    text: 'अंतरिक्ष में जाने वाले पहले भारतीय कौन थे?',
    options: ['कल्पना चावला', 'सुनीता विलियम्स', 'राकेश शर्मा', 'रविश मल्होत्रा'],
    correctAnswer: 'राकेश शर्मा',
    explanation: 'राकेश शर्मा 1984 में सोवियत संघ के सोयुज टी-11 मिशन के हिस्से के रूप में अंतरिक्ष में जाने वाले पहले भारतीय नागरिक बने।'
  },
  {
    id: 17,
    category: 'General',
    difficulty: 'Hard',
    text: 'नोबेल पुरस्कार जीतने वाले पहले भारतीय कौन थे?',
    options: ['सी.वी. रमन', 'मदर टेरेसा', 'रवींद्रनाथ टैगोर', 'हरगोविंद खुराना'],
    correctAnswer: 'रवींद्रनाथ टैगोर',
    explanation: 'रवींद्रनाथ टैगोर ने 1913 में साहित्य के लिए नोबेल पुरस्कार जीता, वह यह सम्मान पाने वाले पहले गैर-यूरोपीय थे।'
  },
  {
    id: 18,
    category: 'Geography',
    difficulty: 'Hard',
    text: 'भारत के किस राज्य में सबसे अधिक वन क्षेत्र है?',
    options: ['अरुणाचल प्रदेश', 'मध्य प्रदेश', 'छत्तीसगढ़', 'ओडिशा'],
    correctAnswer: 'मध्य प्रदेश',
    explanation: 'क्षेत्रफल के हिसाब से, मध्य प्रदेश में देश का सबसे बड़ा वन क्षेत्र है।'
  },
  {
    id: 19,
    category: 'Culture',
    difficulty: 'Hard',
    text: 'भारत में "शास्त्रीय भाषा" (Classical Language) का दर्जा पाने वाली पहली भाषा कौन सी थी?',
    options: ['संस्कृत', 'तमिल', 'कन्नड़', 'तेलुगु'],
    correctAnswer: 'तमिल',
    explanation: 'तमिल 2004 में भारत सरकार द्वारा शास्त्रीय भाषा घोषित की जाने वाली पहली भाषा थी।'
  },
  {
    id: 20,
    category: 'History',
    difficulty: 'Hard',
    text: 'किसे "भारत का लौह पुरुष" (Iron Man of India) कहा जाता है?',
    options: ['जवाहरलाल नेहरू', 'सुभाष चंद्र बोस', 'सरदार वल्लभभाई पटेल', 'भगत सिंह'],
    correctAnswer: 'सरदार वल्लभभाई पटेल',
    explanation: 'सरदार वल्लभभाई पटेल को भारत के एकीकरण में उनकी महत्वपूर्ण भूमिका के लिए लौह पुरुष कहा जाता है।'
  },
  {
    id: 21,
    category: 'History',
    difficulty: 'Hard',
    text: 'पानीपत की पहली लड़ाई किस वर्ष लड़ी गई थी?',
    options: ['1526', '1556', '1761', '1576'],
    correctAnswer: '1526',
    explanation: 'पानीपत की पहली लड़ाई 1526 में बाबर और इब्राहिम लोदी के बीच लड़ी गई थी, जिसने भारत में मुगल साम्राज्य की नींव रखी।'
  },
  {
    id: 22,
    category: 'Geography',
    difficulty: 'Hard',
    text: 'भारत की सबसे बड़ी मीठे पानी की झील (Freshwater Lake) कौन सी है?',
    options: ['चिल्का झील', 'वुलर झील', 'डल झील', 'सांभर झील'],
    correctAnswer: 'वुलर झील',
    explanation: 'जम्मू और कश्मीर में स्थित वुलर झील भारत की सबसे बड़ी मीठे पानी की झील है।'
  },
  {
    id: 23,
    category: 'Geography',
    difficulty: 'Hard',
    text: 'भारत का सबसे दक्षिणी बिंदु (Southernmost Point) क्या है?',
    options: ['कन्याकुमारी', 'इंदिरा पॉइंट', 'रामेश्वरम', 'पोर्ट ब्लेयर'],
    correctAnswer: 'इंदिरा पॉइंट',
    explanation: 'निकोबार द्वीप समूह में स्थित इंदिरा पॉइंट भारत का सबसे दक्षिणी बिंदु है।'
  },
  {
    id: 30,
    category: 'History',
    difficulty: 'Hard',
    text: 'भारतीय राष्ट्रीय कांग्रेस की स्थापना किस वर्ष हुई थी?',
    options: ['1857', '1885', '1905', '1920'],
    correctAnswer: '1885',
    explanation: 'भारतीय राष्ट्रीय कांग्रेस की स्थापना दिसंबर 1885 में ए.ओ. ह्यूम द्वारा की गई थी।'
  },
  {
    id: 31,
    category: 'Geography',
    difficulty: 'Hard',
    text: 'भारत की कौन सी नदी कर्क रेखा (Tropic of Cancer) को दो बार काटती है?',
    options: ['नर्मदा', 'ताप्ती', 'माही', 'चंबल'],
    correctAnswer: 'माही',
    explanation: 'माही नदी भारत की एकमात्र ऐसी नदी है जो कर्क रेखा को दो बार काटती है।'
  },
  {
    id: 32,
    category: 'Culture',
    difficulty: 'Hard',
    text: 'मधुबनी चित्रकला शैली किस राज्य से संबंधित है?',
    options: ['उत्तर प्रदेश', 'बिहार', 'ओडिशा', 'पश्चिम बंगाल'],
    correctAnswer: 'बिहार',
    explanation: 'मधुबनी पेंटिंग बिहार के मिथिला क्षेत्र की एक प्रसिद्ध लोक कला शैली है।'
  },
  // Art & Literature
  {
    id: 33,
    category: 'Art & Literature',
    difficulty: 'Easy',
    text: 'प्रसिद्ध पुस्तक "गीतांजलि" के लेखक कौन हैं?',
    options: ['महात्मा गांधी', 'रवींद्रनाथ टैगोर', 'जवाहरलाल नेहरू', 'सरोजिनी नायडू'],
    correctAnswer: 'रवींद्रनाथ टैगोर',
    explanation: 'रवींद्रनाथ टैगोर ने "गीतांजलि" लिखी थी, जिसके लिए उन्हें 1913 में साहित्य का नोबेल पुरस्कार मिला था।'
  },
  {
    id: 34,
    category: 'Art & Literature',
    difficulty: 'Easy',
    text: 'महाकाव्य "रामायण" के रचयिता कौन हैं?',
    options: ['वेद व्यास', 'तुलसीदास', 'वाल्मीकि', 'कालिदास'],
    correctAnswer: 'वाल्मीकि',
    explanation: 'महर्षि वाल्मीकि को संस्कृत रामायण का रचयिता माना जाता है।'
  },
  {
    id: 35,
    category: 'Art & Literature',
    difficulty: 'Medium',
    text: 'किसे "भारत की कोकिला" (Nightingale of India) के रूप में जाना जाता है?',
    options: ['लता मंगेशकर', 'सरोजिनी नायडू', 'आशा भोंसले', 'एम.एस. सुब्बुलक्ष्मी'],
    correctAnswer: 'सरोजिनी नायडू',
    explanation: 'सरोजिनी नायडू को उनकी कविताओं की मधुरता के कारण "भारत की कोकिला" कहा जाता है।'
  },
  {
    id: 36,
    category: 'Art & Literature',
    difficulty: 'Hard',
    text: '"द गॉड ऑफ स्मॉल थिंग्स" उपन्यास किसने लिखा है?',
    options: ['विक्रम सेठ', 'किरण देसाई', 'अरुंधति रॉय', 'झुंपा लाहिड़ी'],
    correctAnswer: 'अरुंधति रॉय',
    explanation: 'अरुंधति रॉय ने 1997 में अपने पहले उपन्यास "द गॉड ऑफ स्मॉल थिंग्स" के लिए बुकर पुरस्कार जीता था।'
  },
  {
    id: 37,
    category: 'Art & Literature',
    difficulty: 'Hard',
    text: 'प्रसिद्ध नाटक "अभिज्ञान शाकुंतलम" के लेखक कौन हैं?',
    options: ['भास', 'कालिदास', 'भवभूति', 'विशाखदत्त'],
    correctAnswer: 'कालिदास',
    explanation: 'कालिदास प्राचीन भारत के महानतम कवियों और नाटककारों में से एक थे, जिन्होंने "अभिज्ञान शाकुंतलम" लिखा था।'
  },
  // Festivals & Celebrations
  {
    id: 38,
    category: 'Festivals & Celebrations',
    difficulty: 'Easy',
    text: 'किस त्योहार को "प्रकाश का त्योहार" कहा जाता है?',
    options: ['होली', 'दिवाली', 'ईद', 'क्रिसमस'],
    correctAnswer: 'दिवाली',
    explanation: 'दिवाली बुराई पर अच्छाई और अंधकार पर प्रकाश की जीत का प्रतीक है।'
  },
  {
    id: 39,
    category: 'Festivals & Celebrations',
    difficulty: 'Easy',
    text: 'भाई-बहन के प्रेम का प्रतीक कौन सा त्योहार है?',
    options: ['भाई दूज', 'रक्षा बंधन', 'करवा चौथ', 'बसंत पंचमी'],
    correctAnswer: 'रक्षा बंधन',
    explanation: 'रक्षा बंधन भाई-बहन के पवित्र प्रेम और रक्षा के वादे का त्योहार है।'
  },
  {
    id: 40,
    category: 'Festivals & Celebrations',
    difficulty: 'Medium',
    text: '"ओणम" मुख्य रूप से किस राज्य में मनाया जाता है?',
    options: ['तमिलनाडु', 'कर्नाटक', 'केरल', 'आंध्र प्रदेश'],
    correctAnswer: 'केरल',
    explanation: 'ओणम केरल का सबसे बड़ा फसल उत्सव है, जो राजा महाबली के स्वागत में मनाया जाता है।'
  },
  {
    id: 41,
    category: 'Festivals & Celebrations',
    difficulty: 'Medium',
    text: 'सिख नव वर्ष की शुरुआत का प्रतीक कौन सा त्योहार है?',
    options: ['लोहड़ी', 'बैसाखी', 'गुरु पर्व', 'होला मोहल्ला'],
    correctAnswer: 'बैसाखी',
    explanation: 'बैसाखी फसल कटाई का त्योहार है और खालसा पंथ की स्थापना की याद में मनाया जाता है।'
  },
  {
    id: 42,
    category: 'Festivals & Celebrations',
    difficulty: 'Hard',
    text: 'हिंदू कैलेंडर के अनुसार "होली" किस महीने में मनाई जाती है?',
    options: ['चैत्र', 'वैशाख', 'फाल्गुन', 'कार्तिक'],
    correctAnswer: 'फाल्गुन',
    explanation: 'होली फाल्गुन महीने की पूर्णिमा को मनाई जाती है।'
  }
];

type Difficulty = 'Easy' | 'Medium' | 'Hard';
const DIFFICULTY_CONFIG = {
  Easy: { time: 20, label: 'आसान', color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-100' },
  Medium: { time: 15, label: 'मध्यम', color: 'text-india-blue', bg: 'bg-india-blue/5', border: 'border-india-blue/10' },
  Hard: { time: 10, label: 'कठिन', color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100' }
};

type GameState = 'START' | 'QUIZ' | 'RESULT';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(DIFFICULTY_CONFIG['Medium'].time);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const filteredQuestions = QUESTIONS.filter(q => q.difficulty === difficulty);
  const currentQuestion = filteredQuestions[currentQuestionIndex];

  useEffect(() => {
    if (gameState === 'QUIZ' && !isAnswered && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      handleTimeout();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, isAnswered, timeLeft]);

  const handleTimeout = () => {
    setIsAnswered(true);
    setSelectedOption(null);
    setTimeout(() => setShowExplanation(true), 500);
  };

  const handleStart = () => {
    setGameState('QUIZ');
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setTimeLeft(DIFFICULTY_CONFIG[difficulty].time);
    setShowExplanation(false);
  };

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
    setTimeout(() => setShowExplanation(true), 500);
  };

  const handleNext = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowExplanation(false);
      setTimeLeft(DIFFICULTY_CONFIG[difficulty].time);
    } else {
      setGameState('RESULT');
    }
  };

  const handleShare = async () => {
    const shareText = `मैंने भारत क्विज़ एक्सप्लोरर में ${difficulty} स्तर पर ${score}/${filteredQuestions.length} अंक प्राप्त किए! क्या आप मुझे हरा सकते हैं? 🇮🇳\n\nक्विज़ खेलें: ${window.location.href}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'भारत क्विज़ एक्सप्लोरर',
          text: shareText,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        alert('स्कोर क्लिपबोर्ड पर कॉपी कर लिया गया है!');
      } catch (error) {
        console.error('Error copying to clipboard:', error);
      }
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Geography': return <MapPin className="w-4 h-4" />;
      case 'History': return <History className="w-4 h-4" />;
      case 'Culture': return <Palette className="w-4 h-4" />;
      case 'Art & Literature': return <BookOpen className="w-4 h-4" />;
      case 'Festivals & Celebrations': return <Sparkles className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative">
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-50">
        <button 
          className="p-2 bg-white rounded-full shadow-sm border border-gray-100 text-india-blue hover:bg-india-blue/5 hover:scale-105 transition-all active:scale-95"
          title="Profile"
        >
          <UserCircle className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'START' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl w-full text-center space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="inline-block p-4 bg-india-saffron/10 rounded-full mb-4"
              >
                <Award className="w-16 h-16 text-india-saffron" />
              </motion.div>
              <h1 className="text-5xl sm:text-7xl font-serif font-bold tracking-tight text-india-blue">
                भारत क्विज़ <span className="italic text-india-saffron">एक्सप्लोरर</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-md mx-auto">
                भारतीय उपमहाद्वीप की जीवंत विरासत, विविध परिदृश्यों और महाकाव्य इतिहास की यात्रा पर निकलें।
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">कठिनाई स्तर चुनें</p>
              <div className="flex flex-wrap justify-center gap-3">
                {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((level) => (
                  <button
                    key={level}
                    onClick={() => {
                      setDifficulty(level);
                      setTimeLeft(DIFFICULTY_CONFIG[level].time);
                    }}
                    className={`px-6 py-2 rounded-full font-bold transition-all border-2 ${
                      difficulty === level 
                        ? `${DIFFICULTY_CONFIG[level].bg} ${DIFFICULTY_CONFIG[level].border} ${DIFFICULTY_CONFIG[level].color} scale-105` 
                        : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'
                    }`}
                  >
                    {DIFFICULTY_CONFIG[level].label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleStart}
              className="group relative px-8 py-4 bg-india-blue text-white rounded-full font-medium text-lg overflow-hidden transition-all hover:shadow-xl hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                यात्रा शुरू करें <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-india-saffron via-india-white/20 to-india-green opacity-0 group-hover:opacity-20 transition-opacity" />
            </button>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-8">
              {[
                { en: 'History', hi: 'इतिहास' },
                { en: 'Geography', hi: 'भूगोल' },
                { en: 'Culture', hi: 'संस्कृति' },
                { en: 'Art & Literature', hi: 'कला और साहित्य' },
                { en: 'Festivals & Celebrations', hi: 'त्योहार' },
                { en: 'General', hi: 'सामान्य' }
              ].map((cat) => (
                <div key={cat.en} className="p-3 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center gap-2">
                  <div className="p-2 bg-gray-50 rounded-full text-india-blue">
                    {getCategoryIcon(cat.en)}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 text-center">{cat.hi}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {gameState === 'QUIZ' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-3xl w-full space-y-6"
          >
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-india-blue/5 rounded-lg text-india-blue">
                  {getCategoryIcon(currentQuestion.category)}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">श्रेणी</p>
                  <p className="text-sm font-semibold text-india-blue">{
                    currentQuestion.category === 'Geography' ? 'भूगोल' :
                    currentQuestion.category === 'History' ? 'इतिहास' :
                    currentQuestion.category === 'Culture' ? 'संस्कृति' :
                    currentQuestion.category === 'Art & Literature' ? 'कला और साहित्य' :
                    currentQuestion.category === 'Festivals & Celebrations' ? 'त्योहार' : 'सामान्य'
                  }</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${timeLeft <= 5 ? 'bg-red-50 border-red-200 text-red-500 animate-pulse' : 'bg-india-blue/5 border-india-blue/10 text-india-blue'}`}>
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-bold tabular-nums">{timeLeft}s</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">प्रश्न</p>
                  <p className="text-sm font-semibold text-india-blue">{currentQuestionIndex + 1} का {filteredQuestions.length}</p>
                </div>
              </div>
            </div>

            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-india-saffron"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / filteredQuestions.length) * 100}%` }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-xl shadow-india-blue/5 border border-gray-50 space-y-8"
              >
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold leading-tight text-gray-800">
                  {currentQuestion.text}
                </h2>

                <motion.div 
                  className="grid gap-3"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.05
                      }
                    }
                  }}
                  initial="hidden"
                  animate="show"
                >
                  {currentQuestion.options.map((option) => {
                    const isCorrect = option === currentQuestion.correctAnswer;
                    const isSelected = option === selectedOption;
                    
                    let buttonClass = "w-full p-5 rounded-2xl text-left transition-all flex items-center justify-between border-2 ";
                    
                    if (!isAnswered) {
                      buttonClass += "border-gray-100 hover:border-india-blue/30 hover:bg-india-blue/5 text-gray-700";
                    } else {
                      if (isCorrect) {
                        buttonClass += "border-india-green bg-india-green/5 text-india-green";
                      } else if (isSelected) {
                        buttonClass += "border-red-500 bg-red-50 text-red-500";
                      } else {
                        buttonClass += "border-gray-50 bg-gray-50 text-gray-400 opacity-50";
                      }
                    }

                    return (
                      <motion.button
                        key={option}
                        variants={{
                          hidden: { opacity: 0, x: -10 },
                          show: { opacity: 1, x: 0 }
                        }}
                        whileHover={!isAnswered ? { scale: 1.01, x: 5 } : {}}
                        whileTap={!isAnswered ? { scale: 0.99 } : {}}
                        animate={
                          isAnswered && isSelected && !isCorrect 
                            ? { x: [0, -5, 5, -5, 5, 0], transition: { duration: 0.4 } }
                            : isAnswered && isCorrect
                            ? { scale: [1, 1.02, 1], transition: { duration: 0.4 } }
                            : {}
                        }
                        onClick={() => handleOptionSelect(option)}
                        disabled={isAnswered}
                        className={buttonClass}
                      >
                        <span className="font-medium">{option}</span>
                        {isAnswered && isCorrect && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            <CheckCircle2 className="w-5 h-5" />
                          </motion.div>
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            <XCircle className="w-5 h-5" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </motion.div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-6 border-t border-gray-100"
                    >
                      <motion.div 
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-india-blue/5 rounded-2xl p-5 space-y-2"
                      >
                        <p className="text-xs font-bold uppercase tracking-wider text-india-blue">क्या आप जानते हैं?</p>
                        <p className="text-gray-600 leading-relaxed">{currentQuestion.explanation}</p>
                      </motion.div>
                      
                      <div className="flex justify-end pt-6">
                        <motion.button
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleNext}
                          className="flex items-center gap-2 px-6 py-3 bg-india-blue text-white rounded-full font-medium transition-all hover:bg-india-blue/90 hover:shadow-lg"
                        >
                          {currentQuestionIndex === filteredQuestions.length - 1 ? 'क्विज़ समाप्त करें' : 'अगला प्रश्न'}
                          <ChevronRight className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {gameState === 'RESULT' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full text-center space-y-8"
          >
            <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-india-blue/10 border border-gray-50 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-india-saffron via-india-white to-india-green" />
              
              <div className="space-y-2">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block p-4 bg-yellow-50 rounded-full text-yellow-500 mb-2"
                >
                  <Trophy className="w-12 h-12" />
                </motion.div>
                <h2 className="text-4xl font-serif font-bold text-gray-800">यात्रा पूरी हुई!</h2>
                <p className="text-gray-500">आपने भारत के अजूबों की खोज की है।</p>
              </div>

              <div className="py-8">
                <div className="relative inline-block">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="58"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-100"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="58"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={364.4}
                      initial={{ strokeDashoffset: 364.4 }}
                      animate={{ strokeDashoffset: 364.4 - (364.4 * score) / filteredQuestions.length }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="text-india-green"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-gray-800">{score}</span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{filteredQuestions.length} में से</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-medium text-gray-600">
                  {score === filteredQuestions.length ? "अविश्वसनीय! आप भारत के सच्चे विशेषज्ञ हैं!" :
                   score >= filteredQuestions.length / 2 ? "बहुत बढ़िया! आपको भारत का अच्छा ज्ञान है।" :
                   "एक अच्छी शुरुआत! भारत के बारे में जानने के लिए और भी बहुत कुछ है।"}
                </p>
                
                <button
                  onClick={handleStart}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-india-blue text-white rounded-2xl font-bold transition-all hover:bg-india-blue/90 hover:shadow-xl active:scale-95"
                >
                  <RotateCcw className="w-5 h-5" />
                  फिर से प्रयास करें
                </button>

                <button
                  onClick={handleShare}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-white text-india-blue border-2 border-india-blue/10 rounded-2xl font-bold transition-all hover:bg-india-blue/5 hover:border-india-blue/30 active:scale-95"
                >
                  <Share2 className="w-5 h-5" />
                  परिणाम साझा करें
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-12 text-center space-y-2 opacity-40 hover:opacity-100 transition-opacity">
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500">भारत की भावना को जानें</p>
        <div className="flex items-center justify-center gap-4">
          <div className="w-8 h-1 bg-india-saffron rounded-full" />
          <div className="w-8 h-1 bg-india-white border border-gray-200 rounded-full" />
          <div className="w-8 h-1 bg-india-green rounded-full" />
        </div>
      </footer>
    </div>
  );
}
