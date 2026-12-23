// Preview interface text. Telugu and Urdu are machine drafts and need review by a fluent speaker.
export type Lang = 'en' | 'te' | 'ur';
const en = {
  programmes: 'Programmes', batches: 'Batches', admission: 'Admission', contact: 'Contact', apply: 'Apply now', menu: 'Menu', skip: 'Skip to content', home: 'Home',
  heroTitle: 'Drone pilot training in Hyderabad', heroLead: 'DGCA-authorised remote pilot training, with practical flying, and skill courses in mapping, agriculture, inspection and filming.',
  viewCourses: 'View courses', whatsapp: 'WhatsApp us', call: 'Call', authorisation: 'Authorisation', authText: 'DGCA-authorised Remote Pilot Training Organisation. Authorisation No. 06/2025, valid February 2025 to February 2030.',
  dgcaCourses: 'DGCA remote pilot courses', otherCourses: 'Skill and application courses', course: 'Course', duration: 'Duration', fee: 'Fee', nextBatch: 'Batch starts', category: 'Category', level: 'Level', location: 'Location', mode: 'Mode', certificate: 'Certificate', language: 'Teaching language',
  tbc: 'To be confirmed', allCourses: 'All courses', details: 'Details', practical: 'Practical training', practicalText: 'Students at field sessions and in the classroom.',
  steps: 'How admission works', step1: 'Send your application', step2: 'A counsellor contacts you', step3: 'Confirm your batch and fee', step4: 'Attend training',
  eligibility: 'Who can apply', eligibilityText: 'Age 18 or above, 10th standard pass, basic English. No flying experience needed.',
  learn: 'What you will learn', questions: 'Questions', overview: 'Overview', facts: 'Course facts',
  finder: 'Find your course', finderGoal: 'What do you want to do?', show: 'Show courses', popular: 'Popular courses', weekly: 'Weekly batches', uses: 'Where drone skills are used', search: 'Search courses', all: 'All', compare: 'Compare', comparing: 'Comparison', clear: 'Clear', noResults: 'No course matches. Clear the search or choose All.', enquire: 'Enquire',
  aboutYou: 'About you', training: 'Training', address: 'Address', background: 'Background', fullName: 'Full name', phone: 'Phone number', email: 'Email address', city: 'City', state: 'State', pinCode: 'PIN code', employed: 'Are you employed?', purpose: 'Why do you want this course?', heard: 'How did you hear about us?', message: 'Message (optional)', select: 'Select', yes: 'Yes', no: 'No', submit: 'Submit application',
  requiredError: 'This field is required.', errorSummary: 'Please complete the marked fields.', previewSent: 'Preview only: the form is complete, and nothing was sent or stored.',
  previewBar: 'Design preview', existing: 'Current site', draftNote: '', notFound: 'Course not found.',
};
export type StringKey = keyof typeof en;

const te: typeof en = {
  programmes: 'కోర్సులు', batches: 'బ్యాచ్‌లు', admission: 'ప్రవేశం', contact: 'సంప్రదించండి', apply: 'దరఖాస్తు చేయండి', menu: 'మెనూ', skip: 'విషయానికి వెళ్ళండి', home: 'హోమ్',
  heroTitle: 'హైదరాబాద్‌లో డ్రోన్ పైలట్ శిక్షణ', heroLead: 'DGCA అనుమతి పొందిన రిమోట్ పైలట్ శిక్షణ, ప్రాక్టికల్ ఫ్లయింగ్‌తో పాటు మ్యాపింగ్, వ్యవసాయం, తనిఖీ, చిత్రీకరణ కోర్సులు.',
  viewCourses: 'కోర్సులు చూడండి', whatsapp: 'వాట్సాప్ చేయండి', call: 'కాల్ చేయండి', authorisation: 'అనుమతి', authText: 'DGCA అనుమతి పొందిన రిమోట్ పైలట్ శిక్షణ సంస్థ. అనుమతి సంఖ్య 06/2025, ఫిబ్రవరి 2025 నుండి ఫిబ్రవరి 2030 వరకు చెల్లుతుంది.',
  dgcaCourses: 'DGCA రిమోట్ పైలట్ కోర్సులు', otherCourses: 'నైపుణ్య కోర్సులు', course: 'కోర్సు', duration: 'వ్యవధి', fee: 'ఫీజు', nextBatch: 'బ్యాచ్ ప్రారంభం', category: 'విభాగం', level: 'స్థాయి', location: 'స్థలం', mode: 'విధానం', certificate: 'సర్టిఫికెట్', language: 'బోధనా భాష',
  tbc: 'ఇంకా నిర్ధారించాలి', allCourses: 'అన్ని కోర్సులు', details: 'వివరాలు', practical: 'ప్రాక్టికల్ శిక్షణ', practicalText: 'ఫీల్డ్ సెషన్లు మరియు తరగతి గదిలో విద్యార్థులు.',
  steps: 'ప్రవేశ విధానం', step1: 'దరఖాస్తు పంపండి', step2: 'కౌన్సెలర్ మిమ్మల్ని సంప్రదిస్తారు', step3: 'బ్యాచ్ మరియు ఫీజు నిర్ధారించండి', step4: 'శిక్షణకు హాజరవండి',
  eligibility: 'ఎవరు దరఖాస్తు చేయవచ్చు', eligibilityText: 'వయస్సు 18 లేదా అంతకంటే ఎక్కువ, 10వ తరగతి ఉత్తీర్ణత, ప్రాథమిక ఇంగ్లీష్. ఫ్లయింగ్ అనుభవం అవసరం లేదు.',
  learn: 'మీరు ఏమి నేర్చుకుంటారు', questions: 'ప్రశ్నలు', overview: 'పరిచయం', facts: 'కోర్సు వివరాలు',
  finder: 'మీ కోర్సును కనుగొనండి', finderGoal: 'మీరు ఏమి చేయాలనుకుంటున్నారు?', show: 'కోర్సులు చూపించు', popular: 'ఎక్కువగా ఎంచుకునే కోర్సులు', weekly: 'వారపు బ్యాచ్‌లు', uses: 'డ్రోన్ నైపుణ్యాలు ఎక్కడ ఉపయోగపడతాయి', search: 'కోర్సులు వెతకండి', all: 'అన్నీ', compare: 'పోల్చండి', comparing: 'పోలిక', clear: 'తొలగించు', noResults: 'సరిపోలే కోర్సు లేదు. వెతుకులాటను తొలగించండి.', enquire: 'విచారించండి',
  aboutYou: 'మీ వివరాలు', training: 'శిక్షణ', address: 'చిరునామా', background: 'నేపథ్యం', fullName: 'పూర్తి పేరు', phone: 'ఫోన్ నంబర్', email: 'ఇమెయిల్', city: 'నగరం', state: 'రాష్ట్రం', pinCode: 'పిన్ కోడ్', employed: 'మీరు ఉద్యోగం చేస్తున్నారా?', purpose: 'ఈ కోర్సు ఎందుకు కావాలి?', heard: 'మా గురించి ఎలా తెలిసింది?', message: 'సందేశం (ఐచ్ఛికం)', select: 'ఎంచుకోండి', yes: 'అవును', no: 'కాదు', submit: 'దరఖాస్తు సమర్పించండి',
  requiredError: 'ఈ వివరం తప్పనిసరి.', errorSummary: 'గుర్తించిన వివరాలను పూరించండి.', previewSent: 'ఇది ప్రివ్యూ మాత్రమే: ఫారం పూర్తయింది, ఏదీ పంపబడలేదు లేదా నిల్వ చేయబడలేదు.',
  previewBar: 'డిజైన్ ప్రివ్యూ', existing: 'ప్రస్తుత సైట్', draftNote: 'యంత్ర అనువాద ముసాయిదా', notFound: 'కోర్సు కనబడలేదు.',
};

const ur: typeof en = {
  programmes: 'کورسز', batches: 'بیچ', admission: 'داخلہ', contact: 'رابطہ', apply: 'درخواست دیں', menu: 'مینو', skip: 'مواد پر جائیں', home: 'ہوم',
  heroTitle: 'حیدرآباد میں ڈرون پائلٹ تربیت', heroLead: 'DGCA سے منظور شدہ ریموٹ پائلٹ تربیت، عملی پرواز کے ساتھ، اور نقشہ سازی، زراعت، معائنہ اور فلم بندی کے کورسز۔',
  viewCourses: 'کورسز دیکھیں', whatsapp: 'واٹس ایپ کریں', call: 'کال کریں', authorisation: 'منظوری', authText: 'DGCA سے منظور شدہ ریموٹ پائلٹ تربیتی ادارہ۔ منظوری نمبر 06/2025، فروری 2025 سے فروری 2030 تک کارآمد۔',
  dgcaCourses: 'DGCA ریموٹ پائلٹ کورسز', otherCourses: 'ہنر کے کورسز', course: 'کورس', duration: 'مدت', fee: 'فیس', nextBatch: 'بیچ کا آغاز', category: 'زمرہ', level: 'سطح', location: 'مقام', mode: 'طریقہ', certificate: 'سرٹیفکیٹ', language: 'تدریسی زبان',
  tbc: 'تصدیق باقی ہے', allCourses: 'تمام کورسز', details: 'تفصیل', practical: 'عملی تربیت', practicalText: 'میدانی مشق اور کلاس روم میں طلبہ۔',
  steps: 'داخلے کا طریقہ', step1: 'درخواست بھیجیں', step2: 'مشیر آپ سے رابطہ کرے گا', step3: 'بیچ اور فیس کی تصدیق کریں', step4: 'تربیت میں شرکت کریں',
  eligibility: 'کون درخواست دے سکتا ہے', eligibilityText: 'عمر 18 سال یا زیادہ، دسویں پاس، بنیادی انگریزی۔ پرواز کا تجربہ ضروری نہیں۔',
  learn: 'آپ کیا سیکھیں گے', questions: 'سوالات', overview: 'تعارف', facts: 'کورس کی معلومات',
  finder: 'اپنا کورس تلاش کریں', finderGoal: 'آپ کیا کرنا چاہتے ہیں؟', show: 'کورس دکھائیں', popular: 'مقبول کورسز', weekly: 'ہفتہ وار بیچ', uses: 'ڈرون کی مہارت کہاں کام آتی ہے', search: 'کورس تلاش کریں', all: 'سب', compare: 'موازنہ', comparing: 'موازنہ', clear: 'صاف کریں', noResults: 'کوئی کورس نہیں ملا۔ تلاش صاف کریں۔', enquire: 'معلومات لیں',
  aboutYou: 'آپ کے بارے میں', training: 'تربیت', address: 'پتہ', background: 'پس منظر', fullName: 'پورا نام', phone: 'فون نمبر', email: 'ای میل', city: 'شہر', state: 'ریاست', pinCode: 'پن کوڈ', employed: 'کیا آپ ملازمت کرتے ہیں؟', purpose: 'یہ کورس کیوں کرنا چاہتے ہیں؟', heard: 'ہمارے بارے میں کیسے معلوم ہوا؟', message: 'پیغام (اختیاری)', select: 'منتخب کریں', yes: 'ہاں', no: 'نہیں', submit: 'درخواست جمع کریں',
  requiredError: 'یہ خانہ لازمی ہے۔', errorSummary: 'نشان زدہ خانے مکمل کریں۔', previewSent: 'صرف پیش منظر: فارم مکمل ہے، کچھ بھیجا یا محفوظ نہیں کیا گیا۔',
  previewBar: 'ڈیزائن پیش منظر', existing: 'موجودہ سائٹ', draftNote: 'مشینی ترجمے کا مسودہ', notFound: 'کورس نہیں ملا۔',
};

export const strings: Record<Lang, typeof en> = { en, te, ur };
