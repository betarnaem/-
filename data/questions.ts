import { Question, QuestionType, Difficulty } from '../types';

export const ALL_QUESTIONS: Question[] = [
  // 1-10: أسئلة سهلة (أساسية)
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو أبو الآباء والأنبياء؟", options:["موسى","إبراهيم","داود","يعقوب"], ans:1, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"كم عدد أسفار العهد الجديد؟", options:["39","27","66","73"], ans:1, difficulty: Difficulty.Easy},
  {category:"طقوس", type:QuestionType.MCQ, q:"ما هو أول الأسرار الكنسية السبعة؟", options:["التناول","الميرون","الكهنوت","المعمودية"], ans:3, difficulty: Difficulty.Easy},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس الذي يلقب بـ 'أمير الشهداء'؟", options:["مارمينا العجائبي","مارجرجس الروماني","الأنبا بيشوي","القديس إسطفانوس"], ans:1, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"في أي مدينة وُلد السيد المسيح؟", options:["الناصرة","أورشليم","بيت لحم","أريحا"], ans:2, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما هو اسم الجبل الذي صُلب عليه السيد المسيح؟", options:["جبل الزيتون","جبل طابور","جبل سيناء","الجلجثة"], ans:3, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو النبي الذي ابتلعه الحوت؟", options:["إيليا","يونان","إشعياء","دانيال"], ans:1, difficulty: Difficulty.Easy},
  {category:"أعياد", type:QuestionType.MCQ, q:"ما هو العيد الذي نحتفل فيه بقيامة السيد المسيح من بين الأموات؟", options:["عيد الميلاد","عيد الغطاس","عيد الصعود","عيد القيامة"], ans:3, difficulty: Difficulty.Easy},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو أول شهيد في المسيحية؟", options:["القديس بطرس","القديس بولس","القديس إسطفانوس","القديس مرقس"], ans:2, difficulty: Difficulty.Easy},
  {category:"قديسين", type:QuestionType.MCQ, q:"ما هو اسم والدة القديسة العذراء مريم؟", options:["أليصابات","سارة","حنة","مريم المجدلية"], ans:2, difficulty: Difficulty.Easy},

  // 11-20: أسئلة سهلة (إضافية)
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو الملك الذي بنى الهيكل الأول في أورشليم؟", options:["داود","سليمان","رحبعام","يربعام"], ans:1, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما هي أول وصية في الوصايا العشر؟", options:["لا تسرق","أكرم أباك وأمك","أنا هو الرب إلهك، لا يكن لك آلهة أخرى أمامي","لا تزن"], ans:2, difficulty: Difficulty.Easy},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس المعروف بـ 'شفيع الطلبة'؟", options:["الأنبا أبرآم","البابا كيرلس السادس","الأنبا رويس","الأنبا بيشوي"], ans:1, difficulty: Difficulty.Easy},
  {category:"طقوس", type:QuestionType.MCQ, q:"كم مرة يدور الكاهن حول المذبح في دورة البولس؟", options:["مرة واحدة","مرتين","ثلاث مرات","لا يدور"], ans:0, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو تلميذ السيد المسيح الذي كان جابي ضرائب؟", options:["بطرس","أندراوس","متى","يوحنا"], ans:2, difficulty: Difficulty.Easy},
  {category:"أعياد", type:QuestionType.MCQ, q:"ما هو العيد الذي يسبق عيد الميلاد مباشرة ويصام فيه صومًا انقطاعيًا؟", options:["عيد الختان","البرامون","عيد البشارة","رأس السنة"], ans:1, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو النبي الذي رأى رؤيا العظام اليابسة؟", options:["إرميا","إشعياء","حزقيال","دانيال"], ans:2, difficulty: Difficulty.Easy},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس الذي كان لصًا وصُلب بجوار السيد المسيح وآمن به؟", options:["برabbas","ديماس","جيستاس","سمعان القيرواني"], ans:1, difficulty: Difficulty.Easy},
  {category:"طقوس", type:QuestionType.MCQ, q:"ما هو اسم الخبز المستخدم في سر التناول؟", options:["القربان","الفطير","البركة","اللقمة"], ans:0, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو الذي قال 'ينبغي أن ذاك يزيد وأني أنا أنقص'؟", options:["بطرس الرسول","بولس الرسول","يوحنا المعمدان","السيد المسيح"], ans:2, difficulty: Difficulty.Easy},

  // 21-30: الكتاب المقدس (مستوى متوسط)
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"في أي إنجيل نجد 'عظة على السهل' التي توازي 'الموعظة على الجبل'؟", options:["متى","مرقس","لوقا","يوحنا"], ans:2, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو النبي الذي تنبأ بأن المسيح سيولد في بيت لحم؟", options:["إشعياء","إرميا","حزقيال","ميخا"], ans:3, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو رئيس الكهنة الذي أكل داود من خبز التقدمة في حضرته؟", options:["أخيمالك","أبياثار","صادوق","عالي"], ans:0, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما معنى كلمة 'عمانوئيل' التي وردت في سفر إشعياء؟", options:["الله معنا","المخلص القوي","ملك السلام","المشير العجيب"], ans:0, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"رسالة بولس الرسول إلى فليمون كُتبت بخصوص عبد هارب، ما هو اسم هذا العبد؟", options:["أنسيمس","تيخيكس","أبرودتس","ديماس"], ans:0, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"كم عدد الأصحاحات في سفر المزامير؟", options:["100","120","150","176"], ans:2, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"في سفر الرؤيا، الكنيسة التي وُصفت بأنها 'فاترة' هي كنيسة؟", options:["أفسس","سميرنا","ثياتيرا","لاودكية"], ans:3, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو ابن يعقوب الذي لم يولد من ليئة أو راحيل؟", options:["دان","جاد","أشير","كل ما سبق"], ans:3, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما هي السمة المميزة لرسالة يهوذا؟", options:["التركيز على المحبة","التحذير من المعلمين الكذبة","شرح الكهنوت","التأكيد على الإيمان"], ans:1, difficulty: Difficulty.Medium},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما هو السفر الذي يقرأ بالكامل في ليلة سبت الفرح (أبو غلمسيس)؟", options:["نشيد الأنشاد","أيوب","الرؤيا","الأمثال"], ans:2, difficulty: Difficulty.Medium},

  // 31-40: القديسين وآباء الكنيسة (مستوى صعب)
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو الإمبراطور الروماني الذي استشهد في عهده القديس مارجرجس؟", options:["نيرون","دقلديانوس","تراجان","قسطنطين"], ans:1, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"في أي مدينة كان القديس يوحنا ذهبي الفم أسقفًا؟", options:["روما","الإسكندرية","أنطاكية","القسطنطينية"], ans:3, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس الذي كتب treatise 'On the Incarnation' (تجسد الكلمة)؟", options:["البابا كيرلس عمود الدين","القديس أغسطينوس","البابا أثناسيوس الرسولي","القديس باسيليوس الكبير"], ans:2, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"ما هو الرمز الذي يُعرف به استشهاد القديسة كاترينا؟", options:["الأسد","السيف","العجلة المسننة","الصليب"], ans:2, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس الملقب بـ 'ثيؤلوغوس' (اللاهوتي) بالإضافة ليوحنا الحبيب؟", options:["القديس غريغوريوس النزينزي","القديس باسيليوس الكبير","القديس جيروم","القديس أمبروسيوس"], ans:0, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس الأنطاكي الذي كتب سبع رسائل للكنائس وهو في طريقه للاستشهاد في روما؟", options:["إغناطيوس الأنطاكي","بوليكاربوس السمرني","إيريناؤس","كليمندس الروماني"], ans:0, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"القديس بيشوي معروف بلقب 'الرجل الكامل حبيب مخلصنا الصالح'. أي جزء من جسده يقال أنه حمل به جسد المسيح؟", options:["يده اليمنى","كتفه","ظهره","صدره"], ans:1, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو البابا البطريرك الذي يُنسب إليه وضع القداس المعروف بالقداس الكيرلسي؟", options:["البابا كيرلس الأول (عمود الدين)","البابا كيرلس السادس","القديس مرقس الرسول","القديس باسيليوس الكبير"], ans:0, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هي القديسة المصرية التي كانت أميرة ثم ترهبنت وتُعرف بـ 'أم الرهبنة' للنساء؟", options:["القديسة دميانة","القديسة فيرينا","القديسة سارة","القديسة ثيؤدورا"], ans:2, difficulty: Difficulty.Hard},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو 'فيلسوف الشهداء' الذي دافع عن المسيحية أمام الأباطرة الرومان؟", options:["يوستينوس الشهيد","أوريجانوس","ترتليان","أثيناغوراس"], ans:0, difficulty: Difficulty.Hard},

  // 41-50: طقوس ولاهوت (مستوى صعب)
  {category:"طقوس", type:QuestionType.MCQ, q:"في أي ساعة من صلوات الأجبية نتذكر نزول الروح القدس على التلاميذ؟", options:["صلاة باكر","صلاة الساعة الثالثة","صلاة الساعة السادسة","صلاة الساعة التاسعة"], ans:1, difficulty: Difficulty.Hard},
  {category:"طقوس", type:QuestionType.MCQ, q:"ما هو اسم أول لحن يقال في خدمة تسبحة نصف الليل؟", options:["تين ثينو","كيري ليسون","الهوس الأول","إبصالية"], ans:0, difficulty: Difficulty.Hard},
  {category:"طقوس", type:QuestionType.MCQ, q:"ماذا تسمى الستارة التي تفصل بين صحن الكنيسة والهيكل؟", options:["حجاب الهيكل","الأيقونostasis","الباب الملوكي","المنجلية"], ans:0, difficulty: Difficulty.Hard},
  {category:"طقوس", type:QuestionType.MCQ, q:"في القداس الإلهي، قراءة 'البراكسيس' تكون من أي سفر في الكتاب المقدس؟", options:["سفر التكوين","سفر الرؤيا","سفر أعمال الرسل","رسالة كورنثوس"], ans:2, difficulty: Difficulty.Hard},
  {category:"طقوس", type:QuestionType.MCQ, q:"في طقس المعمودية، بماذا يُمسح المعمد بعد الثلاث غطسات مباشرة؟", options:["زيت الميرون","زيت أبو غلمسيس","زيت الغاليلاون","لا شيء"], ans:2, difficulty: Difficulty.Hard},
  {category:"طقوس", type:QuestionType.MCQ, q:"ما هو الاسم الطقسي لـ 'صلاة الصلح' في القداس الإلهي؟", options:["الأسباسموس","الأنافورا","القسمة","التحليل"], ans:0, difficulty: Difficulty.Hard},
  {category:"طقوس", type:QuestionType.MCQ, q:"في أي فترة من السنة الكنسية يستخدم 'اللحن الفرايحي'؟", options:["الصوم الكبير","زمن كيهك","الخماسين المقدسة","صوم الرسل"], ans:2, difficulty: Difficulty.Hard},
  {category:"لاهوت", type:QuestionType.MCQ, q:"بدعة 'أوطاخي' التي حُرمت في مجمع خلقيدونية، كانت تعلم ماذا عن طبيعة المسيح؟", options:["أن للمسيح طبيعتين منفصلتين","أن الطبيعة البشرية ذابت في الطبيعة الإلهية","أن المسيح إنسان فقط","أن الآب هو الذي تألم على الصليب"], ans:1, difficulty: Difficulty.Hard},
  {category:"لاهوت", type:QuestionType.MCQ, q:"مصطلح 'الثيؤطوكوس' الذي أقره مجمع أفسس يعني؟", options:["والدة الإله","القديسة الدائمة البتولية","حاملة الإله","شفيعة المؤمنين"], ans:0, difficulty: Difficulty.Hard},
  {category:"طقوس", type:QuestionType.MCQ, q:"ما هو الـ 'إبصالية' في التسبحة؟", options:["مديح للقديسين","طلبة أو صلاة موزونة","جزء من الهوس","تمجيد للعذراء"], ans:1, difficulty: Difficulty.Hard},

  // 51-60: أعياد وتاريخ الكنيسة (مستوى صعب)
  {category:"أعياد", type:QuestionType.MCQ, q:"عيد الظهور الإلهي (الغطاس) يحتفل بمعمودية السيد المسيح وإعلان ماذا؟", options:["بدء خدمة المسيح العلنية","إعلان الثالوث القدوس","تأسيس سر المعمودية","توبة الخطاة"], ans:1, difficulty: Difficulty.Hard},
  {category:"تاريخ", type:QuestionType.MCQ, q:"في أي مجمع مسكوني تم إقرار قانون الإيمان من 'نؤمن بإله واحد' حتى 'والروح القدس'؟", options:["مجمع نيقية","مجمع القسطنطينية","مجمع أفسس","مجمع خلقيدونية"], ans:0, difficulty: Difficulty.Hard},
  {category:"أعياد", type:QuestionType.MCQ, q:"صوم نينوى (يونان) يسبق الصوم الكبير بـ؟", options:["أسبوع واحد","أسبوعين","ثلاثة أسابيع","عشرة أيام"], ans:1, difficulty: Difficulty.Hard},
  {category:"تاريخ", type:QuestionType.MCQ, q:"من هو البطريرك القبطي الذي حضر مجمع خلقيدونية ورفض مقرراته؟", options:["البابا أثناسيوس","البابا كيرلس الأول","البابا ديسقورس","البابا بطرس خاتم الشهداء"], ans:2, difficulty: Difficulty.Hard},
  {category:"أعياد", type:QuestionType.MCQ, q:"سبت لعازر هو السبت الذي يسبق مباشرة أي عيد؟", options:["عيد القيامة","عيد الغطاس","أحد الشعانين","عيد الصليب"], ans:2, difficulty: Difficulty.Hard},
  {category:"تاريخ", type:QuestionType.MCQ, q:"ما هي البدعة الرئيسية التي واجهها مجمع نيقية عام 325م؟", options:["النسطورية","الأوطاخية","الآريوسية","السبتية"], ans:2, difficulty: Difficulty.Hard},
  {category:"أعياد", type:QuestionType.MCQ, q:"في أي يوم من أسبوع الآلام تقرأ نبوات العهد القديم بأكملها في 'صلاة البصخة'؟", options:["الاثنين","الثلاثاء","الخميس الكبير","الجمعة العظيمة"], ans:2, difficulty: Difficulty.Hard},
  {category:"تاريخ", type:QuestionType.MCQ, q:"ماذا يعني مصطلح 'الفليوكوي' الذي كان أحد أسباب الانشقاق الكبير عام 1054؟", options:["'والابن'","'وابن الله'","'من الآب'","'والروح القدس'"], ans:0, difficulty: Difficulty.Hard},
  {category:"أعياد", type:QuestionType.MCQ, q:"كم مرة تحتفل الكنيسة القبطية بعيد الصليب في السنة، وما هي الشهور؟", options:["مرة واحدة (سبتمبر)","مرتين (مارس وسبتمبر)","ثلاث مرات (مارس، يوليو، سبتمبر)","مرتين (مارس وأكتوبر)"], ans:1, difficulty: Difficulty.Hard},
  {category:"تاريخ", type:QuestionType.MCQ, q:"ما هو الاسم الذي أُطلق على عصر الاضطهاد الروماني الأكثر عنفًا ضد المسيحيين؟", options:["عصر نيرون","عصر دقلديانوس","عصر ماركوس أوريليوس","عصر تراجان"], ans:1, difficulty: Difficulty.Hard},

  // 61-70: عام ومفاهيم (مستوى صعب)
  {category:"عام", type:QuestionType.MCQ, q:"ما هو الاسم الذي يطلق على مجموعة أقوال آباء البرية؟", options:["بستان الرهبان","الدسقولية","المواعظ","الخولاجي"], ans:0, difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"في الأيقونة الأرثوذكسية، ما الذي يرمز إليه اللون الذهبي عادة؟", options:["النار الإلهية","القداسة والمجد السماوي","الحزن والتوبة","الطبيعة البشرية"], ans:1, difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"كلمة 'ليتورجية' اليونانية الأصل، ماذا تعني حرفيًا؟", options:["عمل مقدس","خدمة الشعب","صلاة جماعية","تقدمة وذبيحة"], ans:1, difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"ما هو المصطلح اللاهوتي الذي يصف عملية تأله الإنسان أو اتحاده بالله بالنعمة؟", options:["الثيؤسيس","الخلاص","التبرير","التقديس"], ans:0, difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"من هو أول بابا للإسكندرية من الرهبان (من خارج سلك الإكليروس)؟", options:["البابا أثناسيوس","البابا ياروكلاس","البابا إبريموس","البابا ديمتريوس الكرام"], ans:2, difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"ما هو الاسم الآخر لـ 'صلاة يسوع'؟", options:["الصلاة الربانية","صلاة القلب","صلاة الشكر","صلاة النوم"], ans:1, difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"الكنيسة القبطية الأرثوذكسية تنتمي إلى عائلة الكنائس؟", options:["الخلقيدونية","اللاخلقيدونية (الأرثوذكسية المشرقية)","النسطورية","الكاثوليكية"], ans:1, difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"ما هو 'الخولاجي'؟", options:["كتاب صلوات القداس الإلهي","كتاب التسبحة السنوية","كتاب قراءات الكنيسة","كتاب تاريخ البطاركة"], ans:0, difficulty: Difficulty.Hard},
  {category:"تفاعلي", type:QuestionType.Open, q:"أكمل المقطع من القداس الغريغوري: 'يا الله العظيم الأبدي، الذي جبل الإنسان على...'", options:[], ans:"غير فساد", difficulty: Difficulty.Hard},
  {category:"عام", type:QuestionType.MCQ, q:"ما هو 'السنكسار'؟", options:["كتاب سير القديسين مرتب حسب أيام السنة","كتاب ألحان الكنيسة","كتاب الطقوس","كتاب عظات الآباء"], ans:0, difficulty: Difficulty.Hard},

  // 71-80: أسئلة سهلة إضافية
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو النبي الذي أنزل الله عليه نارًا من السماء لتأكل الذبيحة؟", options:["إيليا","إليشع","إشعياء","إرميا"], ans:0, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما هو اسم الملاك الذي بشر العذراء مريم بميلاد السيد المسيح؟", options:["ميخائيل","غبريال","رافائيل","سوريال"], ans:1, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"كم عدد التلاميذ الذين اختارهم السيد المسيح؟", options:["7","10","12","70"], ans:2, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"من هو القديس الذي كتب سفر الرؤيا؟", options:["بطرس الرسول","بولس الرسول","يوحنا الحبيب","مرقس الرسول"], ans:2, difficulty: Difficulty.Easy},
  {category:"طقوس", type:QuestionType.MCQ, q:"ما هو لون ملابس الكاهن في فترة الخماسين المقدسة؟", options:["الأحمر","الأسود","الأبيض","الذهبي"], ans:2, difficulty: Difficulty.Easy},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس المعروف بـ 'أبو الرهبان'؟", options:["الأنبا باخوميوس","الأنبا أنطونيوس","الأنبا مقار","الأنبا بولا"], ans:1, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما هو أطول سفر في العهد الجديد من حيث عدد الأصحاحات؟", options:["إنجيل متى","إنجيل لوقا","سفر أعمال الرسل","رسالة رومية"], ans:2, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"ما هي أول معجزة صنعها السيد المسيح؟", options:["إقامة لعازر","إشباع الجموع","شفاء الأعمى","تحويل الماء إلى خمر"], ans:3, difficulty: Difficulty.Easy},
  {category:"قديسين", type:QuestionType.MCQ, q:"من هو القديس الذي كان أسقفًا على مدينة الإسكندرية ودافع عن الإيمان في مجمع نيقية؟", options:["البابا كيرلس","البابا أثناسيوس","البابا ديسقورس","القديس مرقس"], ans:1, difficulty: Difficulty.Easy},
  {category:"كتاب مقدس", type:QuestionType.MCQ, q:"في أي نهر اعتمد السيد المسيح؟", options:["نهر النيل","نهر الأردن","نهر الفرات","نهر دجلة"], ans:1, difficulty: Difficulty.Easy}
];