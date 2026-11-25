import type { Locale } from "@/lib/i18n";

/**
 * Legal documents (blueprint §6.10) — precise فصحى / formal English.
 * The privacy policy carries the PDPL-required disclosures: what is
 * collected and why, storage location, every cross-border processor,
 * retention per data category, data-subject rights, and the
 * analytics/cookie note. Have counsel review before signing contracts.
 */

export type LegalBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "unordered" | "ordered"; items: string[] };

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: {
    h: string;
    ps?: string[];
    blocks?: LegalBlock[];
    links?: { label: string; href: string }[];
  }[];
}

export const legal: Record<Locale, Record<"privacy" | "terms" | "dpa" | "dataDeletion", LegalDoc>> = {
  ar: {
    privacy: {
      title: "سياسة الخصوصية",
      updated: "آخر تحديث: 23 نوفمبر 2026",
      intro:
        "تُبيّن هذه السياسة كيف تجمع منصة صوت نجدي («المنصة») البيانات الشخصية وتعالجها وتخزنها، لزوّار هذا الموقع وللمنشآت المشتركة وعملائها المتصلين، بما يتوافق مع نظام حماية البيانات الشخصية السعودي (PDPL).",
      sections: [
        {
          h: "1. ما نجمعه ولماذا",
          ps: [
            "لزوّار الموقع: تُستخدم أداة قياس بلا ملفات تعريف ارتباط لإحصاءات مجمّعة عن الصفحات دون معرّفات شخصية، وأداة لإدارة وسوم القياس. الوسوم المفعّلة حالياً لا تنشئ ملف تعريف شخصي عنك؛ وإذا فُعّلت وسوم تتبّع تستخدم ملفات تعريف الارتباط، سنطلب موافقتك أولاً ونحدّث هذه السياسة.",
            "لحجوزات العرض التعريفي: عند حجزك عرضاً نجمع — عبر مزوّد خدمة الحجوزات — اسمك وبريدك وجوالك واسم منشأتك وقطاعها وحجم مكالماتك التقريبي، ورسالتك إن أضفتها، لغرض وحيد هو التواصل معك وتجهيز العرض.",
            "للنشرة البريدية: عند اشتراكك في نشرتنا نجمع بريدك الإلكتروني ولغتك المفضلة فقط، لغرض وحيد هو إرسال تحديثات صوت نجدي وأخبار الذكاء الاصطناعي. يُحفظ بريدك في مخزننا الخاص ولا يُشارك مع أي طرف ثالث، وتقدر تلغي الاشتراك في أي وقت بمراسلتنا على ai@sautnajdi.ai فنحذف بريدك نهائياً.",
            "للمنشآت المشتركة وعملائها: تعالج المنصة محتوى المكالمات والمحادثات النصية (الصوت، والنص، والملخصات)، ومنها الرسائل التي يرسلها العملاء إلى المنشأة عبر واتساب وماسنجر فيسبوك وإنستغرام، وبيانات العملاء التي تُدخلها المنشأة (الأسماء، أرقام التواصل، التفضيلات، الحجوزات)، وسجلات الاستخدام — لغرض تشغيل خدمة الرد الآلي والتصعيد البشري التي تعاقدت عليها المنشأة.",
            "لقنوات ميتا (واتساب، ماسنجر، إنستغرام): عندما تربط المنشأة رقم واتساب أو صفحة فيسبوك أو حساب إنستغرام بالمنصة، نستقبل الرسائل التي يرسلها عملاؤها هناك، مع المعرّف الذي تزودنا به ميتا للرد على كل عميل (معرّف خاص بالصفحة أو بحساب إنستغرام، أو رقم واتساب)، ورمز الوصول الذي تصدره ميتا لربط المنشأة. نستخدم ذلك فقط لعرض هذه المحادثات في صندوق المنشأة، والرد نيابةً عنها (بما في ذلك الرد الآلي إذا فعّلته)، وتحويل المحادثة إلى موظفيها. لا نستخدم بيانات ميتا للإعلانات، ولا نبيعها. ولطلب حذفها، راجع تعليمات حذف البيانات المرتبطة في قسم «حقوقك».",
          ],
        },
        {
          h: "2. أين تُخزَّن البيانات",
          ps: [
            "التخزين الدائم لبيانات المنصة يتم داخل المملكة العربية السعودية (منطقة الدمام) لدى مزوّد سحابي عالمي، عبر شبكة خاصة، مع نسخ احتياطية واستعادة لنقطة زمنية محددة. ويشمل ذلك تسجيلات المكالمات، والملفات المرفوعة، والنسخ الاحتياطية، وفهرس البحث في قواعد المعرفة.",
          ],
        },
        {
          h: "3. المعالجون ونقل البيانات عبر الحدود",
          ps: [
            "التزاماً بمتطلبات الإفصاح عن نقل البيانات عبر الحدود في النظام، نُبيّن فئات المعالجين وأماكن معالجتهم:",
            "• تحويل كلام المكالمات إلى نص: خدمة التعرّف على الكلام من Google (Chirp) عبر نقطة معالجتها الأوروبية، وDeepgram بديلاً احتياطياً عند تعذّرها — معالجة خارج المملكة.",
            "• فهم اللغة وردود الذكاء الاصطناعي وتفريغ الرسائل الصوتية: نماذج Gemini من Google عبر نقاطها العالمية، ونماذج Claude من Anthropic بديلاً احتياطياً تلقائياً عند تعذّر Gemini.",
            "• توليد الصوت واستنساخه: ElevenLabs، وCartesia لبعض الأصوات وبديلاً احتياطياً عند تعذّر ElevenLabs — معالجة خارج المملكة.",
            "• التعرّف الضوئي على مستندات قاعدة المعرفة: Google Document AI — عبر نقطة معالجتها الأوروبية.",
            "• مزوّد استضافة هذا الموقع وقياس زياراته (بلا ملفات تعريف ارتباط) — معالج خارج المملكة.",
            "• مزوّد خدمة حجز العرض التعريفي — معالج خارج المملكة.",
            "• ميتا (واتساب وماسنجر وإنستغرام)، عندما تربط المنشأة هذه القنوات — تمر الرسائل وردودنا عبر منصة ميتا خارج المملكة.",
            "• تيليجرام، عندما تربط المنشأة هذه القناة — تمر الرسائل وردودنا عبر منصة تيليجرام خارج المملكة.",
            "• نظام إدارة العلاقات الذي تصل إليه بيانات الحجوزات — يُدرَج ضمن القائمة فور اعتماده.",
            "قائمة المعالجين الفرعيين بأسمائهم وأماكن معالجتهم متاحة عند الطلب، وتُلحق باتفاقية معالجة البيانات عند التعاقد. ونُشعر المنشآت المشتركة قبل أي تغيير عليها. للطلب: ai@sautnajdi.ai.",
          ],
        },
        {
          h: "4. مدد الاحتفاظ",
          ps: [
            "تسجيلات المكالمات: مدة الحفظ حسب شروط الباقة المؤكدة عند التفعيل: 90 يوماً لأساسي، و180 لنمو، و365 لتوسّع، وبحسب العقد للمؤسسات، وتُحذف تلقائياً عند انتهاء المدة المتفق عليها من تاريخ المكالمة.",
            "النصوص والملخصات وسجل العملاء: يُحتفظ بها طوال مدة اشتراك المنشأة لتشغيل الخدمة وسياق العملاء، وتُعالَج وفق تعليمات المنشأة عند انتهاء الاشتراك.",
            "بيانات حجز العرض والتواصل: يُحتفظ بها للمدة اللازمة لمتابعة طلبك ثم لأغراض التعاقد إن تم.",
          ],
        },
        {
          h: "5. حقوقك",
          ps: [
            "لك — وفق نظام حماية البيانات الشخصية — حق العلم بمعالجة بياناتك، وطلب الاطلاع عليها، وتصحيحها، وطلب إتلافها ضمن الحدود النظامية. إذا كنت عميلاً لمنشأة مشتركة، تُوجَّه الطلبات إلى المنشأة بصفتها المتحكم بالبيانات، وتعينها المنصة على تنفيذها.",
            "للتواصل بشأن أي طلب: ai@sautnajdi.ai.",
          ],
          links: [{ label: "تعليمات حذف البيانات", href: "/data-deletion" }],
        },
      ],
    },
    terms: {
      title: "شروط الخدمة",
      updated: "آخر تحديث: 27 سبتمبر 2026",
      intro:
        "تحكم هذه الشروط استخدام موقع صوت نجدي وخدماته. باستخدامك الموقع أو حجزك عرضاً تعريفياً فأنت توافق عليها.",
      sections: [
        {
          h: "1. الخدمة",
          ps: [
            "صوت نجدي منصة رد آلي هجينة: وكيل صوتي بالذكاء الاصطناعي يرد على مكالمات عملاء المنشآت المشتركة، مع صندوق موحد لمحادثاتها عبر واتساب وتيليجرام ودردشة الموقع والرسائل النصية والبريد الإلكتروني، وتصعيد المكالمة إلى موظف بشري وفق قواعد تحددها المنشأة. تُقدَّم الخدمة للمنشآت بموجب اتفاقية اشتراك مستقلة، ولا يوجد تسجيل ذاتي عام.",
          ],
        },
        {
          h: "2. استخدام الموقع",
          ps: [
            "يُتاح محتوى الموقع للتعريف بالخدمة. لا يجوز إساءة استخدام الموقع أو محاولة الوصول غير المصرح به إلى أنظمة المنصة، ولا استخدام محتواه أو علامته التجارية دون إذن كتابي.",
          ],
        },
        {
          h: "3. حجز العروض",
          ps: [
            "حجوزات العرض التعريفي تتم عبر مزوّد خدمة حجوزات خارجي وتخضع أيضاً لشروطه. المعلومات التي تقدمها في الحجز تُستخدم وفق سياسة الخصوصية.",
          ],
        },
        {
          h: "4. الملكية الفكرية",
          ps: [
            "جميع حقوق المنصة وعلامة «صوت نجدي / Saut Najdi» وشعارها ومحتوى هذا الموقع محفوظة لصوت نجدي.",
          ],
        },
        {
          h: "5. حدود المسؤولية",
          ps: [
            "يُقدَّم محتوى الموقع كما هو للتعريف العام، وتُحدَّد التزامات الخدمة ومستوياتها في اتفاقية الاشتراك الموقعة مع كل منشأة. لا يشكل محتوى الموقع وعداً تعاقدياً بذاته.",
            "وتحكم سياسة الاسترداد والإلغاء المنشورة على هذا الموقع إلغاء الاشتراكات واسترداد المدفوعات.",
          ],
          links: [{ label: "سياسة الاسترداد والإلغاء", href: "/refund-policy" }],
        },
        {
          h: "6. النظام الواجب التطبيق",
          ps: [
            "تخضع هذه الشروط لأنظمة المملكة العربية السعودية، وتختص جهاتها القضائية بأي نزاع ينشأ عنها.",
          ],
        },
      ],
    },
    dpa: {
      title: "اتفاقية معالجة البيانات — ملخص",
      updated: "آخر تحديث: 23 نوفمبر 2026",
      intro:
        "هذا ملخص عام لاتفاقية معالجة البيانات (DPA) التي توقعها المنشآت المشتركة ضمن التعاقد. النسخة الكاملة الموقعة هي المرجع الملزم — اطلبها عبر ai@sautnajdi.ai.",
      sections: [
        {
          h: "الأدوار",
          ps: [
            "المنشأة المشتركة هي المتحكم بالبيانات (تحدد أغراض المعالجة)، وصوت نجدي معالج للبيانات يعالجها وفق تعليمات المنشأة الموثقة وأحكام نظام حماية البيانات الشخصية.",
          ],
        },
        {
          h: "التزامات المعالجة",
          ps: [
            "• المعالجة لأغراض تشغيل الخدمة حصراً، ووفق تعليمات المنشأة.",
            "• التخزين الدائم داخل المملكة العربية السعودية (الدمام)، مع الإفصاح الكامل عن المعالجين الفرعيين وأماكنهم في قائمة تُسلَّم عند الطلب وتُلحق بالاتفاقية، وإشعار المنشأة قبل أي تغيير فيهم.",
            "• تدابير تقنية وتنظيمية: عزل بيانات كل منشأة على مستوى قاعدة البيانات، وأدوار وصلاحيات، وسجل تدقيق غير قابل للتعديل، وروابط وصول موقعة قصيرة الصلاحية.",
            "• مدة حفظ التسجيلات حسب شروط الباقة المؤكدة عند التفعيل: 90 يوماً لأساسي، و180 لنمو، و365 لتوسّع، وبحسب العقد للمؤسسات، مع حذفها تلقائياً عند انتهاء المدة المتفق عليها، وتنفيذ تعليمات المنشأة في بياناتها عند انتهاء الاشتراك.",
            "• الإشعار بأي حادثة تمس البيانات الشخصية وفق المدد النظامية.",
            "• إعانة المنشأة على تلبية طلبات أصحاب البيانات (الاطلاع، التصحيح، الإتلاف).",
          ],
        },
      ],
    },
    dataDeletion: {
      title: "تعليمات حذف البيانات",
      updated: "آخر تحديث: 25 نوفمبر 2026",
      intro:
        "توضّح هذه الصفحة كيف تطلب من صوت نجدي حذف البيانات التي نحتفظ بها عنك، ومنها بيانات المحادثات الواردة عبر واتساب وماسنجر فيسبوك وإنستغرام.",
      sections: [
        {
          h: "1. لمن هذه الصفحة",
          blocks: [
            {
              kind: "unordered",
              items: [
                "من راسل منشأة تستخدم صوت نجدي عبر واتساب أو ماسنجر أو إنستغرام.",
                "المنشآت التي ربطت رقم واتساب أو صفحة فيسبوك أو حساب إنستغرام بصوت نجدي.",
              ],
            },
          ],
        },
        {
          h: "2. ما الذي نحذفه",
          blocks: [
            {
              kind: "unordered",
              items: [
                "رسائلك وسجل محادثاتك المحفوظة لدينا في صندوق المنشأة على صوت نجدي، وما يرتبط بها من ملخصات وملاحظات.",
                "المعرّف الذي نحفظه من ميتا لتوجيه رسائلك: المعرّف الخاص بالصفحة أو بحساب إنستغرام، أو رقم واتساب.",
                "للمنشآت: رمز الوصول الذي أصدرته ميتا لربطها، والربط بين صفحتها أو حسابها وصوت نجدي.",
              ],
            },
            {
              kind: "paragraph",
              text: "لا يشمل ذلك ما تحتفظ به ميتا أو المنشأة نفسها؛ فرسائلك تبقى في واتساب أو ماسنجر أو إنستغرام ولدى المنشأة وفق سياساتهما. وقد نحتفظ بما يُلزمنا النظام أو يُلزم المنشأة بحفظه، مثل سجلات الفوترة، ونُبلغك بذلك عند الرد على طلبك.",
            },
          ],
        },
        {
          h: "3. كيف تطلب الحذف",
          blocks: [
            {
              kind: "ordered",
              items: [
                "أرسل بريداً إلى ai@sautnajdi.ai بعنوان «طلب حذف بيانات».",
                "اذكر فيه: المنشأة التي راسلتها، والقناة (واتساب أو ماسنجر أو إنستغرام)، والاسم أو اسم المستخدم الذي راسلت به أو رقم واتسابك، والتاريخ التقريبي للمحادثة.",
                "قد نطلب منك ما يؤكد أن الطلب صادر منك قبل تنفيذه.",
              ],
            },
            {
              kind: "paragraph",
              text: "ويمكنك أيضاً توجيه الطلب إلى المنشأة مباشرة؛ فهي المتحكم ببيانات عملائها، والمنصة تعينها على تنفيذه.",
            },
          ],
        },
        {
          h: "4. المدة",
          ps: [
            "ننفّذ الحذف بالتنسيق مع المنشأة التي تخصّها المحادثة، ونؤكده لك بالبريد الإلكتروني خلال 30 يوماً من استلام طلب مستوفٍ.",
            "نحتفظ برسالة طلبك وبردودنا عليها مدة 12 شهراً بعد إغلاق الطلب، سجلّاً يثبت أننا أجبنا عنه، ثم نحذفها.",
          ],
        },
        {
          h: "5. للمنشآت: فصل القناة",
          ps: [
            "فصل قناة ماسنجر أو إنستغرام من لوحة تحكم صوت نجدي (الإعدادات ← القنوات ← ماسنجر أو إنستغرام ← افصل) يوقف وصول الرسائل الجديدة إلينا، ويطلب من ميتا إلغاء اشتراك تطبيقنا في الصفحة أو الحساب، ويحذف رمز الوصول الذي حفظناه. ولحذف سجل المحادثات أيضاً، راسلنا كما هو موضّح أعلاه.",
            "ويمكنك كذلك إزالة صلاحيات صوت نجدي من إعدادات حسابك في فيسبوك أو إنستغرام.",
          ],
          links: [{ label: "سياسة الخصوصية", href: "/privacy" }],
        },
      ],
    },
  },
  en: {
    privacy: {
      title: "Privacy Policy",
      updated: "Last updated: 23 November 2026",
      intro:
        "This policy explains how the Saut Najdi platform (“the platform”) collects, processes and stores personal data — for visitors of this website, for subscribed businesses, and for their calling customers — in line with Saudi Arabia's Personal Data Protection Law (PDPL).",
      sections: [
        {
          h: "1. What we collect and why",
          ps: [
            "Website visitors: a cookieless measurement tool provides aggregate page statistics without personal identifiers, and a tag manager is used to manage measurement tags. The tags active today do not build a personal profile of you; if tracking tags that rely on cookies are enabled, we will ask for your consent first and update this policy.",
            "Demo bookings: when you book a demo we collect — through our scheduling provider — your name, email, mobile number, business name, sector, approximate call volume, and any message you include, for the sole purpose of contacting you and preparing the demo.",
            "Newsletter: when you subscribe to our newsletter we collect only your email address and preferred language, for the sole purpose of sending Saut Najdi updates and AI news. Your email is held in our own private store, is not shared with any third party, and you can unsubscribe at any time by emailing ai@sautnajdi.ai — we then delete it permanently.",
            "Subscribed businesses and their customers: the platform processes call and text-conversation content (audio, transcripts, summaries), including the messages customers send the business on WhatsApp, Facebook Messenger and Instagram, the customer records a business enters (names, contact numbers, preferences, bookings), and usage logs — to operate the AI answering and human-handoff service the business contracted for.",
            "Meta channels (WhatsApp, Messenger, Instagram): when a business connects its WhatsApp number, Facebook Page or Instagram account to the platform, we receive the messages its customers send there, the identifier Meta gives us to reply to each customer (a Page-scoped or Instagram-scoped ID, or a WhatsApp number), and the access token Meta issues for the business's connection. We use them only to show these conversations in the business's inbox, reply on its behalf (including AI replies when the business turns them on), and hand a conversation to its staff. We do not use Meta data for advertising and we do not sell it. To ask for its deletion, see the data deletion instructions linked under “Your rights”.",
          ],
        },
        {
          h: "2. Where data is stored",
          ps: [
            "Permanent platform storage is inside Saudi Arabia (the Dammam region) with a major global cloud provider, over private networking, with backups and point-in-time restore. This includes call recordings, uploaded files, backups, and the search index of knowledge bases.",
          ],
        },
        {
          h: "3. Processors and cross-border transfers",
          ps: [
            "In line with the PDPL's cross-border transfer disclosure requirements, these are the categories of processor your data transits and where they process it:",
            "• Speech-to-text for calls: Google's speech recognition (Chirp) via its European processing endpoint, with Deepgram as a backup when Chirp is unavailable — processed outside Saudi Arabia.",
            "• Language understanding, AI replies and voice-note transcription: Google's Gemini models via Google's global endpoints, with Anthropic's Claude models as an automatic backup when Gemini fails.",
            "• Voice generation and voice cloning: ElevenLabs, and Cartesia for some voices and as a backup when ElevenLabs is unavailable — processed outside Saudi Arabia.",
            "• OCR of knowledge-base documents: Google Document AI — via its European processing endpoint.",
            "• Our website hosting and cookieless analytics provider — a processor outside Saudi Arabia.",
            "• Our demo scheduling provider — a processor outside Saudi Arabia.",
            "• Meta (WhatsApp, Messenger and Instagram), when a business connects those channels — messages and our replies pass through Meta's platform, outside Saudi Arabia.",
            "• Telegram, when a business connects it — messages and our replies pass through Telegram's platform, outside Saudi Arabia.",
            "• The CRM system receiving booking data — added to the list once selected.",
            "The sub-processor list, with names and processing locations, is available on request and is attached to the data processing agreement on contracting. Subscribing businesses are notified before any change to it. To request it: ai@sautnajdi.ai.",
          ],
        },
        {
          h: "4. Retention",
          ps: [
            "Call recordings: retention follows the plan terms confirmed at activation: 90 days for Essential, 180 for Growth, 365 for Expansion, and by contract for Enterprise; automatically deleted when the agreed period after the call ends.",
            "Transcripts, summaries and customer records: retained for the duration of the business's subscription to operate the service, then handled per the business's instructions at termination.",
            "Demo-booking and contact data: retained as long as needed to follow up on your request, then for contracting if it proceeds.",
          ],
        },
        {
          h: "5. Your rights",
          ps: [
            "Under the PDPL you have the right to know your data is processed, to access it, to correct it, and to request its destruction within the law's limits. If you are a customer of a subscribed business, requests go to that business as the data controller, and the platform assists in fulfilling them.",
            "For any request: ai@sautnajdi.ai.",
          ],
          links: [{ label: "Data deletion instructions", href: "/en/data-deletion" }],
        },
      ],
    },
    terms: {
      title: "Terms of Service",
      updated: "Last updated: 27 September 2026",
      intro:
        "These terms govern the use of the Saut Najdi website and services. By using the site or booking a demo you agree to them.",
      sections: [
        {
          h: "1. The service",
          ps: [
            "Saut Najdi is a hybrid AI answering platform: an AI voice agent that answers a subscribed business's customer calls, with WhatsApp, Telegram, website chat, SMS and email conversations landing in a unified team inbox, and escalation to a human employee under rules the business defines. The service is provided to businesses under a separate subscription agreement; there is no public self-signup.",
          ],
        },
        {
          h: "2. Using the site",
          ps: [
            "Site content is provided to describe the service. You may not misuse the site, attempt unauthorised access to platform systems, or use its content or trademarks without written permission.",
          ],
        },
        {
          h: "3. Demo bookings",
          ps: [
            "Demo bookings run through a third-party scheduling provider and are additionally subject to its terms. Information you provide in a booking is used per the privacy policy.",
          ],
        },
        {
          h: "4. Intellectual property",
          ps: [
            "All rights to the platform, the “صوت نجدي / Saut Najdi” brand, its logo, and this site's content are reserved to Saut Najdi.",
          ],
        },
        {
          h: "5. Liability",
          ps: [
            "Site content is provided as-is for general information; service obligations and levels are defined in the signed subscription agreement with each business. Site content is not itself a contractual promise.",
            "Subscription cancellation and refunds are governed by the Refund & Cancellation Policy published on this site.",
          ],
          links: [{ label: "Refund & Cancellation Policy", href: "/en/refund-policy" }],
        },
        {
          h: "6. Governing law",
          ps: [
            "These terms are governed by the laws of the Kingdom of Saudi Arabia, whose courts have jurisdiction over any dispute arising from them.",
          ],
        },
      ],
    },
    dpa: {
      title: "Data Processing Agreement — Summary",
      updated: "Last updated: 23 November 2026",
      intro:
        "This is a public summary of the Data Processing Agreement (DPA) subscribed businesses sign as part of contracting. The signed full version is the binding reference — request it at ai@sautnajdi.ai.",
      sections: [
        {
          h: "Roles",
          ps: [
            "The subscribed business is the data controller (it determines the purposes of processing); Saut Najdi is a data processor acting on the business's documented instructions and the PDPL.",
          ],
        },
        {
          h: "Processing commitments",
          ps: [
            "• Processing strictly to operate the service, per the business's instructions.",
            "• Permanent storage inside Saudi Arabia (Dammam), with full disclosure of sub-processors and their locations in a list provided on request and attached to this agreement, and notice before any change to them.",
            "• Technical and organisational measures: tenant isolation enforced at the database level, roles and permissions, an append-only audit log, and short-lived signed access links.",
            "• Recording retention follows the plan terms confirmed at activation: 90 days for Essential, 180 for Growth, 365 for Expansion, and by contract for Enterprise; automatic deletion at the end of the agreed period, and execution of the business's instructions for its data at termination.",
            "• Notification of any personal-data incident within statutory timelines.",
            "• Assistance with data-subject requests (access, correction, destruction).",
          ],
        },
      ],
    },
    dataDeletion: {
      title: "Data Deletion Instructions",
      updated: "Last updated: 25 November 2026",
      intro:
        "This page explains how to ask Saut Najdi to delete the data we hold about you, including conversation data received through WhatsApp, Facebook Messenger and Instagram.",
      sections: [
        {
          h: "1. Who this page is for",
          blocks: [
            {
              kind: "unordered",
              items: [
                "Anyone who messaged a business that uses Saut Najdi on WhatsApp, Messenger or Instagram.",
                "Businesses that connected a WhatsApp number, Facebook Page or Instagram account to Saut Najdi.",
              ],
            },
          ],
        },
        {
          h: "2. What we delete",
          blocks: [
            {
              kind: "unordered",
              items: [
                "Your messages and the conversation history we hold for you in the business's Saut Najdi inbox, with the summaries and notes linked to it.",
                "The identifier we keep from Meta to route your messages: the Page-scoped or Instagram-scoped ID, or your WhatsApp number.",
                "For businesses: the access token Meta issued for the connection, and the link between your Page or account and Saut Najdi.",
              ],
            },
            {
              kind: "paragraph",
              text: "This does not delete what Meta or the business itself holds: your messages stay in WhatsApp, Messenger or Instagram and with the business, under their own policies. We may keep what the law requires us or the business to keep, such as billing records, and we will tell you if so when we reply to your request.",
            },
          ],
        },
        {
          h: "3. How to ask",
          blocks: [
            {
              kind: "ordered",
              items: [
                "Email ai@sautnajdi.ai with the subject “Data deletion request”.",
                "Include the business you messaged, the channel (WhatsApp, Messenger or Instagram), the name or username you messaged from or your WhatsApp number, and the approximate date of the conversation.",
                "We may ask you to confirm the request comes from you before we act on it.",
              ],
            },
            {
              kind: "paragraph",
              text: "You can also send the request to the business directly: it controls its customers' data, and the platform helps it carry the request out.",
            },
          ],
        },
        {
          h: "4. Timeframe",
          ps: [
            "We complete the deletion in coordination with the business the conversation belongs to, and confirm it to you by email, within 30 days of receiving a complete request.",
            "We keep your request email and our replies for 12 months after we close the request, as a record that we answered it, and then delete them.",
          ],
        },
        {
          h: "5. For businesses: disconnecting a channel",
          ps: [
            "Disconnecting a Messenger or Instagram channel in the Saut Najdi dashboard (Settings → Channels → Messenger or Instagram → Disconnect) stops new messages from reaching us, asks Meta to unsubscribe our app from the Page or account, and deletes the access token we stored. To have the conversation history deleted as well, email us as described above.",
            "You can also remove Saut Najdi's access in your Facebook or Instagram account settings.",
          ],
          links: [{ label: "Privacy policy", href: "/en/privacy" }],
        },
      ],
    },
  },
};
