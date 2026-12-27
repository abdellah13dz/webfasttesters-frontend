import type { Language } from '@/lib/i18n/languages';

export interface LocaleLanding {
  title: string;
  description: string;
  h1: string;
  intro: string;
  ruleTitle: string;
  rule: string[];
  googleLabel: string;
  serviceLabel: string;
  testers: string;
  days: string;
  setupTitle: string;
  setup: string[];
  mistakesTitle: string;
  mistakes: string[];
  compareTitle: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
}

export const LOCALE_LANDINGS: Record<Exclude<Language, 'en'>, LocaleLanding> = {
  es: {
    title: '12 testers para Google Play: 15 testers reales por 15 $ | Fast Testers',
    description: 'Completa la prueba cerrada de Google Play con 15 testers reales de Android durante 16 días por 15 $. Google exige 12 testers durante 14 días seguidos.',
    h1: '12 testers para la prueba cerrada de Google Play',
    intro: 'Google exige 12 testers durante 14 días seguidos antes de dar acceso a producción. Fast Testers te asigna 15 personas reales con Android durante 16 días por un pago único de 15 $.',
    ruleTitle: 'Qué exige Google',
    rule: [
      'Si tu cuenta personal de desarrollador se creó después del 13 de noviembre de 2023, tu app necesita una prueba cerrada con al menos 12 testers inscritos durante 14 días seguidos. Solo entonces aparece la opción de solicitar el acceso a producción.',
      'Con 12 testers justos, basta con que uno se vaya para quedarte por debajo del mínimo. Por eso asignamos 15 y mantenemos la prueba 16 días.',
      'Al solicitar el acceso, Google pregunta cómo probaron los testers la app, qué comentaron y qué cambiaste. Cumplir los números te permite solicitarlo; la decisión es de Google.',
    ],
    googleLabel: 'Google exige',
    serviceLabel: 'Fast Testers te da',
    testers: 'testers',
    days: 'días',
    setupTitle: 'Qué preparar en Play Console',
    setup: [
      'Termina la configuración de la app: ficha de la tienda, clasificación de contenido y política de privacidad.',
      'En «Probar y publicar», abre «Prueba cerrada» y crea una versión con tu app bundle.',
      'Selecciona los países. Actívalos todos si tus testers viven en varios.',
      'En la pestaña «Testers», añade el grupo de Google que te damos en el panel.',
      'Envía los cambios a revisión. Suele tardar menos de 7 días.',
      'Copia el enlace de participación y pégalo en tu panel de Fast Testers.',
    ],
    mistakesTitle: 'Errores que retrasan la prueba',
    mistakes: [
      'Usar la prueba interna. No cuenta para los 14 días.',
      'Enviar el enlace antes de que Google apruebe la versión. Los testers aún no pueden entrar.',
      'Limitar los países y dejar fuera a los testers.',
      'Solicitar el acceso sin haber corregido nada de lo que comentaron los testers.',
    ],
    compareTitle: '¿Fast Testers o por tu cuenta?',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { question: '¿Cuánto cuesta?', answer: '15 $ por app, en un solo pago. No hay suscripción. El pago se hace con Stripe.' },
      { question: '¿Cuándo empiezan los testers?', answer: 'Normalmente se asignan en una hora aproximadamente desde que envías un enlace de prueba cerrada que funciona. Si Google aún revisa la versión, podrán entrar cuando la apruebe.' },
      { question: '¿Son 12 o 20 testers?', answer: 'Hoy son 12. Google bajó el mínimo de 20 a 12 en diciembre de 2024, así que muchas guías antiguas siguen diciendo 20.' },
      { question: '¿Garantizáis el acceso a producción?', answer: 'No. Solo Google decide. Nuestra política de reembolso explica en qué casos puedes recuperar tu dinero.' },
      { question: '¿Necesito esto con una cuenta de organización?', answer: 'No. El requisito se aplica a cuentas personales creadas después del 13 de noviembre de 2023.' },
      { question: '¿Hay una opción gratuita?', answer: 'Sí. En community.fasttesters.com los desarrolladores prueban las apps de los demás. Es gratis, pero más lento y sin un número de testers asegurado.' },
    ],
  },
  tr: {
    title: 'Google Play 12 Test Kullanıcısı: 15 Gerçek Kişi, 15 $ | Fast Testers',
    description: 'Google Play kapalı testini 16 gün boyunca 15 gerçek Android test kullanıcısıyla 15 $’a tamamlayın. Google art arda 14 gün boyunca 12 test kullanıcısı ister.',
    h1: 'Google Play kapalı testi için 12 test kullanıcısı',
    intro: 'Google, üretim erişimi vermeden önce art arda 14 gün boyunca 12 test kullanıcısı ister. Fast Testers, tek seferlik 15 $ karşılığında 16 gün boyunca 15 gerçek Android kullanıcısı atar.',
    ruleTitle: 'Google ne istiyor',
    rule: [
      'Kişisel geliştirici hesabınız 13 Kasım 2023’ten sonra açıldıysa uygulamanızın, art arda 14 gün boyunca en az 12 kişinin katıldığı bir kapalı teste ihtiyacı vardır. Üretim erişimi başvurusu ancak bundan sonra açılır.',
      'Tam 12 kişiyle ilerlerseniz bir kişinin ayrılması bile sizi alt sınırın altına düşürür. Bu yüzden 15 kişi atıyor ve testi 16 gün sürdürüyoruz.',
      'Başvuruda Google, test kullanıcılarının uygulamayı nasıl denediğini, ne söylediklerini ve sizin neyi değiştirdiğinizi sorar. Sayıları tutturmak başvurmanızı sağlar; karar Google’ındır.',
    ],
    googleLabel: 'Google’ın istediği',
    serviceLabel: 'Fast Testers’ın verdiği',
    testers: 'test kullanıcısı',
    days: 'gün',
    setupTitle: 'Play Console’da ne hazırlamalısınız',
    setup: [
      'Uygulama kurulumunu bitirin: mağaza girişi, içerik derecelendirmesi ve gizlilik politikası.',
      '“Test et ve yayınla” bölümünde “Kapalı test”i açın ve app bundle dosyanızla bir sürüm oluşturun.',
      'Ülkeleri seçin. Test kullanıcılarınız farklı ülkelerdeyse hepsini açın.',
      '“Test kullanıcıları” sekmesine panelde verdiğimiz Google Grubunu ekleyin.',
      'Değişiklikleri incelemeye gönderin. İnceleme genellikle 7 günden kısa sürer.',
      'Katılım bağlantısını kopyalayıp Fast Testers panelinize yapıştırın.',
    ],
    mistakesTitle: 'Testi geciktiren hatalar',
    mistakes: [
      'Dahili test kullanmak. 14 güne sayılmaz.',
      'Google sürümü onaylamadan bağlantı göndermek. Test kullanıcıları henüz katılamaz.',
      'Ülkeleri sınırlayıp test kullanıcılarını dışarıda bırakmak.',
      'Gelen geri bildirimlerin hiçbirini düzeltmeden başvurmak.',
    ],
    compareTitle: 'Fast Testers mı, kendi başınıza mı?',
    faqTitle: 'Sık sorulan sorular',
    faq: [
      { question: 'Ücreti ne kadar?', answer: 'Uygulama başına tek ödeme 15 $. Abonelik yok. Ödeme Stripe üzerinden alınır.' },
      { question: 'Test kullanıcıları ne zaman başlar?', answer: 'Çalışan bir kapalı test bağlantısı gönderdikten sonra genellikle yaklaşık bir saat içinde atanırlar. Google sürümü hâlâ inceliyorsa onaydan sonra katılabilirler.' },
      { question: '12 mi, 20 test kullanıcısı mı?', answer: 'Şu an 12. Google alt sınırı Aralık 2024’te 20’den 12’ye indirdi; eski rehberlerin çoğunda hâlâ 20 yazar.' },
      { question: 'Üretim erişimini garanti ediyor musunuz?', answer: 'Hayır. Yalnızca Google karar verir. Paranızı hangi durumlarda geri alabileceğinizi iade politikamız açıklar.' },
      { question: 'Kuruluş hesabında bu gerekli mi?', answer: 'Hayır. Şart, 13 Kasım 2023’ten sonra açılan kişisel hesaplar için geçerlidir.' },
      { question: 'Ücretsiz bir seçenek var mı?', answer: 'Evet. community.fasttesters.com’da geliştiriciler birbirinin uygulamasını test eder. Ücretsizdir ama daha yavaştır ve kaç kişinin katılacağı belli değildir.' },
    ],
  },
  ar: {
    title: '12 مختبرًا لـ Google Play: ‏15 مختبرًا حقيقيًا مقابل 15$ | Fast Testers',
    description: 'أكمل الاختبار المغلق على Google Play مع 15 مختبر أندرويد حقيقيًا لمدة 16 يومًا مقابل 15$. تشترط جوجل 12 مختبرًا لمدة 14 يومًا متتاليًا.',
    h1: '12 مختبرًا للاختبار المغلق على Google Play',
    intro: 'تشترط جوجل 12 مختبرًا لمدة 14 يومًا متتاليًا قبل منحك الوصول إلى الإنتاج. يعيّن لك Fast Testers ‏15 شخصًا حقيقيًا بأجهزة أندرويد لمدة 16 يومًا مقابل دفعة واحدة قدرها 15$.',
    ruleTitle: 'ماذا تشترط جوجل',
    rule: [
      'إذا أُنشئ حسابك الشخصي كمطور بعد 13 نوفمبر 2023، فإن تطبيقك يحتاج إلى اختبار مغلق ينضم إليه 12 مختبرًا على الأقل لمدة 14 يومًا متتاليًا. بعدها فقط يظهر لك خيار طلب الوصول إلى الإنتاج.',
      'إذا اعتمدت على 12 مختبرًا بالضبط، يكفي أن ينسحب واحد لتصبح دون الحد المطلوب. لذلك نعيّن 15 مختبرًا ونواصل الاختبار 16 يومًا.',
      'عند تقديم الطلب تسألك جوجل كيف جرّب المختبرون التطبيق وماذا قالوا وما الذي غيّرته. استيفاء الأرقام يتيح لك تقديم الطلب، أما القرار فبيد جوجل.',
    ],
    googleLabel: 'ما تشترطه جوجل',
    serviceLabel: 'ما يوفّره Fast Testers',
    testers: 'مختبرًا',
    days: 'يومًا',
    setupTitle: 'ماذا تجهّز في Play Console',
    setup: [
      'أكمل إعداد التطبيق: صفحة المتجر وتصنيف المحتوى وسياسة الخصوصية.',
      'من قسم الاختبار والإصدار (Test and release) افتح الاختبار المغلق (Closed testing) وأنشئ إصدارًا بملف التطبيق.',
      'اختر الدول. فعّلها كلها إن كان المختبرون من دول مختلفة.',
      'في تبويب المختبرين (Testers) أضف مجموعة جوجل التي نعطيك إياها في لوحة التحكم.',
      'أرسل التغييرات للمراجعة. تستغرق المراجعة عادةً أقل من 7 أيام.',
      'انسخ رابط الانضمام والصقه في لوحة Fast Testers.',
    ],
    mistakesTitle: 'أخطاء تؤخر الاختبار',
    mistakes: [
      'استخدام الاختبار الداخلي، فهو لا يُحتسب ضمن الأيام الـ14.',
      'إرسال الرابط قبل موافقة جوجل على الإصدار، فلا يستطيع المختبرون الانضمام بعد.',
      'حصر التطبيق في دول محددة لا يوجد فيها المختبرون.',
      'تقديم الطلب دون إصلاح أي ملاحظة ذكرها المختبرون.',
    ],
    compareTitle: 'مع Fast Testers أم بنفسك؟',
    faqTitle: 'أسئلة شائعة',
    faq: [
      { question: 'كم السعر؟', answer: '15$ لكل تطبيق تُدفع مرة واحدة دون اشتراك. يتم الدفع عبر Stripe.' },
      { question: 'متى يبدأ المختبرون؟', answer: 'يُعيَّنون عادةً خلال ساعة تقريبًا من إرسال رابط اختبار مغلق يعمل. وإذا كانت جوجل لا تزال تراجع الإصدار، فسينضمون بعد الموافقة عليه.' },
      { question: 'هل المطلوب 12 أم 20 مختبرًا؟', answer: 'المطلوب حاليًا 12. خفّضت جوجل الحد من 20 إلى 12 في ديسمبر 2024، ولهذا لا تزال شروحات قديمة كثيرة تذكر 20.' },
      { question: 'هل تضمنون الوصول إلى الإنتاج؟', answer: 'لا. جوجل وحدها تقرر. توضح سياسة الاسترداد لدينا الحالات التي يمكنك فيها استعادة أموالك.' },
      { question: 'هل أحتاج إلى هذا مع حساب مؤسسة؟', answer: 'لا. ينطبق الشرط على الحسابات الشخصية المنشأة بعد 13 نوفمبر 2023.' },
      { question: 'هل يوجد خيار مجاني؟', answer: 'نعم. في community.fasttesters.com يختبر المطورون تطبيقات بعضهم. الخدمة مجانية لكنها أبطأ، وعدد المختبرين فيها غير محدد.' },
    ],
  },
  hi: {
    title: 'Google Play के लिए 12 टेस्टर: $15 में 15 असली टेस्टर | Fast Testers',
    description: '$15 में 16 दिन के लिए 15 असली Android टेस्टर के साथ Google Play क्लोज़्ड टेस्टिंग पूरी करें। Google लगातार 14 दिन तक 12 टेस्टर मांगता है।',
    h1: 'Google Play क्लोज़्ड टेस्टिंग के लिए 12 टेस्टर',
    intro: 'प्रोडक्शन एक्सेस देने से पहले Google लगातार 14 दिन तक 12 टेस्टर मांगता है। Fast Testers एक बार $15 में 16 दिन के लिए 15 असली Android यूज़र असाइन करता है।',
    ruleTitle: 'Google क्या मांगता है',
    rule: [
      'अगर आपका पर्सनल डेवलपर खाता 13 नवंबर 2023 के बाद बना है, तो ऐप को ऐसे क्लोज़्ड टेस्ट की ज़रूरत है जिसमें कम से कम 12 टेस्टर लगातार 14 दिन जुड़े रहें। इसके बाद ही प्रोडक्शन एक्सेस के लिए आवेदन का विकल्प खुलता है।',
      'ठीक 12 टेस्टर हों तो एक के हटते ही आप ज़रूरी संख्या से नीचे आ जाते हैं। इसलिए हम 15 टेस्टर देते हैं और टेस्ट 16 दिन चलाते हैं।',
      'आवेदन करते समय Google पूछता है कि टेस्टर ने ऐप कैसे इस्तेमाल किया, क्या बताया और आपने क्या बदला। संख्या पूरी करने से आप आवेदन कर सकते हैं; फ़ैसला Google का होता है।',
    ],
    googleLabel: 'Google मांगता है',
    serviceLabel: 'Fast Testers देता है',
    testers: 'टेस्टर',
    days: 'दिन',
    setupTitle: 'Play Console में क्या तैयार करें',
    setup: [
      'ऐप सेटअप पूरा करें: स्टोर लिस्टिंग, कॉन्टेंट रेटिंग और निजता नीति।',
      '“Test and release” में “Closed testing” खोलें और अपने app bundle से रिलीज़ बनाएं।',
      'देश चुनें। टेस्टर अलग-अलग देशों में हों तो सभी देश चालू करें।',
      '“Testers” टैब में वह Google Group जोड़ें जो हम डैशबोर्ड में देते हैं।',
      'बदलाव समीक्षा के लिए भेजें। इसमें आमतौर पर 7 दिन से कम लगते हैं।',
      'ऑप्ट-इन लिंक कॉपी करके Fast Testers डैशबोर्ड में डालें।',
    ],
    mistakesTitle: 'टेस्ट में देरी कराने वाली गलतियां',
    mistakes: [
      'इंटरनल टेस्टिंग इस्तेमाल करना। यह 14 दिनों में नहीं गिनी जाती।',
      'Google की मंज़ूरी से पहले लिंक भेजना। तब तक टेस्टर जुड़ नहीं सकते।',
      'कुछ ही देश चुनना, जिससे टेस्टर बाहर रह जाएं।',
      'टेस्टर की बताई कोई भी कमी ठीक किए बिना आवेदन करना।',
    ],
    compareTitle: 'Fast Testers या खुद करें?',
    faqTitle: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      { question: 'कीमत कितनी है?', answer: 'हर ऐप के लिए एक बार $15। कोई सब्सक्रिप्शन नहीं। पेमेंट Stripe से होता है।' },
      { question: 'टेस्टर कब शुरू करते हैं?', answer: 'चालू क्लोज़्ड टेस्टिंग लिंक भेजने के आमतौर पर करीब एक घंटे में असाइन हो जाते हैं। अगर Google अभी रिलीज़ की समीक्षा कर रहा है, तो वे मंज़ूरी के बाद जुड़ेंगे।' },
      { question: '12 टेस्टर चाहिए या 20?', answer: 'अभी 12। Google ने दिसंबर 2024 में संख्या 20 से घटाकर 12 की थी, इसलिए कई पुरानी गाइड में अब भी 20 लिखा है।' },
      { question: 'क्या आप प्रोडक्शन एक्सेस की गारंटी देते हैं?', answer: 'नहीं। फ़ैसला सिर्फ़ Google करता है। हमारी रिफ़ंड नीति बताती है कि किन मामलों में पैसे वापस मिल सकते हैं।' },
      { question: 'क्या ऑर्गनाइज़ेशन खाते में भी यह ज़रूरी है?', answer: 'नहीं। यह शर्त 13 नवंबर 2023 के बाद बने पर्सनल खातों पर लागू है।' },
      { question: 'क्या कोई मुफ़्त विकल्प है?', answer: 'हां। community.fasttesters.com पर डेवलपर एक-दूसरे के ऐप टेस्ट करते हैं। यह मुफ़्त है, पर धीमा है और टेस्टर की संख्या तय नहीं होती।' },
    ],
  },
  pl: {
    title: '12 testerów Google Play: 15 prawdziwych osób za 15 $ | Fast Testers',
    description: 'Przejdź test zamknięty Google Play z 15 prawdziwymi testerami Androida przez 16 dni za 15 $. Google wymaga 12 testerów przez 14 kolejnych dni.',
    h1: '12 testerów do testu zamkniętego Google Play',
    intro: 'Zanim Google da dostęp produkcyjny, wymaga 12 testerów przez 14 kolejnych dni. Fast Testers przydziela 15 prawdziwych użytkowników Androida na 16 dni za jednorazową opłatę 15 $.',
    ruleTitle: 'Czego wymaga Google',
    rule: [
      'Jeśli Twoje osobiste konto dewelopera powstało po 13 listopada 2023, aplikacja potrzebuje testu zamkniętego, w którym co najmniej 12 testerów jest zapisanych przez 14 kolejnych dni. Dopiero wtedy możesz złożyć wniosek o dostęp produkcyjny.',
      'Przy dokładnie 12 testerach wystarczy, że odejdzie jedna osoba, i spadasz poniżej minimum. Dlatego przydzielamy 15 osób i prowadzimy test przez 16 dni.',
      'We wniosku Google pyta, jak testerzy korzystali z aplikacji, co zgłosili i co zmieniłeś. Spełnienie liczb pozwala złożyć wniosek, a decyzja należy do Google.',
    ],
    googleLabel: 'Google wymaga',
    serviceLabel: 'Fast Testers zapewnia',
    testers: 'testerów',
    days: 'dni',
    setupTitle: 'Co przygotować w Play Console',
    setup: [
      'Dokończ konfigurację aplikacji: stronę w sklepie, ocenę treści i politykę prywatności.',
      'W sekcji „Test and release” otwórz „Closed testing” i utwórz wydanie z plikiem app bundle.',
      'Wybierz kraje. Włącz wszystkie, jeśli testerzy mieszkają w różnych.',
      'Na karcie „Testers” dodaj grupę Google, którą podajemy w panelu.',
      'Wyślij zmiany do sprawdzenia. Zwykle trwa to krócej niż 7 dni.',
      'Skopiuj link dla testerów i wklej go w panelu Fast Testers.',
    ],
    mistakesTitle: 'Błędy, które opóźniają test',
    mistakes: [
      'Użycie testu wewnętrznego. Nie liczy się do 14 dni.',
      'Wysłanie linku, zanim Google zaakceptuje wydanie. Testerzy jeszcze nie mogą dołączyć.',
      'Ograniczenie krajów, przez co testerzy nie mają dostępu.',
      'Złożenie wniosku bez poprawienia czegokolwiek z uwag testerów.',
    ],
    compareTitle: 'Fast Testers czy samodzielnie?',
    faqTitle: 'Najczęstsze pytania',
    faq: [
      { question: 'Ile to kosztuje?', answer: '15 $ za aplikację, jednorazowo. Bez abonamentu. Płatność obsługuje Stripe.' },
      { question: 'Kiedy zaczynają testerzy?', answer: 'Zwykle przydzielamy ich w około godzinę od przesłania działającego linku do testu zamkniętego. Jeśli Google jeszcze sprawdza wydanie, dołączą po akceptacji.' },
      { question: '12 czy 20 testerów?', answer: 'Obecnie 12. Google obniżył minimum z 20 do 12 w grudniu 2024, dlatego wiele starszych poradników nadal podaje 20.' },
      { question: 'Czy gwarantujecie dostęp produkcyjny?', answer: 'Nie. Decyduje wyłącznie Google. Nasza polityka zwrotów wyjaśnia, kiedy możesz odzyskać pieniądze.' },
      { question: 'Czy konto organizacji też tego wymaga?', answer: 'Nie. Wymóg dotyczy kont osobistych utworzonych po 13 listopada 2023.' },
      { question: 'Czy jest darmowa opcja?', answer: 'Tak. Na community.fasttesters.com deweloperzy testują sobie nawzajem aplikacje. To nic nie kosztuje, ale trwa dłużej i liczba testerów nie jest pewna.' },
    ],
  },
};
