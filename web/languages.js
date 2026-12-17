'use strict';
const words = {
 "See a revised draft →": [
  "പുതിയ കരട് കാണുക →",
  "Puthiya draft kaanam →",
  "नया मसौदा देखें →",
  "Cingak rancangan anyar →"
 ],
 "Next case →": [
  "അടുത്ത ഉദാഹരണം →",
  "Adutha case →",
  "अगला उदाहरण →",
  "Conto selanturné →"
 ],
 "Record my review →": [
  "മറുപടി രേഖപ്പെടുത്തുക →",
  "Marupadi save cheyyuka →",
  "जवाब दर्ज करें →",
  "Simpen pasaut →"
 ],
 "Open workspace ↗": [
  "പ്രവർത്തന ഇടം തുറക്കുക ↗",
  "Workspace thurakkuka ↗",
  "कार्यस्थल खोलें ↗",
  "Buka ruang karya ↗"
 ],
 "Try a case · Fictional": [
  "സാങ്കൽപ്പിക ഉദാഹരണങ്ങൾ",
  "Sankalpika udaharanangal",
  "काल्पनिक उदाहरण",
  "Conto rékaan"
 ],
 "Case": [
  "ഉദാഹരണം",
  "Udaharanam",
  "उदाहरण",
  "Conto"
 ],
 "Check whether the draft captures what you meant.": [
  "നിങ്ങൾ ഉദ്ദേശിച്ചതാണോ കരടിലുള്ളത് എന്ന് നോക്കൂ.",
  "Ningal uddeshichathaano draftil ennu nokku.",
  "देखें कि मसौदे में आपकी बात सही है या नहीं।",
  "Cingak napi rancangan puniki manut sareng tetujon ragane."
 ],
 "What you said": [
  "നിങ്ങൾ പറഞ്ഞത്",
  "Ningal paranjathu",
  "आपने क्या कहा",
  "Raos ragane"
 ],
 "In English · Sample translation": [
  "പരിഭാഷാ ഉദാഹരണം",
  "Paribhasha",
  "अनुवाद का उदाहरण",
  "Conto terjemahan"
 ],
 "Try your own wording ↗": [
  "സ്വന്തം വാക്കുകളിൽ പരീക്ഷിക്കുക ↗",
  "Swantham vaakkukalil try cheyyuka ↗",
  "अपने शब्द आज़माएँ ↗",
  "Coba antuk basa ragane ↗"
 ],
 "Simulated AI draft": [
  "മാതൃകാ AI കരട്",
  "Sample AI draft",
  "उदाहरण AI मसौदा",
  "Conto rancangan AI"
 ],
 "Revised draft": [
  "പുതുക്കിയ കരട്",
  "Puthukkiya draft",
  "संशोधित मसौदा",
  "Rancangan anyar"
 ],
 "Replaces": [
  "പഴയ രൂപം",
  "Pazhaya roopam",
  "पुराना मसौदा",
  "Rancangan dumun"
 ],
 "Does this represent you?": [
  "ഇത് നിങ്ങളുടെ അഭിപ്രായമാണോ?",
  "Ithu ningalude abhiprayamaano?",
  "क्या यह आपकी बात है?",
  "Puniki manut sareng pikayunan ragane?"
 ],
 "What would need to change?": [
  "എന്ത് മാറ്റണം?",
  "Enthu maattanam?",
  "क्या बदलना चाहिए?",
  "Napi patut kaubah?"
 ],
 "Withdraw": [
  "പിൻവലിക്കുക",
  "Pinvalikkuka",
  "वापस लें",
  "Tarik malih"
 ],
 "What the council sees": [
  "സമിതി കാണുന്നത്",
  "Samithi kaanunnathu",
  "परिषद को क्या दिखेगा",
  "Sané kacihnayang ring dewan"
 ],
 "4 contributors · Only explicit answers count": [
  "4 പേർ · നേരിട്ടുള്ള മറുപടികൾ മാത്രം",
  "4 per · Nerittulla marupadikal maathram",
  "4 लोग · केवल स्पष्ट जवाब गिने जाते हैं",
  "4 diri · Wantah pasaut sané cihna kaitung"
 ],
 "The wording changed. All four people must decide again. No one’s previous answer carries over.": [
  "വാചകം മാറി. നാലുപേരും വീണ്ടും മറുപടി നൽകണം. പഴയ മറുപടികൾ ഇവിടെ എണ്ണില്ല.",
  "Vaachakam maari. Naalu perum veendum marupadi nalkanam. Pazhaya marupadikal ennilla.",
  "शब्द बदल गए हैं। चारों को फिर जवाब देना होगा। पुराने जवाब नहीं गिने जाएँगे।",
  "Raos sampun malih. Sami patut masaut malih. Pasaut dumun nénten kaitung."
 ],
 "Compare with the first draft": [
  "ആദ്യ കരടുമായി താരതമ്യം ചെയ്യുക",
  "Aadya draftumaayi thaarathamyam cheyyuka",
  "पहले मसौदे से तुलना करें",
  "Bandingang sareng rancangan kapertama"
 ],
 "Withdraw my V1 review": [
  "ആദ്യ മറുപടി പിൻവലിക്കുക",
  "Aadya marupadi pinvalikkuka",
  "पहला जवाब वापस लें",
  "Tarik pasaut kapertama"
 ],
 "What changed in the summary?": [
  "ചുരുക്കിയപ്പോൾ എന്ത് മാറി?",
  "Churukkiyappol enthu maari?",
  "सारांश में क्या बदला?",
  "Napi sané malih ring ringkesan?"
 ],
 "You haven’t answered yet. You count as unreviewed, even if the summary sounds close.": [
  "നിങ്ങൾ ഇനിയും മറുപടി നൽകിയിട്ടില്ല. അത് സമ്മതമായി കണക്കാക്കില്ല.",
  "Ningal ithuvare marupadi nalkiyilla. Athu sammathamaayi kanakkaakkilla.",
  "आपने अभी जवाब नहीं दिया। इसे सहमति नहीं माना जाएगा।",
  "Ragane durung masaut. Punika nénten kaitung satuju."
 ],
 "Still worth asking": [
  "ഇനിയും ചോദിക്കേണ്ടത്",
  "Iniyum chodikkendathu",
  "एक और सवाल",
  "Pitakén malih"
 ],
 "Read the four original proposals and reviews": [
  "നാലുപേരുടെയും നിർദേശങ്ങളും മറുപടികളും വായിക്കുക",
  "Naaluperudeyum nirdeshangalum marupadikalum vaayikkuka",
  "चारों सुझाव और जवाब पढ़ें",
  "Wacén usul miwah pasaut saking patpat diri"
 ],
 "Why I built Unmerged": [
  "ഞാൻ എന്തിന് Unmerged ഉണ്ടാക്കി",
  "Njaan enthinu Unmerged undaakki",
  "मैंने Unmerged क्यों बनाया",
  "Napi mawinan tiang ngaryanin Unmerged"
 ],
 "In Kerala, a single message can move between Malayalam and English. In the bus example, “koodi” makes all the difference. I want the person who wrote that message to have the last word on what it means.": [
  "കേരളത്തിൽ ഒരു സന്ദേശത്തിൽ തന്നെ മലയാളവും ഇംഗ്ലീഷും കലരാം. ബസിന്റെ ഉദാഹരണത്തിൽ “കൂടി” എന്നൊരു വാക്കാണ് അർഥം മാറ്റുന്നത്. പറഞ്ഞതിന്റെ അർഥം തീരുമാനിക്കാൻ അവസാന വാക്ക് എഴുതിയ ആളുടേതാകണം.",
  "Keralathil oru message-il thanne Malayalavum Englishum kalaraam. Businte udaharanathil “koodi” enna vaakkaanu artham maattunnathu. Avasana vaakku ezhuthiya aaludethaakanam.",
  "केरल में एक ही संदेश में मलयालम और अंग्रेज़ी मिल सकती हैं। बस के उदाहरण में “कूडी” यानी “एक और” से पूरा अर्थ बदलता है। अपनी बात का अर्थ तय करने का हक़ उसी व्यक्ति को होना चाहिए जिसने उसे लिखा है।",
  "Ring Kerala, basa Malayalam miwah Inggris prasida kacampur ring asiki pesen. Ring conto bus, kruna “koodi” ngentosin tegesipun. Tiang meled sang sané nyurat pesen sané mastikayang tegesipun."
 ],
 "Explore the editable market consultation →": [
  "ചന്തയിലെ ചർച്ച തുറക്കുക →",
  "Chanthayile charcha thurakkuka →",
  "बाज़ार की चर्चा खोलें →",
  "Buka rembug pasar →"
 ],
 "Scripted examples. Your practice answers clear on reload.": [
  "മാതൃകകൾ മാത്രം. വീണ്ടും തുറന്നാൽ പരിശീലന മറുപടികൾ മായും.",
  "Sample maathram. Reload cheythaal marupadikal maayum.",
  "अभ्यास के जवाब पेज दोबारा खोलने पर मिट जाएँगे।",
  "Pasaut latihan ilang yéning kaca kabuka malih."
 ],
 "Restart this case": [
  "വീണ്ടും തുടങ്ങുക",
  "Veendum thudanguka",
  "फिर शुरू करें",
  "Wiwitin malih"
 ],
 "Add your condition.": [
  "നിങ്ങളുടെ നിബന്ധന ചേർക്കുക.",
  "Ningalude nibandhana cherkkuka.",
  "अपनी शर्त जोड़ें।",
  "Tambah sarat ragane."
 ],
 "The draft has a related phrase. Check that it means the same thing.": [
  "സമാനമായ പ്രയോഗമുണ്ട്. അർഥം ഒന്നു തന്നെയാണോ എന്ന് നോക്കൂ.",
  "Samaana prayogam undu. Artham onnano ennu nokku.",
  "मिलते शब्द मिले। जाँचें कि अर्थ वही है।",
  "Wénten kruna mirib. Priksa tegesipun."
 ],
 "No matching cue in the draft. Check with the author.": [
  "സമാന പ്രയോഗം കണ്ടില്ല. എഴുതിയ ആളോട് ചോദിക്കുക.",
  "Samaana prayogam kandilla. Ezhuthiya aalodu chodikkuka.",
  "समान संकेत नहीं मिला। लेखक से पूछें।",
  "Nénten wénten kruna mirib. Takénin sang panyurat."
 ],
 "No listed phrases found. The author still needs to check the summary.": [
  "പട്ടികയിലെ വാക്കുകൾ കണ്ടില്ല. എഴുത്തുകാരൻ പരിശോധിക്കണം.",
  "Listile vaakkukal kandilla. Ezhuthiya aal parishodhikkanam.",
  "सूची के शब्द नहीं मिले। लेखक फिर भी जाँचें।",
  "Kruna ring daftar nénten kapanggih. Panyurat patut mriksa."
 ],
 "Local phrase list only. This cannot determine intent or permission.": [
  "പരിമിതമായ വാക്കുകളുടെ പട്ടിക. ഉദ്ദേശമോ അനുമതിയോ നിർണയിക്കാനാവില്ല.",
  "Cheriya word list aanu. Uddeshamo anumathiyo theerumaanikkaan pattilla.",
  "यह सिर्फ़ शब्दों की सूची है। इससे मंशा या अनुमति तय नहीं होती।",
  "Wantah daftar kruna. Nénten prasida mastikayang tetujon utawi idin."
 ],
 "Check your own example": [
  "സ്വന്തം ഉദാഹരണം പരിശോധിക്കുക",
  "Swantham udaharanam parishodhikkuka",
  "अपना उदाहरण जाँचें",
  "Priksa conto ragane"
 ],
 "Try removing “only if” or “jangan”. Use fictional text. Nothing here is sent or saved.": [
  "“എങ്കിൽ മാത്രം” നീക്കി നോക്കൂ. സാങ്കൽപ്പിക വാചകം ഉപയോഗിക്കുക. ഒന്നും അയയ്ക്കുകയോ സൂക്ഷിക്കുകയോ ഇല്ല.",
  "“enkil mathram” maatti nokku. Sample text upayogikkuka. Onnum save cheyyilla.",
  "“तभी” हटाकर देखें। काल्पनिक वाक्य लिखें। कुछ भेजा या सहेजा नहीं जाता।",
  "Coba icalang “yéning”. Anggén conto rékaan. Nénten kakirim utawi kasimpen."
 ],
 "Original words": [
  "യഥാർഥ വാക്കുകൾ",
  "Yathaartha vaakkukal",
  "मूल शब्द",
  "Kruna asli"
 ],
 "Proposed summary": [
  "നിർദേശിച്ച സംഗ്രഹം",
  "Nirdeshicha samgraham",
  "प्रस्तावित सारांश",
  "Usul ringkesan"
 ],
 "Storage unavailable. Changes last until reload.": [
  "മാറ്റങ്ങൾ സൂക്ഷിക്കാനായില്ല.",
  "Save cheyyaan pattiyilla.",
  "बदलाव सहेजे नहीं जा सके।",
  "Nénten prasida kasimpen."
 ],
 "Submitted source": [
  "ഉറവിടം",
  "Uravidam",
  "स्रोत",
  "Sumber"
 ],
 "Only authors of the linked proposals can review this statement.": [
  "ബന്ധപ്പെട്ട നിർദേശങ്ങൾ എഴുതിയവർക്ക് മാത്രം മറുപടി നൽകാം.",
  "Bandhappetta nirdeshangal ezhuthiyavarkku maathram marupadi nalkaam.",
  "सिर्फ़ जुड़े सुझावों के लेखक जवाब दे सकते हैं।",
  "Wantah panyurat usul sané kasambung prasida masaut."
 ],
 "Your review": [
  "നിങ്ങളുടെ മറുപടി",
  "Ningalude marupadi",
  "आपका जवाब",
  "Pasaut ragane"
 ],
 "Change review": [
  "മറുപടി മാറ്റുക",
  "Marupadi maattuka",
  "जवाब बदलें",
  "Ubah pasaut"
 ],
 "Condition or correction": [
  "നിബന്ധന അല്ലെങ്കിൽ തിരുത്തൽ",
  "Nibandhana allenkil thiruthal",
  "शर्त या सुधार",
  "Sarat utawi paobahan"
 ],
 "Required for conditional support": [
  "നിബന്ധനയോടെയുള്ള പിന്തുണയ്ക്ക് നിർബന്ധം",
  "Nibandhanayundenkil nirbandham",
  "सशर्त समर्थन के लिए ज़रूरी",
  "Patut yéning wénten sarat"
 ],
 "Your response and note are visible to the group.": [
  "സംഘത്തിന് മറുപടിയും കുറിപ്പും കാണാം.",
  "Groupinu marupadiyum kurippum kaanaam.",
  "समूह आपका जवाब और टिप्पणी देख सकता है।",
  "Krama prasida nyingakin pasaut miwah catetan."
 ],
 "Save review": [
  "മറുപടി സൂക്ഷിക്കുക",
  "Marupadi save cheyyuka",
  "जवाब सहेजें",
  "Simpen pasaut"
 ],
 "Cancel": [
  "റദ്ദാക്കുക",
  "Raddaakkuka",
  "रद्द करें",
  "Batal"
 ],
 "Statement": [
  "പ്രസ്താവന",
  "Prasthaavana",
  "कथन",
  "Pernyataan"
 ],
 "History": [
  "ചരിത്രം",
  "Charithram",
  "इतिहास",
  "Riwayat"
 ],
 "Revise": [
  "തിരുത്തുക",
  "Thiruthuka",
  "संशोधन करें",
  "Ubah"
 ],
 "Which phrases deserve a second look?": [
  "ഏതൊക്കെ വാക്കുകൾ വീണ്ടും നോക്കണം?",
  "Ethu vaakkukal veendum nokkanam?",
  "किन शब्दों को फिर देखें?",
  "Kruna napi patut kapriksa malih?"
 ],
 "Linked proposals": [
  "ബന്ധപ്പെട്ട നിർദേശങ്ങൾ",
  "Bandhappetta nirdeshangal",
  "जुड़े सुझाव",
  "Usul kasambung"
 ],
 "No statements yet": [
  "പ്രസ്താവനകളില്ല",
  "Prasthaavanakal illa",
  "अभी कोई कथन नहीं",
  "Durung wénten pernyataan"
 ],
 "Add proposals first. A facilitator can group them into a statement.": [
  "ആദ്യം നിർദേശങ്ങൾ ചേർക്കുക. ഏകോപകന് അവ ചേർത്ത് പ്രസ്താവന ഉണ്ടാക്കാം.",
  "Aadyam nirdeshangal cherkkuka. Facilitatorinu ava cherkkaam.",
  "पहले सुझाव जोड़ें। संचालक उनसे कथन बना सकते हैं।",
  "Tambah usul dumun. Fasilitator prasida ngaryanin pernyataan."
 ],
 "reviewed": [
  "പരിശോധിച്ചു",
  "Parishodhichu",
  "जवाब मिले",
  "kapriksa"
 ],
 "One proposal can appear under several topics. Keywords suggest topics. Only authors can confirm support.": [
  "ഒരു നിർദേശം പല വിഷയങ്ങളിലും വരാം. വാക്കുകൾ വിഷയം സൂചിപ്പിക്കും. പിന്തുണ എഴുത്തുകാർ ഉറപ്പാക്കണം.",
  "Oru nirdesham pala vishayangalil varaam. Pinthuna ezhuthiyavar urappaakkanam.",
  "एक सुझाव कई विषयों में आ सकता है। शब्द विषय बताते हैं। समर्थन की पुष्टि लेखक करते हैं।",
  "Asiki usul prasida ring makudang topik. Panyurat sané mastikayang dukungan."
 ],
 "Draft statement": [
  "കരട് തയ്യാറാക്കുക",
  "Draft undaakkuka",
  "मसौदा बनाएं",
  "Ngaryanin rancangan"
 ],
 "Are any proposals missing?": [
  "നിർദേശം വിട്ടുപോയോ?",
  "Nirdesham vittupoyo?",
  "कोई सुझाव छूटा है?",
  "Wénten usul kantun?"
 ],
 "outside all current statements.": [
  "നിലവിലെ പ്രസ്താവനകളിൽ ഉൾപ്പെട്ടിട്ടില്ല.",
  "Nilavile prasthaavanakalil illa.",
  "मौजूदा कथनों से बाहर हैं।",
  "durung kasambung."
 ],
 "Check missing proposals": [
  "വിട്ടുപോയവ കാണുക",
  "Vittupoyava kaanuka",
  "छूटे सुझाव देखें",
  "Cingak usul sané kantun"
 ],
 "Draft from these proposals": [
  "ഇവ ചേർത്ത് കരട് ഉണ്ടാക്കുക",
  "Iva cherthu draft undaakkuka",
  "इनसे मसौदा बनाएं",
  "Ngaryanin rancangan saking usul puniki"
 ],
 "A link means the author was included for review. It does not mean agreement.": [
  "ഉൾപ്പെടുത്തിയത് പരിശോധനയ്ക്കാണ്. അത് സമ്മതമല്ല.",
  "Cherthathu parishodhanaykkaanu. Athu sammathamalla.",
  "जोड़ने का अर्थ समीक्षा का अवसर है। इससे सहमति तय नहीं होती।",
  "Kasambung mangda kapriksa. Punika nénten maarti satuju."
 ],
 "One response per linked author per statement. Silence is never counted as support. Downloads omit names, notes and proposal text.": [
  "ഒരു പ്രസ്താവനയിൽ ഒരാൾക്ക് ഒരു മറുപടി. മൗനം സമ്മതമല്ല. ഡൗൺലോഡിൽ പേരും കുറിപ്പും നിർദേശത്തിന്റെ വാചകവും ഉണ്ടാകില്ല.",
  "Oraalinu oru marupadi. Maunam sammathamalla. Downloadil perum kurippum nirdeshavum illa.",
  "हर कथन पर हर लेखक का एक जवाब। मौन सहमति नहीं है। डाउनलोड में नाम, टिप्पणियाँ और मूल सुझाव नहीं हैं।",
  "Asiki pasaut saben panyurat ring asiki pernyataan. Meneng nénten satuju. Unduhan tan madaging aran, catetan miwah teks usul."
 ],
 "authors": [
  "എഴുത്തുകാർ",
  "Ezhuthukaar",
  "लेखक",
  "panyurat"
 ],
 "View responses and sources": [
  "മറുപടികളും ഉറവിടങ്ങളും",
  "Marupadikalum uravidangalum",
  "जवाब और स्रोत देखें",
  "Cingak pasaut miwah sumber"
 ],
 "Statements": [
  "പ്രസ്താവനകൾ",
  "Prasthaavanakal",
  "कथन",
  "Pernyataan"
 ],
 "Proposals": [
  "നിർദേശങ്ങൾ",
  "Nirdeshangal",
  "सुझाव",
  "Usul"
 ],
 "Report": [
  "റിപ്പോർട്ട്",
  "Report",
  "रिपोर्ट",
  "Laporan"
 ],
 "Market waste": [
  "ചന്തയിലെ മാലിന്യം",
  "Chanthayile maalinyam",
  "बाज़ार का कचरा",
  "Luu ring pasar"
 ],
 "← Guided cases": [
  "← ഉദാഹരണങ്ങൾ",
  "← Udaharanangal",
  "← उदाहरण",
  "← Conto"
 ],
 "Refresh": [
  "പുതുക്കുക",
  "Puthukkuka",
  "ताज़ा करें",
  "Anyarang"
 ],
 "Exit": [
  "പുറത്തുകടക്കുക",
  "Purathu kadakkuka",
  "बाहर निकलें",
  "Pesu"
 ],
 "Facilitator": [
  "ഏകോപകൻ",
  "Facilitator",
  "संचालक",
  "Fasilitator"
 ],
 "Private workspace": [
  "സ്വകാര്യ ഇടം",
  "Swaakarya idam",
  "निजी कार्यस्थल",
  "Ruang pribadi"
 ],
 "Interactive demo · Fictional data": [
  "ഡെമോ · സാങ്കൽപ്പിക വിവരങ്ങൾ",
  "Demo · Sample data",
  "डेमो · काल्पनिक डेटा",
  "Demo · Data rékaan"
 ],
 "Community consultation": [
  "പൊതുചർച്ച",
  "Pothucharcha",
  "सामुदायिक चर्चा",
  "Rembug krama"
 ],
 "proposals": [
  "നിർദേശങ്ങൾ",
  "nirdeshangal",
  "सुझाव",
  "usul"
 ],
 "languages": [
  "ഭാഷകൾ",
  "bhaashakal",
  "भाषाएँ",
  "basa"
 ],
 "awaiting your review": [
  "മറുപടി കാത്തിരിക്കുന്നു",
  "marupadi kaathirikkunnu",
  "आपके जवाब की प्रतीक्षा में",
  "ngantos pasaut"
 ],
 "Does “only if” mean “yes”? Compare Ayu’s proposal with the statement. Try Revise to see how a change affects everyone’s review.": [
  "“എങ്കിൽ മാത്രം” എന്നത് സമ്മതമാണോ? ആയുവിന്റെ നിർദേശം വായിച്ച് കരട് തിരുത്തി നോക്കൂ.",
  "“Enkil maathram” sammathamaano? Ayuvinte nirdesham vaayichu draft thiruthi nokku.",
  "क्या “तभी” का मतलब “हाँ” है? आयु का सुझाव पढ़कर मसौदा बदलकर देखें।",
  "“Yéning” punika satuju? Wacén usul Ayu tur coba ubah rancangan."
 ],
 "Print": [
  "അച്ചടിക്കുക",
  "Print",
  "प्रिंट करें",
  "Cetak"
 ],
 "+ Proposal": [
  "+ നിർദേശം",
  "+ Nirdesham",
  "+ सुझाव",
  "+ Usul"
 ],
 "+ Statement": [
  "+ പ്രസ്താവന",
  "+ Prasthaavana",
  "+ कथन",
  "+ Pernyataan"
 ],
 "Visible to everyone in this room.": [
  "എല്ലാ അംഗങ്ങൾക്കും കാണാം.",
  "Ella angangalkkum kaanaam.",
  "सभी सदस्य देख सकते हैं।",
  "Sami krama prasida nyingakin."
 ],
 "Stored in this browser only. Switch participants above to try a review.": [
  "ഈ ബ്രൗസറിൽ മാത്രം. മുകളിൽ ആളെ മാറ്റി നോക്കൂ.",
  "Ee browseril maathram. Mukalil aale maatti nokku.",
  "सिर्फ़ इस ब्राउज़र में। ऊपर से प्रतिभागी बदलें।",
  "Wantah ring browser puniki. Gantos peserta ring duur."
 ],
 "Reset demo": [
  "ഡെമോ പുനഃക്രമീകരിക്കുക",
  "Demo reset cheyyuka",
  "डेमो रीसेट करें",
  "Ulang demo"
 ],
 "Review saved": [
  "മറുപടി സൂക്ഷിച്ചു",
  "Marupadi save cheythu",
  "जवाब सहेजा गया",
  "Pasaut kasimpen"
 ],
 "Please add your condition.": [
  "നിബന്ധന ചേർക്കുക.",
  "Nibandhana cherkkuka.",
  "शर्त जोड़ें।",
  "Tambah sarat."
 ],
 "Add proposal": [
  "നിർദേശം ചേർക്കുക",
  "Nirdesham cherkkuka",
  "सुझाव जोड़ें",
  "Tambah usul"
 ],
 "Original language": [
  "മൂലഭാഷ",
  "Moola bhaasha",
  "मूल भाषा",
  "Basa asli"
 ],
 "Your own proposal": [
  "നിങ്ങളുടെ നിർദേശം",
  "Ningalude nirdesham",
  "आपका सुझाव",
  "Usul ragane"
 ],
 "Source URL (optional, HTTPS)": [
  "ഉറവിട ലിങ്ക് (ഐച്ഛികം, HTTPS)",
  "Uravidam link (optional, HTTPS)",
  "स्रोत लिंक (वैकल्पिक, HTTPS)",
  "Tautan sumber (pilihan, HTTPS)"
 ],
 "Submit only your own words. Everyone in the room can read them. Source links are unverified.": [
  "സ്വന്തം വാക്കുകൾ മാത്രം നൽകുക. എല്ലാവർക്കും കാണാം. ലിങ്കുകൾ പരിശോധിച്ചിട്ടില്ല.",
  "Swantham vaakkukal maathram. Ellaavarkkum kaanaam. Links parishodhichittilla.",
  "अपने शब्द लिखें। सभी सदस्य पढ़ सकते हैं। लिंक सत्यापित नहीं हैं।",
  "Anggén kruna ragane. Sami prasida maca. Tautan durung kapriksa."
 ],
 "Proposal added": [
  "നിർദേശം ചേർത്തു",
  "Nirdesham cherthu",
  "सुझाव जोड़ा गया",
  "Usul katambah"
 ],
 "Revise statement": [
  "പ്രസ്താവന തിരുത്തുക",
  "Prasthaavana thiruthuka",
  "कथन बदलें",
  "Ubah pernyataan"
 ],
 "New statement": [
  "പുതിയ പ്രസ്താവന",
  "Puthiya prasthaavana",
  "नया कथन",
  "Pernyataan anyar"
 ],
 "Only linked authors can respond. A new version starts with no endorsements.": [
  "ബന്ധപ്പെട്ട എഴുത്തുകാർക്ക് മാത്രം മറുപടി നൽകാം. പുതിയ പതിപ്പിൽ പഴയ പിന്തുണ ഉണ്ടാകില്ല.",
  "Bandhappetta ezhuthukaarkku maathram marupadi nalkaam. Puthiya pathippil pazhaya pinthuna illa.",
  "सिर्फ़ जुड़े लेखक जवाब दे सकते हैं। नए संस्करण में पुराना समर्थन नहीं गिना जाएगा।",
  "Wantah panyurat kasambung prasida masaut. Versi anyar nénten ngitung dukungan dumun."
 ],
 "Try Ayu’s condition": [
  "ആയുവിന്റെ നിബന്ധന പരീക്ഷിക്കുക",
  "Ayuvinte nibandhana nokku",
  "आयु की शर्त आज़माएँ",
  "Coba sarat Ayu"
 ],
 "Draft with local AI": [
  "ലോക്കൽ AI ഉപയോഗിക്കുക",
  "Local AI upayogikkuka",
  "स्थानीय AI से मसौदा",
  "Anggén AI lokal"
 ],
 "Exact wording": [
  "കൃത്യമായ വാചകം",
  "Krithyamaaya vaachakam",
  "सटीक शब्द",
  "Raos sané patut"
 ],
 "Send for review": [
  "പരിശോധനയ്ക്ക് അയയ്ക്കുക",
  "Parishodhanaykku ayakkuka",
  "समीक्षा के लिए भेजें",
  "Kirim mangda kapriksa"
 ],
 "Ready for review": [
  "പരിശോധനയ്ക്ക് തയ്യാർ",
  "Parishodhanaykku thayyaar",
  "समीक्षा के लिए तैयार",
  "Sayaga kapriksa"
 ],
 "Withdraw this review?": [
  "മറുപടി പിൻവലിക്കണോ?",
  "Marupadi pinvalikkano?",
  "जवाब वापस लें?",
  "Tarik pasaut?"
 ],
 "Review withdrawn": [
  "മറുപടി പിൻവലിച്ചു",
  "Marupadi pinvalichu",
  "जवाब वापस लिया",
  "Pasaut katarik"
 ],
 "Version history": [
  "പതിപ്പുകളുടെ ചരിത്രം",
  "Pathippukalude charithram",
  "संस्करण इतिहास",
  "Riwayat versi"
 ],
 "Withdraw my review": [
  "എന്റെ മറുപടി പിൻവലിക്കുക",
  "Ente marupadi pinvalikkuka",
  "मेरा जवाब वापस लें",
  "Tarik pasaut tiang"
 ],
 "Sources and reviews": [
  "ഉറവിടങ്ങളും മറുപടികളും",
  "Uravidangalum marupadikalum",
  "स्रोत और जवाब",
  "Sumber miwah pasaut"
 ],
 "Ban single-use plastic bags once small vendors can afford alternatives.": [
  "ചെറുകിട കച്ചവടക്കാർക്ക് പകരം സഞ്ചികൾ വാങ്ങാനാകുമ്പോൾ മാത്രം ഒറ്റത്തവണ ഉപയോഗിക്കുന്ന പ്ലാസ്റ്റിക് സഞ്ചികൾ നിരോധിക്കുക.",
  "Cherukida kachavadakkaarkku pakaram sanchikal vaangaanaakumbol maathram plastic sanchikal nirodhikkuka.",
  "छोटे दुकानदार जब विकल्प खरीद सकें तभी एक बार इस्तेमाल होने वाली प्लास्टिक थैलियों पर रोक लगाएँ।",
  "Larang kantong plastik sekali pakai yéning dagang alit sampun prasida numbas gantinipun."
 ],
 "Erase all local demo changes?": [
  "ഡെമോയിലെ മാറ്റങ്ങൾ മായ്ക്കണോ?",
  "Demo maattangal maaykkano?",
  "डेमो के बदलाव मिटाएँ?",
  "Icalang paobahan demo?"
 ]
};
const scripts = [
 [
  "അവസാന ബസ്",
  "Avasana bus",
  "आखिरी बस",
  "Bus panguntat"
 ],
 [
  "വൈകിട്ട് ആറിന്റെ ബസ് വേണ്ടെന്ന് വയ്ക്കുമോ?",
  "Vaikittu aarinte bus vendennu vaykkumo?",
  "क्या आप शाम 6 बजे की बस छोड़ देंगे?",
  "Ragane purun bus jam 6 sanja kaicalang?"
 ],
 [
  "കോളേജ് ബസ് സമയം മാറ്റുകയാണ്. നിങ്ങൾ പഠനം കഴിഞ്ഞു ജോലിക്ക് പോകുന്ന അനു ആണ്.",
  "College bus samayam maattukayaanu. Ningal class kazhinju jolikku pokunna Anu aanu.",
  "कॉलेज बस का समय बदल रहा है। आप अनु हैं और कक्षा के बाद काम पर जाती हैं।",
  "Kampus jagi ngentosin jadwal bus. Ragane Anu sané makarya sasampun kuliah."
 ],
 [
  "ഒരു ബസ് കൂടി ചോദിച്ചപ്പോൾ പഴയ ബസ് മാറ്റി. അനുവിന് ജോലിക്ക് പോകാനുള്ള ബസ് നഷ്ടപ്പെടും.",
  "Oru bus koodi chodichappol pazhaya bus maatti. Anuvinu jolikku pokaan bus illaathaakum.",
  "एक और बस माँगने पर पुरानी बस हटा दी गई। अनु की काम पर जाने वाली बस छूट जाएगी।",
  "Nunas tambahan bus, nanging bus dumun kaicalang. Anu nénten polih bus ka genah makarya."
 ],
 [
  "നിരക്ക് കൂട്ടാതെ ഒരു സർവീസ് കൂടി നടത്താമോ?",
  "Nirakku koottaathe oru service koodi nadathaamo?",
  "क्या किराया बढ़ाए बिना एक और बस चल सकती है?",
  "Prasida nambah bus tan ngunggahang ongkos?"
 ],
 [
  "എട്ടിന് ഒരു ബസ് കൂടി വേണം. ~ആറിന്റെ ബസ് മാറ്റരുത്.",
  "8 manikku oru bus koodi venam. ~6 manikkulla bus maattaruthu.",
  "8 बजे एक और बस चाहिए। ~6 बजे की बस मत हटाइए।",
  "Perlu bus malih asiki jam 8. ~Sampunang ngentosin bus jam 6."
 ],
 [
  "ആറിന്റെ ബസ് എട്ടിലേക്ക് മാറ്റുക.",
  "Aarinte bus ettilekku maattuka.",
  "6 बजे की बस 8 बजे चलाएँ।",
  "Gantos bus jam 6 dados jam 8."
 ],
 [
  "ആറിന്റെ ബസ് നിലനിർത്തി എട്ടിന് ഒന്നുകൂടി ഓടിക്കുക.",
  "Aarinte bus nilanirthi ettinu onnukoodi odikkuka.",
  "6 बजे की बस रखें और 8 बजे दूसरी चलाएँ।",
  "Tetepang bus jam 6 tur tambah bus jam 8."
 ],
 [
  "ചന്തയിലെ സഞ്ചികൾ",
  "Chanthayile sanchikal",
  "बाज़ार की थैलियाँ",
  "Kantong pasar"
 ],
 [
  "നാളെ മുതൽ പ്ലാസ്റ്റിക് നിരോധിക്കാമോ?",
  "Naale muthal plastic nirodhikkaamo?",
  "क्या कल से प्लास्टिक पर रोक लग सकती है?",
  "Prasida nglarang plastik mulai mani?"
 ],
 [
  "യുവജനസമിതി മാലിന്യത്തെക്കുറിച്ച് അഭിപ്രായം തേടുന്നു. നിങ്ങൾ കുടുംബത്തിന്റെ ഭക്ഷണക്കടയിൽ സഹായിക്കുന്ന ആയു ആണ്.",
  "Yuvajana samithi maalinyathekurichu chodikkunnu. Ningal veettukaarude kadayil sahaayikkunna Ayu aanu.",
  "युवा परिषद कचरे पर सुझाव ले रही है। आप आयु हैं और परिवार की दुकान में मदद करती हैं।",
  "Sekaa teruna nunas usul indik luu. Ragane Ayu sané nulungin kulawarga ring warung."
 ],
 [
  "“അസൽ” എന്നത് ഒരു നിബന്ധനയാണ്. നാളെയെന്ന സമയപരിധി അത് ഉറപ്പാക്കില്ല.",
  "“Asal” oru nibandhanayaanu. Naale athu urappaakilla.",
  "“Asal” एक शर्त है। कल की तारीख उससे जुड़ी गारंटी नहीं देती।",
  "“Asal” punika sarat. Batas mani nénten mastikayang sarat punika."
 ],
 [
  "ഒരു സഞ്ചിക്ക് എത്ര രൂപ ചെലവാക്കാനാകും?",
  "Oru sanchikku ethra chelavaakkaanaakum?",
  "छोटे दुकानदार एक थैली पर कितना खर्च कर सकते हैं?",
  "Akuda ajin kantong sané prasida katumbas dagang alit?"
 ],
 [
  "പ്ലാസ്റ്റിക് സഞ്ചി നിരോധിക്കാം, ~ചെറുകിട കച്ചവടക്കാർക്ക് പകരമുള്ളത് വാങ്ങാനാകുമെങ്കിൽ മാത്രം.",
  "Plastic sanchi nirodhikkaam, ~cherukida kachavadakkaarkku pakaram vaangaan pattum enkil mathram.",
  "प्लास्टिक थैलियों पर रोक तभी लगे ~जब छोटे दुकानदार विकल्प खरीद सकें।",
  "Tiang satuju kantong plastik kalarang, ~yéning dagang alit prasida numbas gantinipun."
 ],
 [
  "നാളെ മുതൽ ചന്തയിൽ പ്ലാസ്റ്റിക് സഞ്ചികൾ നിരോധിക്കുക.",
  "Naale muthal chanthayil plastic sanchikal nirodhikkuka.",
  "कल से बाज़ार में प्लास्टिक की थैलियाँ बंद करें।",
  "Larang kantong plastik ring pasar mulai mani."
 ],
 [
  "ചെറുകിട വ്യാപാരികൾക്ക് പകരം സഞ്ചികൾ വാങ്ങാനാകുമ്പോൾ നിരോധിക്കുക.",
  "Cherukida vyaapaarikalkku pakaram sanchikal vaangaanaakumbol nirodhikkuka.",
  "छोटे दुकानदार जब विकल्प खरीद सकें तभी रोक लगाएँ।",
  "Larang kantong plastik yéning dagang alit prasida numbas gantinipun."
 ],
 [
  "ശബ്ദസന്ദേശങ്ങൾ",
  "Voice notes",
  "आवाज़ के संदेश",
  "Pesen suara"
 ],
 [
  "സമിതിക്ക് നിങ്ങളുടെ ശബ്ദം പ്രസിദ്ധീകരിക്കാമോ?",
  "Samithikku ningalude shabdam prasiddheekarikkaamo?",
  "क्या परिषद आपकी आवाज़ प्रकाशित कर सकती है?",
  "Dewan dados nyebarang suara ragane?"
 ],
 [
  "തെരുവിലെ ഇരുട്ടിനെപ്പറ്റി യുവാക്കൾ ശബ്ദസന്ദേശം അയക്കുന്നു. നിങ്ങൾ സുരക്ഷയും സ്വകാര്യതയും ആഗ്രഹിക്കുന്ന നൂർ ആണ്.",
  "Theruvile iruttineppatti yuvakkal voice note ayakkunnu. Ningal surakshayum privacyum aagrahikkunna Nur aanu.",
  "युवा अँधेरी सड़कों पर आवाज़ के संदेश भेज रहे हैं। आप नूर हैं और सुरक्षा के साथ निजता चाहती हैं।",
  "Para yowana ngirim pesen suara indik margi peteng. Ragane Nur sané meled aman miwah privasi."
 ],
 [
  "ആശയം അറിയിക്കാൻ അനുമതി നൽകിയാൽ ശബ്ദം പ്രസിദ്ധീകരിക്കാമെന്നില്ല. ഓരോരുത്തരും സ്വന്തം അനുമതി നൽകണം.",
  "Aashayam parayaanulla anumathi shabdam publish cheyyaanulla anumathiyalla. Oro aalum sammathikkanam.",
  "सुझाव साझा करने की अनुमति से आवाज़ प्रकाशित करने की अनुमति नहीं मिलती। हर व्यक्ति अपनी अनुमति खुद देता है।",
  "Idin nyobyahang usul nénten maarti idin nyebarang suara. Saben diri patut ngicen idin."
 ],
 [
  "എഴുത്ത് ആര് വായിക്കും? റെക്കോർഡിങ് എപ്പോൾ മായ്ക്കും?",
  "Aaru vaayikkum? Recording eppol maaykkum?",
  "लिखित सुझाव कौन पढ़ेगा और रिकॉर्डिंग कब मिटेगी?",
  "Sira sané maca usul lan pidan rekaman kaicalang?"
 ],
 [
  "എന്റെ നിർദേശം സമിതിയെ അറിയിക്കുക, ~പക്ഷേ എന്റെ ശബ്ദം അപ്‌ലോഡ് ചെയ്യരുത്.",
  "Ente nirdesham samithiye ariyikkuka, ~pakshe ente voice upload cheyyaruthu.",
  "मेरा सुझाव परिषद को दें, ~लेकिन मेरी आवाज़ की रिकॉर्डिंग अपलोड न करें।",
  "Aturang usul tiang ring dewan, ~nanging sampunang unggah rekaman suara tiang."
 ],
 [
  "എല്ലാവരുടെയും ശബ്ദസന്ദേശം സമിതിയുടെ വെബ്സൈറ്റിൽ പ്രസിദ്ധീകരിക്കുക.",
  "Ellavarudeyum voice note samithiyude websiteil publish cheyyuka.",
  "सभी के मूल संदेश परिषद की वेबसाइट पर प्रकाशित करें।",
  "Unggah pesen suara sami ring situs dewan."
 ],
 [
  "റെക്കോർഡിങ് പ്രസിദ്ധീകരിക്കാതെ നിർദേശങ്ങൾ എഴുതി നൽകുക.",
  "Recording publish cheyyaathe nirdeshangal ezhuthi nalkuka.",
  "रिकॉर्डिंग प्रकाशित किए बिना लिखित सुझाव भेजें।",
  "Kirim usul tinulis ring dewan tanpa nyebarang rekaman."
 ],
 [
  "സമ്മതം~നിബന്ധനയോടെ~എതിർപ്പ്~വേറിട്ട്~പരിശോധിച്ചിട്ടില്ല",
  "Sammatham~Nibandhanayode~Ethirppu~Verittu~Nokkiyilla",
  "सहमत~सशर्त~असहमत~अलग~जवाब बाकी",
  "Satuju~Masarat~Nénten satuju~Pisah~Durung masaut"
 ],
 [
  "സമ്മതിക്കുന്നു~എങ്കിൽ മാത്രം…~യോജിക്കുന്നില്ല~എന്റെ ആശയം വേറിട്ട് വയ്ക്കുക",
  "Sammathikkunnu~Enkil mathram…~Yojikkunnilla~Ente aashayam verittu vaykkuka",
  "सहमत हूँ~तभी जब…~असहमत हूँ~मेरा सुझाव अलग रखें",
  "Tiang satuju~Yéning…~Tiang nénten satuju~Pisahang usul tiang"
 ],
 [
  "പ്ലാസ്റ്റിക് സഞ്ചി~റീഫിൽ കേന്ദ്രം~പാക്കറ്റ് മടക്കൽ~ഭക്ഷണാവശിഷ്ടം~ഗതാഗതം~ശബ്ദവും സ്വകാര്യതയും~മറ്റുള്ളവ",
  "Plastic sanchi~Refill kendram~Packet madakkal~Bhakshanaavashishtam~Gathaagatham~Shabdavum privacyum~Mattullava",
  "प्लास्टिक थैलियाँ~रीफिल केंद्र~पैकेजिंग वापसी~खाद्य कचरा~परिवहन~आवाज़ और निजता~अन्य",
  "Kantong plastik~Genah isi ulang~Pangulihan kemasan~Luu ajengan~Transportasi~Suara miwah privasi~Lianan"
 ]
];
const languageNames={en:'English',ml:'മലയാളം','ml-Latn':'Manglish',hi:'हिन्दी',id:'Bahasa Indonesia',ban:'Basa Bali · Beta'};
const localeIndex=()=>['ml','ml-Latn','hi','ban'].indexOf(lang);
const localRow=n=>scripts[n][localeIndex()];
function languageOptions(){
  return Object.entries(languageNames).map(([code,name])=>
    `<option lang="${code}" value="${code}" ${lang===code?'selected':''}>${name}</option>`).join('');
}
function picker(){
  return `<label class="lang-select"><select id="languagePicker" aria-label="Language · ഭാഷ · भाषा · Bahasa">${languageOptions()}</select></label>`;
}
const busTexts={
  en:['One bus route, six languages','Add an 8 pm bus and keep the 6 pm bus.','I work until 7. I need an 8 pm bus.','Keep the 6 pm bus. I work at 7.','Add another trip only if the fare stays the same.','I would prefer a 7 pm bus instead.','Who will pay for the second bus?','Keep the 6 pm bus and add one more at 8.'],
  ml:['ഒരു ബസ് റൂട്ട്, ആറു ഭാഷകൾ','ആറിന്റെ ബസ് നിലനിർത്തി എട്ടിന് മറ്റൊരു ബസ് ഓടിക്കുക.','ഏഴുവരെ ജോലി ഉണ്ട്. എട്ടിന്റെ ബസ് വേണം.','ആറിന്റെ ബസ് നിലനിർത്തണം. ഏഴിന് ജോലിയുണ്ട്.','നിരക്ക് കൂടില്ലെങ്കിൽ മാത്രം ഒരു സർവീസ് കൂടി വേണം.','പകരം ഏഴിന് ബസ് കിട്ടിയാൽ മതി.','രണ്ടാമത്തെ ബസിന്റെ ചെലവ് ആര് വഹിക്കും?','ആറിന്റെ ബസ് മാറ്റാതെ എട്ടിന് ഒന്നു കൂടി വേണം.'],
  'ml-Latn':['Oru bus route, aaru bhaashakal','Aarinte bus nilanirthi ettinu oru bus koodi odikkuka.','Ezhumani vare joli undu. Ettinte bus venam.','Aarinte bus nilanirthanam. Ezhinu joliyundu.','Fare koodilla enkil mathram oru trip koodi venam.','Pakaram ezhinu bus kittiyaal mathi.','Randaamathe businte chelavu aaru vahikkum?','Aarinte bus maattaathe ettinu onnu koodi venam.'],
  hi:['एक बस मार्ग, छह भाषाएँ','6 बजे की बस रखें और 8 बजे दूसरी बस चलाएँ।','मैं 7 बजे तक काम करता हूँ। मुझे 8 बजे बस चाहिए।','6 बजे की बस रखें। मुझे 7 बजे काम पर जाना है।','दूसरी बस तभी चलाएँ जब किराया न बढ़े।','मुझे इसके बजाय 7 बजे की बस चाहिए।','दूसरी बस का खर्च कौन उठाएगा?','6 बजे की बस रखें और 8 बजे एक और चलाएँ।'],
  id:['Satu rute bus, enam bahasa','Pertahankan bus pukul 18.00 dan tambahkan bus pukul 20.00.','Saya bekerja sampai pukul 19.00. Saya perlu bus pukul 20.00.','Pertahankan bus pukul 18.00. Saya bekerja pukul 19.00.','Tambah perjalanan hanya jika tarif tidak naik.','Saya lebih suka bus pukul 19.00.','Siapa yang akan membayar biaya bus kedua?','Pertahankan bus pukul 18.00 dan tambah satu lagi pukul 20.00.'],
  ban:['Asiki rute bus, nem basa','Tetepang bus jam 6 tur tambah bus jam 8.','Tiang makarya ngantos jam 7. Tiang perlu bus jam 8.','Tetepang bus jam 6. Tiang makarya jam 7.','Tambah bus yéning ongkos nénten munggah.','Tiang langkung seneng bus jam 7.','Sira sané jagi mayah bus kaping kalih?','Tetepang bus jam 6 tur tambah malih asiki jam 8.']
};
let busMode=false,busSession=null,marketSession=null;
const busLabel=()=>busTexts[lang][0];
const busSummary=()=>busTexts[lang][1];
function busGloss(p){
  if(!busMode||p.id>6||p.lang===lang)return '';
  return `<p class="hint translation" lang="${lang}">${languageNames[lang]} · ${busTexts[lang][p.id+1]}</p>`;
}
function createBus(){
  const demo=Core.empty();
  const names=['Alex','Anu','Jithu','Neha','Raka','Made'];
  Object.keys(busTexts).forEach((code,i)=>{
    demo.people.push({id:i+1,name:names[i],admin:i===0});
    Core.apply(demo,i+1,{type:'proposal',lang:code,text:busTexts[code][i+2]});
  });
  Core.apply(demo,1,{type:'claim',ids:[1,2,3,4,5,6],text:busTexts.en[1]});
  for(const [id,status,note] of [[3,'conditional',demo.proposals[2].text],[4,'no'],[6,'yes']]){
    Core.apply(demo,id,{type:'review',id:7,version:1,status,note});
  }
  return demo;
}
function openBusRoom(){
  if(shared)return;
  if(!busMode)marketSession={state,actor,selected};
  busMode=true;
  state=busSession?.state||createBus();actor=busSession?.actor||1;
  selected=busSession?.selected||7;page='claims';editing=false;render();
}
function leaveBus(){
  if(!busMode)return;
  busSession={state,actor,selected};
  ({state,actor,selected}=marketSession);
  busMode=false;persist();
}
