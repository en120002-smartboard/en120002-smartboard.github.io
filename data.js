window.BOOK_DATA = {
  course: {
    code: 'พต120002 (EN120002)',
    titleTh: 'ภาษาอังกฤษเพื่อเอาชีวิตรอดจากภัยพิบัติทางธรรมชาติ',
    titleEn: 'English for Natural Disaster Survival',
    level: 'ระดับประถมศึกษา (3 หน่วยกิต • 120 ชั่วโมง)',
    curriculum: 'หลักสูตรส่งเสริมการเรียนรู้เพื่อคุณวุฒิตามระดับการศึกษาขั้นพื้นฐาน พุทธศักราช 2567 (ฉบับปรับปรุง พ.ศ. 2569)',
    heroImg: 'assets/cover_hero.jpg'
  },

  units: [
    {
      id: 1,
      code: 'บทที่ 1',
      titleTh: 'รู้จักภัยพิบัติและคำศัพท์พื้นฐาน',
      titleEn: 'Basic Disaster Vocabulary & Awareness',
      color: '#0F4C81',
      accent: '#0284C7',
      bgSoft: '#E0F2FE',
      heroImg: 'assets/u1_disasters.jpg',
      gallery: [
        { img: 'assets/u1_disasters.jpg', cap: '1.1 ประเภทของภัยพิบัติทางธรรมชาติ (Natural Disasters)' },
        { img: 'assets/u1_places.jpg', cap: '1.3 สถานที่หลบภัย พื้นที่สูง และจุดนัดพบ (Safe Places)' },
        { img: 'assets/u1_supplies.jpg', cap: '1.4 อุปกรณ์ฉุกเฉินเบื้องต้น (Emergency Supplies)' },
        { img: 'assets/u1_earthquake.jpg', cap: '1.6 แผ่นดินไหว: Drop, Cover, and Hold On!' }
      ],
      vocab: [
        { en: 'natural disaster', pron: 'แนช-เชอ-เริล ดิ-ซาส-เทอะ', th: 'ภัยพิบัติทางธรรมชาติ', cat: 'ภัยพิบัติ', icon: '🌍', img: 'assets/u1_disasters.jpg', exEn: 'A flood is a natural disaster.', exTh: 'น้ำท่วมเป็นภัยพิบัติทางธรรมชาติ' },
        { en: 'flood', pron: 'ฟลัด', th: 'น้ำท่วม / อุทกภัย', cat: 'ภัยพิบัติ', icon: '🌊', img: 'assets/u1_disasters.jpg', exEn: 'There is a flood in my village.', exTh: 'เกิดน้ำท่วมในหมู่บ้านของฉัน' },
        { en: 'flash flood', pron: 'แฟลช ฟลัด', th: 'น้ำป่าไหลหลาก', cat: 'ภัยพิบัติ', icon: '🏞️', img: 'assets/u1_disasters.jpg', exEn: 'Beware of a flash flood near the mountain.', exTh: 'ระวังน้ำป่าไหลหลากใกล้ภูเขา' },
        { en: 'storm', pron: 'สตอร์ม', th: 'พายุฝนฟ้าคะนอง', cat: 'ภัยพิบัติ', icon: '⛈️', img: 'assets/u1_disasters.jpg', exEn: 'There is a big storm outside.', exTh: 'มีพายุลูกใหญ่อยู่ข้างนอก' },
        { en: 'earthquake', pron: 'เอิร์ธ-เควก', th: 'แผ่นดินไหว', cat: 'ภัยพิบัติ', icon: '🏚️', img: 'assets/u1_earthquake.jpg', exEn: 'Drop, cover, and hold on during an earthquake!', exTh: 'หมอบ กำบัง และยึดจับเมื่อเกิดแผ่นดินไหว!' },
        { en: 'wildfire', pron: 'ไวลด์-ไฟเออร์', th: 'ไฟป่า', cat: 'ภัยพิบัติ', icon: '🔥', img: 'assets/u1_disasters.jpg', exEn: 'Wear a mask when there is smoke from a wildfire.', exTh: 'สวมหน้ากากเมื่อมีควันจากไฟป่า' },
        { en: 'landslide', pron: 'แลนด์-สไลด์', th: 'ดินโคลนถล่ม', cat: 'ภัยพิบัติ', icon: '⛰️', img: 'assets/u1_disasters.jpg', exEn: 'Heavy rain can cause a landslide.', exTh: 'ฝนตกหนักอาจทำให้เกิดดินโคลนถล่ม' },
        { en: 'drought', pron: 'เดราท์', th: 'ภัยแล้ง', cat: 'ภัยพิบัติ', icon: '☀️', img: 'assets/u1_disasters.jpg', exEn: 'Save water during a drought.', exTh: 'ประหยัดน้ำในช่วงเกิดภัยแล้ง' },
        { en: 'safe', pron: 'เซฟ', th: 'ปลอดภัย', cat: 'ความปลอดภัย', icon: '🛡️', img: 'assets/u1_places.jpg', exEn: 'We are safe at the shelter.', exTh: 'พวกเราปลอดภัยอยู่ที่ศูนย์พักพิง' },
        { en: 'dangerous', pron: 'เดน-เจอ-รัส', th: 'อันตราย', cat: 'ความปลอดภัย', icon: '⚠️', img: 'assets/u1_disasters.jpg', exEn: 'Deep flood water is dangerous.', exTh: 'น้ำท่วมลึกเป็นอันตราย' },
        { en: 'shelter', pron: 'เชล-เทอะ', th: 'ศูนย์พักพิง / ที่หลบภัย', cat: 'สถานที่', icon: '🏛️', img: 'assets/u1_places.jpg', exEn: 'Go to the safe shelter.', exTh: 'เดินทางไปที่ศูนย์พักพิงปลอดภัย' },
        { en: 'high ground', pron: 'ไฮ กราวนด์', th: 'พื้นที่สูง / ที่ดอน', cat: 'สถานที่', icon: '⛰️', img: 'assets/u1_places.jpg', exEn: 'Move to high ground immediately.', exTh: 'ย้ายขึ้นไปบนพื้นที่สูงทันที' },
        { en: 'meeting point', pron: 'มีท-ทิง พอยท์', th: 'จุดนัดพบ / จุดรวมพล', cat: 'สถานที่', icon: '📍', img: 'assets/u1_places.jpg', exEn: 'Wait at the school meeting point.', exTh: 'รออยู่ที่จุดนัดพบของโรงเรียน' },
        { en: 'flashlight', pron: 'แฟลช-ไลท์', th: 'ไฟฉาย', cat: 'อุปกรณ์ฉุกเฉิน', icon: '🔦', img: 'assets/u1_supplies.jpg', exEn: 'I have a flashlight in my bag.', exTh: 'ฉันมีไฟฉายอยู่ในกระเป๋า' },
        { en: 'whistle', pron: 'วิส-เซิล', th: 'นกหวีดขอความช่วยเหลือ', cat: 'อุปกรณ์ฉุกเฉิน', icon: '📣', img: 'assets/u1_supplies.jpg', exEn: 'Blow the whistle to call for help.', exTh: 'เป่านกหวีดเพื่อเรียกขอความช่วยเหลือ' },
        { en: 'first-aid kit', pron: 'เฟิร์สท-เอด คิท', th: 'ชุดปฐมพยาบาลเบื้องต้น', cat: 'อุปกรณ์ฉุกเฉิน', icon: '🧰', img: 'assets/u1_supplies.jpg', exEn: 'Keep a first-aid kit at home.', exTh: 'เก็บชุดปฐมพยาบาลไว้ที่บ้าน' },
        { en: 'drinking water', pron: 'ดริง-คิง วอ-เทอะ', th: 'น้ำดื่มสะอาด', cat: 'อุปกรณ์ฉุกเฉิน', icon: '💧', img: 'assets/u1_supplies.jpg', exEn: 'We need clean drinking water.', exTh: 'พวกเราต้องการน้ำดื่มสะอาด' },
        { en: 'raincoat', pron: 'เรน-โคท', th: 'เสื้อกันฝน', cat: 'อุปกรณ์ฉุกเฉิน', icon: '🧥', img: 'assets/u1_supplies.jpg', exEn: 'Put on your yellow raincoat.', exTh: 'สวมเสื้อกันฝนสีเหลืองของคุณ' }
      ],
      sentences: [
        { pattern: 'There is a + [ภัยพิบัติ].', en: 'There is a big storm.', pron: 'แดร์ อีส อะ บิก สตอร์ม', th: 'เกิดพายุลูกใหญ่' },
        { pattern: 'It is + [สภาพ].', en: 'It is safe here.', pron: 'อิท อีส เซฟ เฮียร์', th: 'ที่นี่ปลอดภัย' },
        { pattern: 'I have a + [อุปกรณ์].', en: 'I have a flashlight and a whistle.', pron: 'ไอ แฮฟว์ อะ แฟลช-ไลท์ แอนด์ อะ วิส-เซิล', th: 'ฉันมีไฟฉายและนกหวีด' },
        { pattern: 'Go to + [สถานที่ปลอดภัย].', en: 'Go to the shelter on high ground.', pron: 'โก ทู เดอะ เชล-เทอะ ออน ไฮ กราวนด์', th: 'ไปที่ศูนย์พักพิงบนพื้นที่สูง' },
        { pattern: 'หลักปฏิบัติแผ่นดินไหว', en: 'Drop, Cover, and Hold On!', pron: 'ดรอพ คัฟ-เวอะ แอนด์ โฮลด์ ออน!', th: 'หมอบลง กำบังใต้โต๊ะ และยึดจับขาโต๊ะไว้!' }
      ],
      dialogue: {
        title: 'พายุกำลังมาที่โรงเรียน! (A Storm at School)',
        img: 'assets/u1_earthquake.jpg',
        roleA: 'Teacher (คุณครู)',
        roleB: 'Students (นักเรียน)',
        lines: [
          { role: 'A', speaker: 'Teacher', en: 'Look outside! Dark clouds are coming. There is a storm.', th: 'มองข้างนอกสิ! เมฆดำกำลังมา เกิดพายุแล้ว' },
          { role: 'B', speaker: 'Nam', en: 'It is raining heavily! Is it dangerous, teacher?', th: 'ฝนกำลังตกหนักมาก! มันอันตรายไหมคะคุณครู?' },
          { role: 'A', speaker: 'Teacher', en: 'Stay calm, children. Stay inside the classroom and close the windows.', th: 'ตั้งสติให้ดีเด็ก ๆ อยู่ในห้องเรียนและปิดหน้าต่างนะ' },
          { role: 'B', speaker: 'Ton', en: 'Teacher, the lights went out! I have a flashlight in my bag.', th: 'คุณครูครับ ไฟดับแล้ว! ผมมีไฟฉายอยู่ในกระเป๋าครับ' },
          { role: 'A', speaker: 'Teacher', en: 'Good job, Ton! We are safe here.', th: 'เก่งมากต้น! พวกเราปลอดภัยอยู่ที่นี่แล้ว' }
        ]
      }
    },

    {
      id: 2,
      code: 'บทที่ 2',
      titleTh: 'การสื่อสารเมื่อเกิดภัยพิบัติ',
      titleEn: 'Communicating During a Disaster',
      color: '#C2410C',
      accent: '#EA580C',
      bgSoft: '#FFEDD5',
      heroImg: 'assets/u2_help.jpg',
      gallery: [
        { img: 'assets/u2_help.jpg', cap: '2.1 การขอความช่วยเหลือและโทรแจ้งสายด่วน (Asking for Help)' },
        { img: 'assets/u2_injury.jpg', cap: '2.3 การบอกอาการบาดเจ็บและการปฐมพยาบาล (Telling Injury)' },
        { img: 'assets/u2_commands.jpg', cap: '2.4 การปฏิบัติตามคำสั่ง: Walk, Don’t Run!' },
        { img: 'assets/u2_signs.jpg', cap: '2.5 การสังเกตป้ายความปลอดภัยและเขตอันตราย (Safety Signs)' }
      ],
      vocab: [
        { en: 'Help me, please!', pron: 'เฮลพ์ มี พลีส!', th: 'ได้โปรดช่วยฉันด้วย!', cat: 'ขอความช่วยเหลือ', icon: '🆘', img: 'assets/u2_help.jpg', exEn: 'Help me, please! I am on the second floor.', exTh: 'ได้โปรดช่วยฉันด้วย! ฉันอยู่บนชั้นสอง' },
        { en: 'ambulance', pron: 'แอม-บิว-แลนซ์', th: 'รถพยาบาลฉุกเฉิน (1669)', cat: 'ขอความช่วยเหลือ', icon: '🚑', img: 'assets/u2_help.jpg', exEn: 'Please send an ambulance! Call 1669.', exTh: 'กรุณาส่งรถพยาบาลมาด้วย! โทร 1669' },
        { en: 'trapped', pron: 'แทรพท์', th: 'ติดขังอยู่ข้างใน', cat: 'สถานการณ์', icon: '🚪', img: 'assets/u2_help.jpg', exEn: 'We are trapped on the roof.', exTh: 'พวกเราติดอยู่บนหลังคา' },
        { en: 'rising', pron: 'ไร-ซิง', th: 'กำลังเพิ่มสูงขึ้น (ระดับน้ำ)', cat: 'สถานการณ์', icon: '📈', img: 'assets/u2_help.jpg', exEn: 'The flood water is rising fast.', exTh: 'ระดับน้ำท่วมกำลังสูงขึ้นอย่างรวดเร็ว' },
        { en: 'blocked', pron: 'บล็อกท์', th: 'ถูกปิดกั้น / ผ่านไม่ได้', cat: 'สถานการณ์', icon: '🚧', img: 'assets/u2_signs.jpg', exEn: 'A tree fell down. The road is blocked.', exTh: 'ต้นไม้ล้ม ถนนถูกปิดกั้นผ่านไม่ได้' },
        { en: 'hurt / injured', pron: 'เฮิร์ท / อิน-เจิร์ด', th: 'ได้รับบาดเจ็บ', cat: 'อาการบาดเจ็บ', icon: '🤕', img: 'assets/u2_injury.jpg', exEn: 'My leg hurts. I cannot walk.', exTh: 'ฉันเจ็บขา ฉันเดินไม่ไหว' },
        { en: 'bleeding', pron: 'บลีด-ดิง', th: 'เลือดไหลออก', cat: 'อาการบาดเจ็บ', icon: '🩸', img: 'assets/u2_injury.jpg', exEn: 'I have a cut on my knee. It is bleeding.', exTh: 'หัวเข่าฉันถูกบาดและมีเลือดออก' },
        { en: 'fever', pron: 'ฟี-เวอะ', th: 'อาการไข้ ตัวร้อน', cat: 'อาการเจ็บป่วย', icon: '🤒', img: 'assets/u2_injury.jpg', exEn: 'My sister has a high fever.', exTh: 'น้องสาวของฉันมีไข้สูง' },
        { en: 'dizzy', pron: 'ดิซ-ซี', th: 'เวียนศีรษะ หน้ามืด', cat: 'อาการเจ็บป่วย', icon: '😵', img: 'assets/u2_injury.jpg', exEn: 'Grandmother feels dizzy.', exTh: 'คุณย่ารู้สึกเวียนศีรษะ' },
        { en: 'Stay calm!', pron: 'สเตย์ คาล์ม!', th: 'ตั้งสติให้สงบ!', cat: 'คำสั่ง/คำเตือน', icon: '🧘', img: 'assets/u2_commands.jpg', exEn: 'Stay calm and listen to the teacher.', exTh: 'ตั้งสติและฟังคุณครู' },
        { en: 'Walk, don’t run!', pron: 'วอล์ค โดนท์ รัน!', th: 'ให้เดิน อย่าวิ่ง!', cat: 'คำสั่ง/คำเตือน', icon: '🚶', img: 'assets/u2_commands.jpg', exEn: 'Walk down the stairs, don’t run!', exTh: 'เดินลงบันได อย่าวิ่ง!' },
        { en: 'Don’t touch!', pron: 'โดนท์ ทัช!', th: 'ห้ามแตะต้องเด็ดขาด!', cat: 'คำสั่ง/คำเตือน', icon: '⚡', img: 'assets/u2_signs.jpg', exEn: 'Don’t touch the electric wire!', exTh: 'ห้ามแตะสายไฟเด็ดขาด!' },
        { en: 'EXIT', pron: 'เอ็ก-ซิท', th: 'ป้ายทางออกฉุกเฉิน (สีเขียว)', cat: 'ป้ายความปลอดภัย', icon: '🟢', img: 'assets/u2_commands.jpg', exEn: 'Follow the green EXIT sign.', exTh: 'เดินตามป้ายทางออกสีเขียวไป' },
        { en: 'DANGER / NO ENTRY', pron: 'เดน-เจอะ / โน เอน-ทรี', th: 'ป้ายอันตราย / ห้ามเข้า (สีแดง)', cat: 'ป้ายความปลอดภัย', icon: '🔴', img: 'assets/u2_signs.jpg', exEn: 'Stop! The red sign says NO ENTRY.', exTh: 'หยุด! ป้ายสีแดงเขียนว่าห้ามเข้า' }
      ],
      sentences: [
        { pattern: 'การขอความช่วยเหลือ', en: 'Please help us! We need help.', pron: 'พลีส เฮลพ์ อัส! วี นีด เฮลพ์', th: 'ได้โปรดช่วยพวกเราด้วย! พวกเราต้องการความช่วยเหลือ' },
        { pattern: 'การบอกสถานที่และสถานการณ์', en: 'I am at school on the second floor. The water is rising.', pron: 'ไอ แอม แอท สคูล ออน เดอะ เซค-เคินด์ ฟลอร์ เดอะ วอ-เทอะ อีส ไร-ซิง', th: 'ฉันอยู่ที่โรงเรียนบนชั้นสอง ระดับน้ำกำลังสูงขึ้น' },
        { pattern: 'การบอกอาการบาดเจ็บ', en: 'My leg hurts, and my knee is bleeding.', pron: 'มาย เลก เฮิร์ทส์ แอนด์ มาย นี อีส บลีด-ดิง', th: 'ฉันเจ็บขา และหัวเข่ามีเลือดไหล' },
        { pattern: 'คำสั่งห้ามเพื่อความปลอดภัย', en: 'Don’t panic! Don’t use the elevator!', pron: 'โดนท์ แพน-นิค! โดนท์ ยูส ดิ เอล-ลิ-เว-เทอะ!', th: 'อย่าตื่นตระหนก! ห้ามใช้ลิฟต์!' }
      ],
      dialogue: {
        title: 'โทรศัพท์แจ้งเหตุน้ำท่วมฉุกเฉิน (Emergency Hotline Call)',
        img: 'assets/u2_help.jpg',
        roleA: 'Operator (เจ้าหน้าที่ศูนย์ฉุกเฉิน)',
        roleB: 'Keng (เด็กชายเก่ง)',
        lines: [
          { role: 'A', speaker: 'Operator', en: 'Emergency Center. What happened?', th: 'ศูนย์รับแจ้งเหตุฉุกเฉินค่ะ เกิดอะไรขึ้นคะ?' },
          { role: 'B', speaker: 'Keng', en: 'Help us, please! There is a flash flood in our village.', th: 'ช่วยพวกเราด้วยครับ! เกิดน้ำป่าไหลหลากในหมู่บ้านครับ' },
          { role: 'A', speaker: 'Operator', en: 'Stay calm. Where are you right now?', th: 'ตั้งสติไว้นะคะ ตอนนี้คุณอยู่ที่ไหนคะ?' },
          { role: 'B', speaker: 'Keng', en: 'I am at home with my sister. We are on the second floor.', th: 'ผมอยู่ที่บ้านกับน้องสาว พวกเราอยู่บนชั้นสองครับ' },
          { role: 'A', speaker: 'Operator', en: 'Is anyone hurt?', th: 'มีใครได้รับบาดเจ็บไหมคะ?' },
          { role: 'B', speaker: 'Keng', en: 'My sister has a cut on her foot, and she feels scared.', th: 'น้องสาวมีแผลบาดที่เท้าและกลัวมากครับ' },
          { role: 'A', speaker: 'Operator', en: 'Don’t walk in the water! Stay on the second floor. Rescuers are coming.', th: 'ห้ามเดินลุยน้ำนะคะ! รออยู่บนชั้นสอง เจ้าหน้าที่กู้ภัยกำลังไปช่วยค่ะ' }
        ]
      }
    },

    {
      id: 3,
      code: 'บทที่ 3',
      titleTh: 'การสื่อสารกับเจ้าหน้าที่และผู้ให้ความช่วยเหลือ',
      titleEn: 'Communicating with Rescuers & Aid Workers',
      color: '#0E7490',
      accent: '#0891B2',
      bgSoft: '#ECFEFF',
      heroImg: 'assets/u3_rescuers.jpg',
      gallery: [
        { img: 'assets/u3_rescuers.jpg', cap: '3.1 เจ้าหน้าที่กู้ภัยและผู้ให้ความช่วยเหลือ (Rescuers & Aid Workers)' },
        { img: 'assets/u3_idcard.jpg', cap: '3.2 การแนะนำตนเองและแสดงบัตรข้อมูลฉุกเฉิน (Emergency ID Card)' },
        { img: 'assets/u3_family_rescue.jpg', cap: '3.3 การแจ้งจำนวนสมาชิกและกลุ่มเปราะบาง (Helping Vulnerable People)' },
        { img: 'assets/u3_shelter_thanks.jpg', cap: '3.6 การรับความช่วยเหลือและกล่าวขอบคุณอย่างสุภาพ (Thank You!)' }
      ],
      vocab: [
        { en: 'rescuer', pron: 'เรส-คิว-เออะ', th: 'เจ้าหน้าที่กู้ภัย', cat: 'ผู้ช่วยเหลือ', icon: '🦺', img: 'assets/u3_rescuers.jpg', exEn: 'The rescuer helps us onto the boat.', exTh: 'เจ้าหน้าที่กู้ภัยช่วยพาเราขึ้นเรือ' },
        { en: 'firefighter', pron: 'ไฟเออร์-ไฟท์-เทอะ', th: 'นักดับเพลิง', cat: 'ผู้ช่วยเหลือ', icon: '👨‍🚒', img: 'assets/u3_rescuers.jpg', exEn: 'Firefighters put out the fire.', exTh: 'นักดับเพลิงช่วยดับไฟ' },
        { en: 'doctor & nurse', pron: 'ด็อก-เทอะ แอนด์ เนิร์ส', th: 'แพทย์และพยาบาล', cat: 'ผู้ช่วยเหลือ', icon: '👩‍⚕️', img: 'assets/u3_rescuers.jpg', exEn: 'My father needs to see a doctor.', exTh: 'คุณพ่อของฉันต้องการพบแพทย์' },
        { en: 'volunteer', pron: 'วอล-ลัน-เทียร์', th: 'อาสาสมัคร', cat: 'ผู้ช่วยเหลือ', icon: '🤝', img: 'assets/u3_shelter_thanks.jpg', exEn: 'Volunteers give us water and food.', exTh: 'อาสาสมัครมอบน้ำและอาหารให้พวกเรา' },
        { en: 'address', pron: 'แอด-เดรส', th: 'ที่อยู่ บ้านเลขที่', cat: 'ที่อยู่', icon: '🏠', img: 'assets/u3_idcard.jpg', exEn: 'Here is my home address on my card.', exTh: 'นี่คือที่อยู่บ้านของฉันบนบัตร' },
        { en: 'near / opposite', pron: 'เนียร์ / ออพ-โพ-ซิท', th: 'ใกล้กับ / ตรงข้ามกับ', cat: 'ที่อยู่', icon: '📍', img: 'assets/u3_idcard.jpg', exEn: 'My house is near the temple, opposite the market.', exTh: 'บ้านฉันอยู่ใกล้วัด ตรงข้ามตลาด' },
        { en: 'elderly', pron: 'เอล-เดอ-ลี', th: 'ผู้สูงอายุ / คนชรา', cat: 'บุคคลสำคัญ', icon: '👵', img: 'assets/u3_family_rescue.jpg', exEn: 'My grandmother is elderly. She cannot walk fast.', exTh: 'คุณย่าเป็นผู้สูงอายุ เดินเร็วไม่ไหว' },
        { en: 'baby & children', pron: 'เบ-บี แอนด์ ชิล-เดริน', th: 'ทารกและเด็ก ๆ', cat: 'บุคคลสำคัญ', icon: '👶', img: 'assets/u3_family_rescue.jpg', exEn: 'There is one baby and two children.', exTh: 'มีทารก 1 คน และเด็ก 2 คน' },
        { en: 'thirsty & hungry', pron: 'เธิร์ส-ที แอนด์ ฮัง-กรี', th: 'กระหายน้ำและหิวอาหาร', cat: 'ความต้องการ', icon: '🥣', img: 'assets/u3_shelter_thanks.jpg', exEn: 'We are thirsty and hungry.', exTh: 'พวกเรากระหายน้ำและหิวข้าว' },
        { en: 'blanket', pron: 'แบลง-เค็ท', th: 'ผ้าห่มกันหนาว', cat: 'ความต้องการ', icon: '🛏️', img: 'assets/u3_shelter_thanks.jpg', exEn: 'Could we have two warm blankets, please?', exTh: 'พวกเราขอผ้าห่มอุ่น ๆ 2 ผืนได้ไหมคะ?' },
        { en: 'medicine', pron: 'เมด-ดิ-ซิน', th: 'ยารักษาโรค / ยาประจำตัว', cat: 'ความต้องการ', icon: '💊', img: 'assets/u3_shelter_thanks.jpg', exEn: 'Grandma needs her heart medicine.', exTh: 'คุณย่าต้องการยาโรคหัวใจประจำตัว' },
        { en: 'Thank you very much!', pron: 'แธงค์ คิว เว-รี มัช!', th: 'ขอบคุณมากครับ/ค่ะ!', cat: 'มารยาทสื่อสาร', icon: '🙏', img: 'assets/u3_shelter_thanks.jpg', exEn: 'Thank you very much for helping my family!', exTh: 'ขอบคุณมากค่ะที่ช่วยเหลือครอบครัวของหนู!' }
      ],
      sentences: [
        { pattern: 'แนะนำชื่อและอายุ', en: 'My name is Mali Jaidee. I am eleven years old.', pron: 'มาย เนม อีส มะ-ลิ ใจ-ดี ไอ แอม อิ-เลฟ-เวิน เยียร์ส โอลด์', th: 'หนูชื่อมะลิ ใจดี อายุ 11 ปีค่ะ' },
        { pattern: 'บอกที่อยู่และจุดสังเกต', en: 'I live at 45 Moo 3, near Wat Klong Ha Temple.', pron: 'ไอ ลิฟว์ แอท โฟร์-ที-ไฟฟ์ หมู่ ธรี เนียร์ วัดคลองห้า เทม-เพิล', th: 'หนูอาศัยอยู่บ้านเลขที่ 45 หมู่ 3 ใกล้วัดคลองห้าค่ะ' },
        { pattern: 'บอกจำนวนคนในบ้าน', en: 'There are four people in my house.', pron: 'แดร์ อาร์ โฟร์ พี-เพิล อิน มาย เฮาส์', th: 'มีคนอยู่ 4 คนในบ้านของฉัน' },
        { pattern: 'ขอสิ่งจำเป็นอย่างสุภาพ', en: 'Excuse me, could I have some drinking water, please?', pron: 'เอ็กซ์-คิวส์ มี คูด ไอ แฮฟว์ ซัม ดริง-คิง วอ-เทอะ พลีส?', th: 'ขอโทษนะคะ ขอรับน้ำดื่มสะอาดหน่อยได้ไหมคะ?' }
      ],
      dialogue: {
        title: 'การสนทนาที่ศูนย์พักพิงผู้ประสบภัย (At the Rescue Shelter)',
        img: 'assets/u3_shelter_thanks.jpg',
        roleA: 'Aid Worker (เจ้าหน้าที่บรรเทาทุกข์)',
        roleB: 'Mali (เด็กหญิงมะลิ)',
        lines: [
          { role: 'A', speaker: 'Aid Worker', en: 'Hello, little girl. Welcome to the shelter. What is your name?', th: 'สวัสดีจ้ะหนูน้อย ยินดีต้อนรับสู่ศูนย์พักพิง หนูชื่ออะไรจ๊ะ?' },
          { role: 'B', speaker: 'Mali', en: 'Hello, ma’am. My name is Mali Jaidee. I am eleven years old.', th: 'สวัสดีค่ะ หนูชื่อมะลิ ใจดี อายุ 11 ปีค่ะ' },
          { role: 'A', speaker: 'Aid Worker', en: 'How many people are with you today, Mali?', th: 'วันนี้มากับครอบครัวกี่คนจ๊ะมะลิ?' },
          { role: 'B', speaker: 'Mali', en: 'There are three people: my mother, my grandmother, and me.', th: 'มี 3 คนค่ะ คือ คุณแม่ คุณย่า และหนูค่ะ' },
          { role: 'A', speaker: 'Aid Worker', en: 'Does your grandmother need a doctor?', th: 'คุณย่าต้องการพบคุณหมอไหมจ๊ะ?' },
          { role: 'B', speaker: 'Mali', en: 'No, she is okay, thank you. Could we have two blankets and some water, please?', th: 'ท่านปลอดภัยดีค่ะ พวกเราขอผ้าห่ม 2 ผืนและน้ำดื่มหน่อยได้ไหมคะ?' },
          { role: 'A', speaker: 'Aid Worker', en: 'Of course! Here you are. Stay warm and safe!', th: 'ได้เลยจ้ะ! นี่นะจ๊ะ ขอให้อบอุ่นและปลอดภัยนะ!' },
          { role: 'B', speaker: 'Mali', en: 'Thank you very much for helping us!', th: 'ขอบพระคุณมาก ๆ ค่ะที่ช่วยเหลือพวกเรา!' }
        ]
      }
    },

    {
      id: 4,
      code: 'บทที่ 4',
      titleTh: 'การเตรียมพร้อมและวางแผน',
      titleEn: 'Reading for Disaster Awareness & Survival Planning',
      color: '#15803D',
      accent: '#16A34A',
      bgSoft: '#DCFCE7',
      heroImg: 'assets/u4_map.jpg',
      gallery: [
        { img: 'assets/u4_planning.jpg', cap: '4.2 การวางแผนรับมือภัยพิบัติ 3 ระยะในครอบครัว (Survival Plan)' },
        { img: 'assets/u4_gobag.jpg', cap: '4.4 การจัดเตรียมกระเป๋าฉุกเฉิน 72 ชั่วโมง (Emergency Go-Bag)' },
        { img: 'assets/u4_map.jpg', cap: '4.5 แผนผังเส้นทางอพยพของชุมชนสู่ที่ปลอดภัย (Evacuation Route)' },
        { img: 'assets/u4_roles.jpg', cap: '4.6 การแบ่งหน้าที่ของสมาชิกในครอบครัว (Family Roles)' }
      ],
      vocab: [
        { en: 'prepare', pron: 'พรี-แพร', th: 'เตรียมความพร้อมล่วงหน้า', cat: 'การวางแผน', icon: '📋', img: 'assets/u4_planning.jpg', exEn: 'We prepare before the rainy season.', exTh: 'พวกเราเตรียมตัวก่อนเข้าสู่ฤดูฝน' },
        { en: 'survival plan', pron: 'เซอ-ไว-เวิล แพลน', th: 'แผนการเอาชีวิตรอด', cat: 'การวางแผน', icon: '🗺️', img: 'assets/u4_planning.jpg', exEn: 'Follow our family survival plan.', exTh: 'ปฏิบัติตามแผนเอาชีวิตรอดของครอบครัวเรา' },
        { en: 'weather forecast', pron: 'เวธ-เธอะ ฟอร์-คาสท์', th: 'พยากรณ์อากาศ', cat: 'การวางแผน', icon: '🌦️', img: 'assets/u4_planning.jpg', exEn: 'Check the weather forecast every morning.', exTh: 'ตรวจดูพยากรณ์อากาศทุกเช้า' },
        { en: 'emergency bag', pron: 'อิ-เมอร์-เจน-ซี แบก', th: 'กระเป๋าฉุกเฉินยังชีพ 72 ชม.', cat: 'กระเป๋าฉุกเฉิน', icon: '🎒', img: 'assets/u4_gobag.jpg', exEn: 'Pack your emergency bag and keep it near the door.', exTh: 'จัดกระเป๋าฉุกเฉินและวางไว้ใกล้ประตู' },
        { en: 'dry food / canned food', pron: 'ดราย ฟูด / แคนด์ ฟูด', th: 'อาหารแห้ง / อาหารกระป๋อง', cat: 'กระเป๋าฉุกเฉิน', icon: '🥫', img: 'assets/u4_gobag.jpg', exEn: 'Put dry food and water in the bag.', exTh: 'ใส่อาหารแห้งและน้ำลงในกระเป๋า' },
        { en: 'waterproof bag', pron: 'วอ-เทอะ-พรูฟ แบก', th: 'ถุงซองพลาสติกกันน้ำ', cat: 'กระเป๋าฉุกเฉิน', icon: '🗂️', img: 'assets/u4_gobag.jpg', exEn: 'Keep ID card copies in a waterproof bag.', exTh: 'เก็บสำเนาบัตรประชาชนไว้ในซองกันน้ำ' },
        { en: 'evacuation route', pron: 'อิ-แวค-คิว-เอ-เชิน รูท', th: 'เส้นทางอพยพหนีภัย', cat: 'เส้นทางอพยพ', icon: '🛣️', img: 'assets/u4_map.jpg', exEn: 'Follow the green arrows on the evacuation route.', exTh: 'เดินตามลูกศรสีเขียวบนเส้นทางอพยพ' },
        { en: 'go straight', pron: 'โก สเตรท', th: 'เดินตรงไปข้างหน้า', cat: 'ทิศทาง', icon: '⬆️', img: 'assets/u4_map.jpg', exEn: 'Go straight on Main Road.', exTh: 'เดินตรงไปตามถนนสายหลัก' },
        { en: 'turn left / turn right', pron: 'เทิร์น เลฟท์ / เทิร์น ไรท์', th: 'เลี้ยวซ้าย / เลี้ยวขวา', cat: 'ทิศทาง', icon: '↪️', img: 'assets/u4_map.jpg', exEn: 'Turn left at the school and go up the hill.', exTh: 'เลี้ยวซ้ายตรงโรงเรียนแล้วเดินขึ้นเนินเขา' },
        { en: 'avoid', pron: 'อะ-วอยด์', th: 'หลีกเลี่ยง (พื้นที่เสี่ยง)', cat: 'ทิศทาง', icon: '🚫', img: 'assets/u4_map.jpg', exEn: 'Avoid the deep river and flood zone!', exTh: 'หลีกเลี่ยงแม่น้ำลึกและเขตน้ำท่วม!' },
        { en: 'responsibility', pron: 'รี-สปอน-ซิ-บิล-ลิ-ที', th: 'หน้าที่ความรับผิดชอบ', cat: 'ครอบครัว', icon: '👨‍👩‍👧‍👦', img: 'assets/u4_roles.jpg', exEn: 'Everyone in the family has a responsibility.', exTh: 'ทุกคนในครอบครัวมีหน้าที่ความรับผิดชอบ' },
        { en: 'safety drill', pron: 'เซฟ-ที ดริล', th: 'การฝึกซ้อมอพยพหนีภัย', cat: 'การวางแผน', icon: '🔔', img: 'assets/u4_roles.jpg', exEn: 'Practice the safety drill with your family.', exTh: 'ฝึกซ้อมแผนอพยพร่วมกับครอบครัว' }
      ],
      sentences: [
        { pattern: 'การเตรียมกระเป๋าฉุกเฉิน', en: 'Put water, dry food, medicine, and a flashlight in the emergency bag.', pron: 'พุท วอ-เทอะ ดราย ฟูด เมด-ดิ-ซิน แอนด์ อะ แฟลช-ไลท์ อิน ดิ อิ-เมอร์-เจน-ซี แบก', th: 'ใส่น้ำ อาหารแห้ง ยา และไฟฉายลงในกระเป๋าฉุกเฉิน' },
        { pattern: 'การบอกเส้นทางอพยพ', en: 'Go straight, turn left up the hill, and avoid the river.', pron: 'โก สเตรท เทิร์น เลฟท์ อัพ เดอะ ฮิลล์ แอนด์ อะ-วอยด์ เดอะ ริ-เวอะ', th: 'เดินตรงไป เลี้ยวซ้ายขึ้นเนินเขา และหลีกเลี่ยงแม่น้ำ' },
        { pattern: 'การบอกหน้าที่ในครอบครัว', en: 'My father turns off the power, and I carry my emergency bag.', pron: 'มาย ฟา-เธอะ เทิร์นส์ ออฟ เดอะ เพา-เวอะ แอนด์ ไอ แคร์-รี มาย อิ-เมอร์-เจน-ซี แบก', th: 'คุณพ่อตัดกระแสไฟฟ้า ส่วนฉันสะพายกระเป๋าฉุกเฉิน' },
        { pattern: 'ลำดับการปฏิบัติตามแผน', en: 'First, stay calm. Next, grab your bag. Finally, meet at the shelter!', pron: 'เฟิร์สท สเตย์ คาล์ม เน็กซ์ แกรบ ยัวร์ แบก ไฟ-นอล-ลี มีท แอท เดอะ เชล-เทอะ!', th: 'ขั้นแรกตั้งสติ ต่อมาหยิบกระเป๋า สุดท้ายเจอกันที่ศูนย์พักพิง!' }
      ],
      dialogue: {
        title: 'ซ้อมแผนอพยพของครอบครัว (Family Evacuation Drill)',
        img: 'assets/u4_roles.jpg',
        roleA: 'Parents (คุณพ่อและคุณแม่)',
        roleB: 'Ton & Grandma (ต้นและคุณย่า)',
        lines: [
          { role: 'A', speaker: 'Father', en: 'Everyone, listen! There is a flood warning. Let’s follow our survival plan!', th: 'ทุกคนฟังทางนี้! มีประกาศเตือนภัยน้ำท่วม มาทำตามแผนเอาชีวิตรอดกันเถอะ!' },
          { role: 'A', speaker: 'Mother', en: 'I packed the medicine, water, and documents. Father, did you turn off the power?', th: 'แม่จัดยา น้ำ และเอกสารเรียบร้อยแล้ว คุณพ่อตัดไฟหรือยังคะ?' },
          { role: 'A', speaker: 'Father', en: 'Yes, I turned off the electricity and locked the doors.', th: 'เรียบร้อยแล้ว พ่อตัดไฟและล็อกประตูบ้านหมดแล้ว' },
          { role: 'B', speaker: 'Ton', en: 'I have my emergency bag and my whistle! Grandma, please hold my hand.', th: 'ผมสะพายกระเป๋าฉุกเฉินและพกนกหวีดแล้วครับ! คุณย่าจับมือผมไว้นะครับ' },
          { role: 'B', speaker: 'Grandma', en: 'Thank you, Ton. Which way do we walk?', th: 'ขอบใจจ้ะหลานต้น พวกเราจะเดินไปทางไหนกันดีล่ะ?' },
          { role: 'B', speaker: 'Ton', en: 'Go straight on Main Road, turn left up the hill, and meet at the Safe Shelter!', th: 'เดินตรงไปตามถนนหลัก เลี้ยวซ้ายขึ้นเนินเขา แล้วไปพบกันที่ศูนย์พักพิงปลอดภัยครับ!' }
        ]
      }
    }
  ],

  signs: [
    { code: 'EXIT', color: '#16A34A', shape: 'ป้ายสีเขียว (ความปลอดภัย/ทางออก)', icon: '🏃➜', th: 'ทางออกฉุกเฉิน', action: 'เดินออกตามทิศทางลูกศรไปยังพื้นที่ปลอดภัยนอกอาคาร', enSay: 'Exit. Follow the green exit sign to go outside safely.' },
    { code: 'FIRST AID', color: '#16A34A', shape: 'ป้ายสีเขียว กากบาทสีขาว', icon: '✚', th: 'จุดปฐมพยาบาลเบื้องต้น', action: 'ติดต่อขอทำแผล ล้างแผล หรือรับยาเบื้องต้นเมื่อบาดเจ็บ', enSay: 'First Aid. Go here if you are hurt or need bandages.' },
    { code: 'MEETING POINT', color: '#16A34A', shape: 'ป้ายสีเขียว ลูกศรชี้เข้าหากัน', icon: '📍', th: 'จุดนัดพบ / จุดรวมพล', action: 'ไปยืนเข้าแถวรวมตัวกันหลังอพยพเพื่อเช็กรายชื่อให้ครบทุกคน', enSay: 'Meeting Point. Wait here with your teacher and family.' },
    { code: 'SHELTER', color: '#2563EB', shape: 'ป้ายสีน้ำเงิน (จุดบริการที่พักพิง)', icon: '🏛️', th: 'ศูนย์พักพิงหลบภัย', action: 'อาคารแข็งแรงบนที่สูงสำหรับเข้าพักหลบพายุหรือน้ำท่วม', enSay: 'Safe Shelter. Stay inside the community shelter.' },
    { code: 'DANGER', color: '#DC2626', shape: 'ป้ายสีแดง (อันตรายร้ายแรง)', icon: '☠️', th: 'อันตราย! ห้ามเข้าใกล้', action: 'ถอยห่างออกจากบริเวณนั้นทันที เช่น ตึกร้าว ดินถล่ม น้ำลึก', enSay: 'Danger! Stay away from this area immediately.' },
    { code: 'NO ENTRY', color: '#DC2626', shape: 'ป้ายวงกลมสีแดงแถบขาว', icon: '⛔', th: 'ห้ามเข้าเด็ดขาด', action: 'ห้ามเดินหรือขับรถฝ่าเข้าไปในพื้นที่ปิดกั้น', enSay: 'No Entry. Do not enter this dangerous zone.' },
    { code: 'WARNING', color: '#D97706', shape: 'ป้ายสามเหลี่ยมสีเหลือง', icon: '⚠️', th: 'คำเตือน / โปรดระมัดระวัง', action: 'เดินด้วยความระมัดระวัง สังเกตสภาพพื้นถนนและสิ่งกีดขวาง', enSay: 'Warning! Be careful and watch your step.' },
    { code: 'HIGH VOLTAGE', color: '#D97706', shape: 'ป้ายสามเหลี่ยมสีเหลืองรูปสายฟ้า', icon: '⚡', th: 'ระวังอันตรายไฟฟ้าแรงสูง', action: 'ห้ามแตะเสาไฟ ตู้ไฟ หรือสายไฟขาด โดยเฉพาะเมื่อตัวเปียกหรือน้ำท่วม', enSay: 'High Voltage! Do not touch electric poles or wires.' }
  ],

  hotlines: [
    { num: '191', en: 'Police Emergency', th: 'แจ้งเหตุด่วนเหตุร้ายทุกชนิด', color: '#1D4ED8', phrase: 'Help me, please! I need help.' },
    { num: '1669', en: 'Medical Emergency (Ambulance)', th: 'เจ็บป่วยฉุกเฉิน / เรียกรถพยาบาล', color: '#15803D', phrase: 'Please send an ambulance! Someone is hurt.' },
    { num: '199', en: 'Fire & Rescue', th: 'แจ้งเหตุเพลิงไหม้และกู้ภัย', color: '#DC2626', phrase: 'Fire! There is a fire near my house!' },
    { num: '1784', en: 'DDPM Disaster Hotline', th: 'สายด่วนนิรภัย กรมป้องกันและบรรเทาสาธารณภัย', color: '#EA580C', phrase: 'There is a big flood in our village.' }
  ],

  gobagItems: [
    { id: 'water', en: 'Drinking Water', th: 'น้ำดื่มสะอาด (3 วัน)', icon: '💧', essential: true, reason: 'จำเป็นที่สุดสำหรับดื่มป้องกันร่างกายขาดน้ำ' },
    { id: 'food', en: 'Canned & Dry Food', th: 'อาหารแห้งและอาหารกระป๋อง', icon: '🥫', essential: true, reason: 'เก็บได้นาน รับประทานได้ทันทีเมื่อไม่มีครัวทำอาหาร' },
    { id: 'firstaid', en: 'First-Aid Kit', th: 'ชุดปฐมพยาบาลเบื้องต้น', icon: '🧰', essential: true, reason: 'ใช้ล้างแผลและทำแผลเมื่อเกิดอุบัติเหตุฉุกเฉิน' },
    { id: 'medicine', en: 'Personal Medicine', th: 'ยารักษาโรคประจำตัว', icon: '💊', essential: true, reason: 'สำคัญมากสำหรับผู้ป่วยเด็กและผู้สูงอายุ' },
    { id: 'flashlight', en: 'Flashlight & Batteries', th: 'ไฟฉายและถ่านสำรอง', icon: '🔦', essential: true, reason: 'ส่องสว่างในความมืดเมื่อกระแสไฟฟ้าถูกตัด' },
    { id: 'whistle', en: 'Rescue Whistle', th: 'นกหวีดขอความช่วยเหลือ', icon: '📣', essential: true, reason: 'เป่าส่งเสียงดังให้ทีมกู้ภัยรู้ตำแหน่งโดยไม่หมดแรง' },
    { id: 'mask', en: 'Face Masks', th: 'หน้ากากอนามัย', icon: '😷', essential: true, reason: 'ป้องกันฝุ่นควันไฟป่าและเชื้อโรคในศูนย์พักพิง' },
    { id: 'raincoat', en: 'Raincoat & Blanket', th: 'เสื้อกันฝนและผ้าห่มพับเล็ก', icon: '🧥', essential: true, reason: 'ป้องกันฝนและรักษาความอบอุ่นของร่างกาย' },
    { id: 'idcard', en: 'ID Card in Waterproof Bag', th: 'บัตรข้อมูลฉุกเฉินในซองกันน้ำ', icon: '🪪', essential: true, reason: 'ใช้ยืนยันตัวตน ที่อยู่ และเบอร์ติดต่อผู้ปกครอง' },
    { id: 'tv', en: 'Heavy Television', th: 'โทรทัศน์จอใหญ่หนักมาก', icon: '📺', essential: false, reason: 'หนักเกินไปและใช้ไฟฟ้าไม่ได้ขณะอพยพ!' },
    { id: 'vase', en: 'Glass Flower Vase', th: 'แจกันดอกไม้แก้วแตกง่าย', icon: '🏺', essential: false, reason: 'แตกหักง่าย อาจบาดมือได้รับบาดเจ็บ!' },
    { id: 'icecream', en: 'Melting Ice Cream', th: 'ไอศกรีมละลายง่าย', icon: '🍦', essential: false, reason: 'ละลายและบูดเสียทันทีเมื่อไม่มีตู้เย็น!' },
    { id: 'sofa', en: 'Big Living Room Sofa', th: 'โซฟาห้องนั่งเล่นตัวใหญ่', icon: '🛋️', essential: false, reason: 'ใส่กระเป๋าเป้ฉุกเฉินไม่ได้ เป็นอุปสรรคต่อการหนีภัย!' },
    { id: 'skateboard', en: 'Toy Skateboard', th: 'สเก็ตบอร์ดของเล่น', icon: '🛹', essential: false, reason: 'ไม่ใช่ของจำเป็นต่อการยังชีพในภาวะภัยพิบัติ!' }
  ],

  quizBank: [
    { u: 1, q: 'คำศัพท์ภาษาอังกฤษในข้อใดมีความหมายว่า "น้ำท่วม"', choices: ['Storm', 'Flood', 'Wildfire', 'Drought'], ans: 1, exp: 'Flood (ฟลัด) แปลว่า น้ำท่วม หรืออุทกภัย' },
    { u: 1, q: 'เมื่อเกิดแผ่นดินไหวขณะอยู่ในห้องเรียน ต้องปฏิบัติตามหลัก 3 ขั้นตอนในข้อใด', choices: ['Run, Jump, and Shout!', 'Drop, Cover, and Hold On!', 'Eat, Drink, and Sleep!', 'Swim, Dive, and Float!'], ans: 1, exp: 'Drop (หมอบลง), Cover (กำบังใต้โต๊ะ), Hold On (ยึดจับขาโต๊ะไว้ให้มั่น)' },
    { u: 1, q: 'อุปกรณ์ใดใช้สำหรับ "เป่าส่งสัญญาณเสียงดัง" เพื่อขอความช่วยเหลือ', choices: ['Whistle', 'Blanket', 'Raincoat', 'Mask'], ans: 0, exp: 'Whistle (วิส-เซิล) คือนกหวีดสำหรับเป่าขอความช่วยเหลือ' },
    { u: 1, q: 'คำศัพท์คู่ใดที่มีความหมาย "ตรงกันข้ามกัน" (Opposite Words)', choices: ['home – house', 'safe – dangerous', 'water – drink', 'storm – rain'], ans: 1, exp: 'safe = ปลอดภัย ตรงข้ามกับ dangerous = อันตราย' },
    { u: 1, q: 'หากต้องอพยพหนีน้ำท่วมขึ้นไปยัง "พื้นที่สูง" ตรงกับคำศัพท์ในข้อใด', choices: ['Deep River', 'High Ground', 'Swimming Pool', 'Underground'], ans: 1, exp: 'High Ground (ไฮ กราวนด์) หมายถึง พื้นที่สูงหรือที่ดอนปลอดภัย' },
    { u: 2, q: 'หากพบผู้บาดเจ็บฉุกเฉินในประเทศไทย ควรโทรแจ้งสายด่วนรถพยาบาลหมายเลขใด', choices: ['1112', '1669', '1234', '9000'], ans: 1, exp: 'สายด่วน 1669 คือสถาบันการแพทย์ฉุกเฉินแห่งชาติ (Ambulance)' },
    { u: 2, q: 'ประโยค "The flood water is rising fast." มีความหมายตรงกับข้อใด', choices: ['น้ำดื่มสะอาดมาก', 'ระดับน้ำท่วมกำลังเพิ่มสูงขึ้นเร็วมาก', 'น้ำท่วมแห้งหมดแล้ว', 'ฝนหยุดตกตั้งแต่เมื่อวาน'], ans: 1, exp: 'is rising fast แปลว่า กำลังเพิ่มสูงขึ้นอย่างรวดเร็ว' },
    { u: 2, q: 'หากถูกเศษแก้วบาดที่หัวเข่าจนมีเลือดไหล ควรบอกพยาบาลว่าอย่างไร', choices: ['My knee hurts, and it is bleeding.', 'I am very hungry and sleepy.', 'Turn right at the temple.', 'My house has a blue roof.'], ans: 0, exp: 'My knee hurts (เจ็บเข่า) และ it is bleeding (มีเลือดไหลออก)' },
    { u: 2, q: 'เมื่อเห็นป้ายสัญลักษณ์พื้นสีเขียวเขียนว่า "EXIT" ผู้เรียนควรทำอย่างไร', choices: ['ห้ามเดินเข้าไปเด็ดขาด', 'ใช้เดินเป็นทางออกฉุกเฉินสู่พื้นที่ปลอดภัย', 'ระวังกระแสไฟฟ้าแรงสูง', 'หยุดนั่งเล่นเกมหน้าป้าย'], ans: 1, exp: 'ป้ายสีเขียว EXIT คือทางออกฉุกเฉินที่ปลอดภัย' },
    { u: 2, q: 'คำสั่ง "Walk, don’t run!" ขณะลงบันไดหนีไฟ หมายความว่าอย่างไร', choices: ['ให้รีบวิ่งแข่งกันลงบันได', 'ให้เดินอย่างเป็นระเบียบ อย่าวิ่งผลักกัน', 'ให้นั่งรอกลางบันได', 'ให้ใช้ลิฟต์แทนบันได'], ans: 1, exp: 'Walk = เดิน, don’t run = อย่าวิ่ง เพื่อป้องกันการหกล้มทับกัน' },
    { u: 3, q: 'เมื่อเจ้าหน้าที่กู้ภัยถามว่า "How many people are there in your house?" ต้องตอบเรื่องใด', choices: ['บอกอายุของตนเอง', 'บอกจำนวนคนที่อยู่ในบ้าน', 'บอกสีของหลังคาบ้าน', 'บอกชื่อวิชาที่ชอบเรียน'], ans: 1, exp: 'How many people...? ใช้ถามจำนวนบุคคล เช่น There are four people.' },
    { u: 3, q: 'คำว่า "Elderly" (เช่น คุณปู่ คุณย่า) หมายถึงบุคคลกลุ่มใด', choices: ['เด็กทารกแรกเกิด', 'ผู้สูงอายุ', 'นักดับเพลิง', 'ครูประจำชั้น'], ans: 1, exp: 'Elderly (เอล-เดอ-ลี) หมายถึง ผู้สูงอายุหรือคนชรา' },
    { u: 3, q: 'คำว่า "opposite the market" ในการบอกที่อยู่แก่ทีมกู้ภัย แปลว่าอะไร', choices: ['อยู่ตรงข้ามกับตลาด', 'อยู่ในแม่น้ำหลังวัด', 'อยู่บนชั้นสามของตึก', 'อยู่ห่างจากเมืองร้อยกิโลเมตร'], ans: 0, exp: 'opposite แปลว่า อยู่ฝั่งตรงข้ามกับ...' },
    { u: 3, q: 'ข้อใดเป็นประโยคขอน้ำดื่มและผ้าห่มจากอาสาสมัครได้อย่างสุภาพที่สุด', choices: ['Give me water right now!', 'Could we have some water and a blanket, please?', 'No entry! Danger!', 'Don’t touch my bag!'], ans: 1, exp: 'ใช้ Could we have..., please? เป็นการขอความช่วยเหลืออย่างสุภาพ' },
    { u: 3, q: 'เมื่อเจ้าหน้าที่ยื่นอาหารและน้ำให้พร้อมพูดว่า "Here you are." เราควรตอบว่าอย่างไร', choices: ['Thank you very much!', 'Watch out!', 'Turn left!', 'Go away!'], ans: 0, exp: 'กล่าวขอบคุณอย่างสุภาพด้วย Thank you very much!' },
    { u: 4, q: 'การวางแผนรับมือภัยพิบัติ 3 ระยะที่ครบถ้วนตรงกับข้อใด', choices: ['Left – Right – Straight', 'Before – During – After', 'Red – Yellow – Green', 'Eat – Play – Sleep'], ans: 1, exp: 'แผนรับมือ 3 ระยะ คือ Before (ก่อนเกิดภัย), During (ขณะเกิดภัย), After (หลังเกิดภัย)' },
    { u: 4, q: 'สิ่งของในข้อใดควรจัดใส่ "Emergency Bag" (กระเป๋าฉุกเฉิน 72 ชั่วโมง) ทุกชิ้น', choices: ['Water, dry food, flashlight, whistle, medicine', 'Glass vase, heavy TV, ice cream, sofa', 'Comic books, pillows, guitar, cake', 'Skateboard, mirror, hot soup, balloons'], ans: 0, exp: 'น้ำดื่ม อาหารแห้ง ไฟฉาย นกหวีด และยา เป็นของจำเป็นน้ำหนักเบาและไม่เน่าเสีย' },
    { u: 4, q: 'บนแผนผังเส้นทางอพยพ คำเตือน "Avoid the flood zone!" หมายถึงข้อใด', choices: ['ให้เดินลุยเข้าไปในเขตน้ำท่วม', 'ให้หลีกเลี่ยงเขตพื้นที่น้ำท่วมอันตราย', 'ให้กระโดดน้ำเล่นกับเพื่อน', 'ให้จอดเรือขวางทางน้ำ'], ans: 1, exp: 'Avoid (อะ-วอยด์) แปลว่า หลีกเลี่ยงไม่เข้าไปในพื้นที่อันตราย' },
    { u: 4, q: 'คำบอกทิศทาง "Go straight on Main Road, then turn left." หมายถึงเดินอย่างไร', choices: ['เดินตรงไปตามถนนสายหลัก จากนั้นเลี้ยวซ้าย', 'เลี้ยวขวาแล้วเดินถอยหลังเข้าซอย', 'หยุดยืนนิ่งอยู่หน้าบ้าน', 'เดินลงไปริมตลิ่งแม่น้ำ'], ans: 0, exp: 'Go straight = เดินตรงไป, turn left = เลี้ยวซ้าย' },
    { u: 4, q: 'ข้อใดแสดงถึงการแบ่งหน้าที่ในครอบครัว (Family Roles) เมื่ออพยพได้เหมาะสมที่สุด', choices: ['คุณพ่อตัดไฟ คุณแม่เตรียมยาและเอกสาร ส่วนลูกสะพายเป้ฉุกเฉินและช่วยจูงมือคุณย่า', 'เด็กประถมปีนเสาไฟฟ้าไปตัดสายไฟแรงสูงด้วยตนเอง', 'ต่างคนต่างวิ่งหนีไปคนละทิศโดยไม่นัดจุดพบกัน', 'กลับเข้าไปนอนหลับในบ้านทั้งที่มีคำสั่งอพยพด่วน'], ans: 0, exp: 'ทุกคนแบ่งหน้าที่ตามวัยอย่างเหมาะสมและเดินทางไปจุดนัดพบด้วยกันอย่างปลอดภัย' }
  ]
};
