const state = {
  lang: localStorage.getItem('portfolio-lang') || 'ru',
  projectFilter: 'all',
  awardFilter: 'all',
  awardLimit: 12,
};

const i18n = {
  ru: {
    navAbout: 'Обо мне', navExperience: 'Опыт', navCourses: 'Обучение', navProjects: 'Проекты', navPublications: 'Публикации', navAwards: 'Портфолио', navContact: 'Контакты',
    heroEyebrow: 'Embedded · Firmware · Hardware · Fullstack', heroHello: 'Привет, я', heroLead: 'Разрабатываю электронные и программно-аппаратные системы: схемы, платы, прошивки и испытания. Также создаю сайты, приложения и ботов.',
    viewProjects: 'Смотреть проекты', downloadCv: 'Скачать резюме', availability: 'Открыта к удалённой и гибридной работе', heroRole: 'Embedded Developer & Electronics Engineer · Казань',
    statPublications: 'публикаций', statVak: 'статей ВАК', statSoftware: 'свидетельства на ПО', statExperience: 'года опыта',
    aboutEyebrow: 'Профиль', aboutTitle: 'Embedded-разработчик и инженер программно-аппаратных систем', aboutIntro: 'Ключевая специализация — embedded и электроника: схемотехника, PCB, firmware, отладка и испытания. Web, Python и мобильная разработка дополняют инженерный профиль.',
    aboutP1: 'Ключевой опыт — полный цикл разработки электронных устройств: архитектура, расчёты, схемотехника, подбор компонентов, PCB, сборка, bring-up, firmware, испытания и документация.',
    aboutP2: 'Работаю с C/C++, STM32/GD32/ESP32/Arduino, SWD/JTAG, Flash и интерфейсами SPI, I²C, UART/USART, RS-485, ARINC 664; проектирую платы в Altium Designer и отлаживаю реальные макеты.',
    aboutP3: 'Дополнительно занимаюсь Python, веб-разработкой, Android-приложениями и ботами. Это помогает создавать не отдельные модули, а целостные программно-аппаратные решения.',
    embeddedCv: 'Embedded-резюме ↗', diplomaLink: 'Диплом с отличием ↗',
    skillsEyebrow: 'Инструменты', skillsTitle: 'Технологический стек', coursesEyebrow: 'Повышение квалификации', coursesTitle: 'Дополнительное профессиональное образование', coursesIntro: 'Программы по embedded-разработке, цифровому проектированию, информационным системам, Python, инженерному английскому и управлению технологическими проектами.', experienceEyebrow: 'Карьера', experienceTitle: 'Опыт работы', experienceIntro: 'Путь от цифровых сервисов и онлайн-образования к управлению IT-направлением и разработке электронных систем.',
    projectsEyebrow: 'Selected work', projectsTitle: 'Проекты', projectsIntro: 'В первую очередь embedded, firmware, электроника и assistive-tech; также web, Android, Python-боты и хакатонные проекты.',
    publicationsEyebrow: 'Research', publicationsTitle: 'Научные публикации', publicationsIntro: '37 публикаций, включая 5 статей ВАК, и 2 свидетельства о государственной регистрации программного обеспечения.', elibraryButton: 'Открыть полный список в eLibrary', researchTopics: 'Основные тематики',
    awardsEyebrow: 'Achievements', awardsTitle: 'Дипломы, сертификаты и награды', awardsIntro: 'Документы представлены отдельно: нажмите на карточку, чтобы открыть изображение полностью.', showMore: 'Показать ещё',
    contactEyebrow: 'Связаться', contactTitle: 'Обсудим проект или вакансию', contactText: 'Казань · полная занятость · удалённый или гибридный формат.', phone: 'Телефон', quickAction: 'Быстрое действие', copyEmail: 'Скопировать email', footerText: 'Создано для GitHub Pages · HTML / CSS / JavaScript',
    all: 'Все', web: 'Web', mobile: 'Mobile', software: 'Software', embedded: 'Embedded', research: 'Research',
    science: 'Наука', hackathons: 'Хакатоны', education: 'Образование', community: 'Общественная деятельность',
    task: 'Задача', role: 'Моя роль', result: 'Результат', openProject: 'Открыть проект', publication: 'Публикация', preview: 'Превью документа', copied: 'Email скопирован', detailsFromDocument: 'Откройте документ, чтобы рассмотреть детали и реквизиты.',
  },
  en: {
    navAbout: 'About', navExperience: 'Experience', navCourses: 'Education', navProjects: 'Projects', navPublications: 'Publications', navAwards: 'Portfolio', navContact: 'Contact',
    heroEyebrow: 'Embedded · Firmware · Hardware · Fullstack', heroHello: 'Hi, I am', heroLead: 'I develop electronic and cyber-physical systems: schematics, PCBs, firmware and testing. I also build websites, applications and bots.',
    viewProjects: 'View projects', downloadCv: 'Download CV', availability: 'Open to remote and hybrid opportunities', heroRole: 'Embedded Developer & Electronics Engineer · Kazan',
    statPublications: 'publications', statVak: 'peer-reviewed papers', statSoftware: 'software certificates', statExperience: 'years of experience',
    aboutEyebrow: 'Profile', aboutTitle: 'Embedded developer and cyber-physical systems engineer', aboutIntro: 'My core specialization is embedded and electronics: circuit design, PCB, firmware, bring-up and testing. Web, Python and mobile development complement this engineering profile.',
    aboutP1: 'My core experience covers the full electronics-development cycle: architecture, calculations, circuit design, component selection, PCB, assembly, bring-up, firmware, testing and documentation.',
    aboutP2: 'I work with C/C++, STM32/GD32/ESP32/Arduino, SWD/JTAG, Flash and SPI, I²C, UART/USART, RS-485 and ARINC 664 interfaces; I design boards in Altium Designer and debug real prototypes.',
    aboutP3: 'I also build with Python, web technologies, Android and bots, which helps me deliver complete cyber-physical solutions rather than isolated modules.',
    embeddedCv: 'Embedded CV ↗', diplomaLink: 'Honors diploma ↗',
    skillsEyebrow: 'Toolkit', skillsTitle: 'Technology stack', coursesEyebrow: 'Continuing education', coursesTitle: 'Professional development', coursesIntro: 'Programs in embedded development, digital engineering, information systems, Python, engineering English and technology project management.', experienceEyebrow: 'Career', experienceTitle: 'Work experience', experienceIntro: 'A path from digital services and online education to IT leadership and electronic-system development.',
    projectsEyebrow: 'Selected work', projectsTitle: 'Projects', projectsIntro: 'Primarily embedded, firmware, electronics and assistive tech, complemented by web, Android, Python bots and hackathon projects.',
    publicationsEyebrow: 'Research', publicationsTitle: 'Scientific publications', publicationsIntro: '37 publications, including 5 peer-reviewed papers, and 2 registered software certificates.', elibraryButton: 'View the complete list on eLibrary', researchTopics: 'Main research areas',
    awardsEyebrow: 'Achievements', awardsTitle: 'Diplomas, certificates and awards', awardsIntro: 'Each document is presented separately. Click a card to open the full image.', showMore: 'Show more',
    contactEyebrow: 'Contact', contactTitle: 'Let’s discuss a project or role', contactText: 'Kazan · full-time · remote or hybrid.', phone: 'Phone', quickAction: 'Quick action', copyEmail: 'Copy email', footerText: 'Built for GitHub Pages · HTML / CSS / JavaScript',
    all: 'All', web: 'Web', mobile: 'Mobile', software: 'Software', embedded: 'Embedded', research: 'Research',
    science: 'Research', hackathons: 'Hackathons', education: 'Education', community: 'Community',
    task: 'Challenge', role: 'My role', result: 'Outcome', openProject: 'Open project', publication: 'Publication', preview: 'Document preview', copied: 'Email copied', detailsFromDocument: 'Open the document to view the details and credentials.',
  }
};

const skills = [
  { title: {ru:'Firmware & MCU', en:'Firmware & MCU'}, level:{ru:'ключевая практика',en:'core hands-on'}, tags:['C/C++','STM32','GD32/GD103','ESP32','Arduino','ATmega','Bare metal','Flash','Interrupts','Timers','ADC/PWM'] },
  { title: {ru:'Hardware Design & PCB', en:'Hardware Design & PCB'}, level:{ru:'ключевая практика',en:'core hands-on'}, tags:['Altium Designer','EasyEDA','Schematics','PCB layout','Component selection','SMD soldering','Bring-up','ГОСТ КД'] },
  { title: {ru:'Интерфейсы и отладка', en:'Interfaces & Debugging'}, level:{ru:'практика',en:'hands-on'}, tags:['SPI','I²C','UART/USART','RS-485','ARINC 664','Bluetooth/BLE','SWD/JTAG','Logic analyzer','Oscilloscope'] },
  { title: {ru:'Моделирование и верификация', en:'Modeling & Verification'}, level:{ru:'практика',en:'hands-on'}, tags:['MATLAB','Simulink','ModelSim','VHDL','FPGA','Testbenches','Multisim','Micro-Cap','Mathcad'] },
  { title: {ru:'Python & Automation', en:'Python & Automation'}, level:{ru:'практика',en:'hands-on'}, tags:['Python','OOP','Telegram Bot API','Discord bots','REST API','JSON','File processing','Engineering utilities'] },
  { title: {ru:'Web & Fullstack', en:'Web & Fullstack'}, level:{ru:'проектный опыт',en:'project experience'}, tags:['HTML5','CSS3','JavaScript','DOM','SQL','REST API','CRUD','Authentication','Responsive UI','GitHub Pages'] },
  { title: {ru:'Mobile', en:'Mobile'}, level:{ru:'проектный опыт',en:'project experience'}, tags:['Android Studio','Java','Kotlin','XML layouts','Activity','Intent','Local data'] },
  { title: {ru:'IT-инфраструктура', en:'IT Infrastructure'}, level:{ru:'практика',en:'hands-on'}, tags:['Windows Server','Linux','Astra Linux','Proxmox','Veeam','Zabbix','MikroTik','Tilda','Bitrix24','1C: ERP'] },
  { title: {ru:'Сигналы и данные', en:'Signals & Data'}, level:{ru:'проектный опыт',en:'project experience'}, tags:['EMG','Signal processing','NumPy','pandas','PyTorch','TensorFlow/Keras','Sensors','Time series'] },
];

const courses = [
  {
    year:'2026', icon:'PCB', accent:'embedded',
    title:{ru:'Цифровое проектирование электротехнических и электронных устройств',en:'Digital Design of Electrical and Electronic Devices'},
    provider:{ru:'КНИТУ-КАИ им. А. Н. Туполева',en:'KNRTU-KAI'},
    qualification:{ru:'Специалист в области цифрового проектирования электротехнических и электронных устройств',en:'Specialist in digital design of electrical and electronic devices'},
    tags:['Digital design','Electronics','Engineering documentation','CAD']
  },
  {
    year:'2025', icon:'1C', accent:'systems',
    title:{ru:'1С: ERP Управление предприятием',en:'1C: ERP Enterprise Management'},
    provider:{ru:'КНИТУ-КАИ им. А. Н. Туполева',en:'KNRTU-KAI'},
    qualification:{ru:'Специалист по информационным системам',en:'Information Systems Specialist'},
    tags:['1C: ERP','Information systems','Users & roles','Enterprise data']
  },
  {
    year:'2024', icon:'CPS', accent:'embedded', certificate:'assets/awards/award-11.webp',
    title:{ru:'Разработка киберфизических систем',en:'Cyber-Physical Systems Development'},
    provider:{ru:'КНИТУ-КАИ · сертификат Университета Иннополис',en:'KNRTU-KAI · Innopolis University certificate'},
    qualification:{ru:'Квалификация «Программист»; проектирование систем, объединяющих программную и аппаратную части',en:'Programmer qualification; design of integrated software and hardware systems'},
    tags:['Cyber-physical systems','Embedded','Sensors','Software + hardware']
  },
  {
    year:'2024', icon:'PM', accent:'project',
    title:{ru:'Технологическое предпринимательство: от идеи до проекта',en:'Technology Entrepreneurship: From Idea to Project'},
    provider:{ru:'КНИТУ-КАИ им. А. Н. Туполева',en:'KNRTU-KAI'},
    qualification:{ru:'Специалист по управлению проектами',en:'Project Management Specialist'},
    tags:['Product idea','Project management','Pitching','Technology business']
  },
  {
    year:'2022', icon:'EN', accent:'language',
    title:{ru:'Academic English',en:'Academic English'},
    provider:{ru:'U.S. Department of State',en:'U.S. Department of State'},
    qualification:{ru:'Английский язык в инженерной и академической среде',en:'English for engineering and academic communication'},
    tags:['English B2','Technical English','Presentations','Academic writing']
  },
  {
    year:'2022', icon:'PY', accent:'software', certificate:'assets/awards/award-20.webp',
    title:{ru:'Разработка 2D-игр на Python',en:'2D Game Development in Python'},
    provider:{ru:'Университет Иннополис',en:'Innopolis University'},
    qualification:{ru:'Практический курс объёмом 144 академических часа: Python, ООП, игровой цикл и интерактивная логика',en:'144-hour practical course covering Python, OOP, game loops and interactive logic'},
    tags:['Python','OOP','2D games','Event handling']
  }
];

const experience = [
  {
    company:'IGF engineering', period:{ru:'12.2022 — настоящее время',en:'Dec 2022 — present'}, role:{ru:'Инженер-электроник III категории',en:'Electronics Engineer, Category III'},
    description:{ru:'Разрабатываю и проверяю электронные и программно-аппаратные системы: от схемотехники и PCB до firmware, тестирования и технической документации.',en:'I develop and validate electronic and cyber-physical systems, from schematics and PCBs to firmware, testing and technical documentation.'},
    points:{ru:['C/C++ и Python для разработки, анализа и отладки','Altium Designer, подбор компонентов, SMD-пайка и bring-up','STM32/GD32, SWD/JTAG, Flash, SPI, I²C, UART/USART, RS-485, ARINC 664','Модули, тестбенчи и верификация в MATLAB/Simulink и ModelSim'],en:['C/C++ and Python for development, analysis and debugging','Altium Designer, component selection, SMD soldering and bring-up','STM32/GD32, SWD/JTAG, Flash, SPI, I²C, UART/USART, RS-485 and ARINC 664','Modules, testbenches and verification in MATLAB/Simulink and ModelSim']}
  },
  {
    company:'MS Team', period:{ru:'04.2022 — 11.2025',en:'Apr 2022 — Nov 2025'}, role:{ru:'IT-специалист · тимлид · стажёр',en:'IT Specialist · Team Lead · Intern'},
    description:{ru:'Прошла путь от стажёра до тимлида: поддерживала пользователей и инфраструктуру, администрировала корпоративные сервисы и руководила IT-направлением крупных форумов.',en:'Progressed from intern to team lead, supporting users and infrastructure, administering enterprise services and leading IT operations for major events.'},
    points:{ru:['Tilda, Bitrix24, пользователи 1С и базы данных','Windows, Windows Server, Linux, Astra Linux и macOS','Google Workspace, Yandex, Veeam, Proxmox, Zabbix и MikroTik','Планирование, координация команды и оперативное решение инцидентов'],en:['Tilda, Bitrix24, 1C users and databases','Windows, Windows Server, Linux, Astra Linux and macOS','Google Workspace, Yandex, Veeam, Proxmox, Zabbix and MikroTik','Planning, team coordination and rapid incident response']}
  },
  {
    company:'Foxford', period:{ru:'ранний профессиональный опыт',en:'early professional experience'}, role:{ru:'Репетитор по математике · подготовка к ОГЭ и ЕГЭ',en:'Mathematics Tutor · OGE and EGE preparation'},
    description:{ru:'Проводила индивидуальные занятия по математике для учащихся 10–11 классов с фокусом на системную подготовку к государственным экзаменам.',en:'Delivered one-to-one mathematics lessons for grades 10–11 with a focus on structured preparation for national examinations.'},
    points:{ru:['Подготовка к ОГЭ и профильному/базовому ЕГЭ','Разбор сложных тем, экзаменационных заданий и типичных ошибок','Индивидуальные планы занятий и отслеживание прогресса'],en:['Preparation for OGE and basic/advanced EGE mathematics','Explanation of complex topics, exam tasks and common mistakes','Individual lesson plans and progress tracking']}
  },
  {
    company:'TutGood', period:{ru:'ранний профессиональный опыт',en:'early professional experience'}, role:{ru:'Репетитор по математике',en:'Mathematics Tutor'},
    description:{ru:'Занималась математикой с учениками 5–11 классов, помогала подтянуть школьную программу и готовила выпускников к ОГЭ и ЕГЭ.',en:'Tutored mathematics for students in grades 5–11, supporting the school curriculum and preparing graduates for OGE and EGE examinations.'},
    points:{ru:['Индивидуальные занятия с учениками 5–11 классов','Устранение пробелов и объяснение материала понятным языком','Подготовка к контрольным, ОГЭ и ЕГЭ по математике'],en:['Individual lessons for grades 5–11','Closing knowledge gaps and explaining concepts clearly','Preparation for school tests, OGE and EGE mathematics']}
  }
];

const projects = [
  {
    id:'braille', category:'embedded', featured:true, image:'assets/projects/braille-display-clean.webp', gallery:['assets/projects/braille-display-clean.webp'],
    title:{ru:'Интерактивный дисплей Брайля',en:'Interactive Braille Display'},
    kicker:{ru:'Флагманский проект · Hardware + Firmware',en:'Flagship project · Hardware + Firmware'},
    summary:{ru:'Программно-управляемое тактильное устройство с собственной электроникой, механикой брайлевских ячеек, Bluetooth и энергосбережением.',en:'A programmable tactile device with custom electronics, Braille-cell mechanics, Bluetooth and power management.'},
    task:{ru:'Создать доступное отечественное устройство тактильного ввода-вывода информации.',en:'Create an accessible locally developed tactile input/output device.'},
    role:{ru:'Архитектура, схемотехника, подбор компонентов, PCB, firmware, механика, сборка, испытания и демонстрация.',en:'Architecture, circuit design, component selection, PCB, firmware, mechanics, assembly, testing and demonstration.'},
    result:{ru:'Работающий прототип, победа в конкурсе «Инженер года 2025», публикации и свидетельства на ПО.',en:'A working prototype, Engineer of the Year 2025 award, publications and software certificates.'},
    tags:['C/C++','Arduino','Bluetooth/BLE','PCB','3D mechanics','Assistive Tech']
  },
  {
    id:'parking', category:'embedded', featured:true, image:'assets/projects/smart-parking-main.webp', gallery:['assets/projects/smart-parking-main.webp','assets/projects/smart-parking-prototype.webp'],
    title:{ru:'Умная парковка',en:'Smart Parking'},
    kicker:{ru:'Arduino · IoT · Automation',en:'Arduino · IoT · Automation'},
    summary:{ru:'Макет автоматизированной парковки с парктрониками, RFID-входом, умной дверью и адаптивной подсветкой.',en:'An automated parking prototype with ultrasonic parktronic sensors, RFID access, a smart gate and adaptive lighting.'},
    task:{ru:'Автоматизировать въезд, контроль парковочных зон и освещение макета.',en:'Automate access, parking-zone monitoring and lighting.'},
    role:{ru:'Архитектура макета, Arduino, ультразвуковые датчики, RFID-считыватель, сервоприводы, фоторезисторы, светодиодная лента и логика состояний.',en:'Prototype architecture, Arduino, ultrasonic sensors, RFID reader, servos, photoresistors, LED strip and state logic.'},
    result:{ru:'Рабочая демонстрационная система: датчики фиксируют объекты, RFID управляет входом, сервоприводы открывают дверь, а подсветка реагирует на условия.',en:'A working demo: sensors detect objects, RFID controls access, servos operate the gate and lighting reacts to conditions.'},
    tags:['Arduino','HC-SR04','RFID','Servo','Photoresistor','LED strip','IoT']
  },
  {
    id:'seventh-sense', category:'embedded', image:'assets/projects/seventh-sense.webp', gallery:['assets/projects/seventh-sense.webp'],
    title:{ru:'«Седьмое чувство» — браслет для незрячих',en:'Seventh Sense — Assistive Bracelet'},
    kicker:{ru:'Assistive-tech · Wearable',en:'Assistive tech · Wearable'},
    summary:{ru:'Носимое устройство для обнаружения препятствий и передачи незрячему пользователю тактильных и звуковых подсказок.',en:'A wearable obstacle-detection device providing tactile and audio feedback to visually impaired users.'},
    task:{ru:'Предупреждать пользователя о препятствиях перед ним без необходимости постоянно держать отдельное устройство в руках.',en:'Warn the user about obstacles without requiring a separate handheld device.'},
    role:{ru:'Схема на Arduino Pro Mini, ультразвуковой датчик расстояния, вибромотор, пьезоизлучатель, светодиод, кнопка и алгоритм индикации.',en:'Arduino Pro Mini design, ultrasonic distance sensor, vibration motor, buzzer, LED, button and feedback algorithm.'},
    result:{ru:'Разработано проектное решение браслета с несколькими каналами обратной связи.',en:'A bracelet concept with multiple feedback channels was developed.'},
    tags:['Arduino Pro Mini','Ultrasonic sensor','Vibration motor','Buzzer','Wearable','Accessibility']
  },
  {
    id:'navigation', category:'embedded', image:'assets/projects/smart-navigation.webp', gallery:['assets/projects/smart-navigation.webp'],
    title:{ru:'Умная навигация для незрячих',en:'Smart Navigation for Visually Impaired Users'},
    kicker:{ru:'Assistive-tech · Mobile + MCU',en:'Assistive tech · Mobile + MCU'},
    summary:{ru:'Городская навигационная система с датчиками, построением маршрута и пользовательскими подсказками.',en:'An urban navigation system with sensors, route building and user guidance.'},
    task:{ru:'Повысить самостоятельность и безопасность слабовидящих и незрячих пользователей в городе.',en:'Improve independence and safety for visually impaired users in urban environments.'},
    role:{ru:'Архитектура, электронные модули, прототипирование, пользовательские сценарии и защита проекта.',en:'Architecture, electronic modules, prototyping, user scenarios and project presentation.'},
    result:{ru:'Проект отмечен на конкурсах имени Лобачевского в 2024 и 2025 годах.',en:'The project was recognized at the Lobachevsky competitions in 2024 and 2025.'},
    tags:['Arduino','Sensors','Android','Maps','Navigation','Accessibility']
  },
  {
    id:'radio-tags', category:'embedded', image:'assets/projects/radio-tags.webp', gallery:['assets/projects/radio-tags.webp'],
    title:{ru:'Поиск предметов по радиометкам',en:'Radio-Tag Object Finder'},
    kicker:{ru:'Wireless · Low Power',en:'Wireless · Low Power'},
    summary:{ru:'Автономная система поиска вещей на базе низкопотребляющих беспроводных меток.',en:'An autonomous object-finding system based on low-power wireless tags.'},
    task:{ru:'Помочь пользователю быстро находить потерянные предметы без сложной инфраструктуры.',en:'Help users quickly find misplaced objects without complex infrastructure.'},
    role:{ru:'Аппаратная архитектура, микроконтроллеры, радиомодули, питание, firmware и макетирование.',en:'Hardware architecture, microcontrollers, radio modules, power, firmware and prototyping.'},
    result:{ru:'Проверенный прототип с логикой активации и поиска меток.',en:'A validated prototype with tag activation and search logic.'},
    tags:['MCU','Radio modules','Low power','C/C++','Arduino','Prototype']
  },
  {
    id:'measurement', category:'embedded', image:'assets/projects/radio-tags.webp', gallery:['assets/projects/radio-tags.webp'],
    title:{ru:'Измерительные системы и LED-панель',en:'Measurement Systems & LED Panel'},
    kicker:{ru:'Electronics · Control',en:'Electronics · Control'},
    summary:{ru:'Дистанционное измерение параметров радиоэлементов и программное отображение информации на светодиодной панели.',en:'Remote measurement of electronic-component parameters and programmable LED information display.'},
    task:{ru:'Получать измерительные данные, передавать их и наглядно отображать результаты.',en:'Acquire measurement data, transmit it and present results clearly.'},
    role:{ru:'Схемотехника, сборка, микроконтроллеры, обработка данных, интерфейсы и отладка.',en:'Circuit design, assembly, microcontrollers, data processing, interfaces and debugging.'},
    result:{ru:'Набор работающих учебно-инженерных стендов и прототипов.',en:'A set of functional educational and engineering rigs and prototypes.'},
    tags:['MCU','Measurements','Sensors','LED','UART','C/C++']
  },
  {
    id:'bionic-hand', category:'research', image:'assets/projects/bionic-hand.webp', gallery:['assets/projects/bionic-hand.webp'],
    title:{ru:'Бионическая рука и EMG-классификация',en:'Bionic Hand & EMG Classification'},
    kicker:{ru:'Signals · ML · Embedded',en:'Signals · ML · Embedded'},
    summary:{ru:'Распознавание жестов по многоканальным мышечным сигналам и управление исполнительными механизмами кисти.',en:'Gesture recognition from multichannel muscle signals and control of hand actuators.'},
    task:{ru:'Построить цепочку от регистрации EMG до устойчивой команды управления.',en:'Build an end-to-end pipeline from EMG acquisition to robust control commands.'},
    role:{ru:'Сбор данных, фильтрация, оконная обработка, признаки MAV/RMS/IEMG/WL, обучение модели и интеграция с приводами.',en:'Data collection, filtering, windowing, MAV/RMS/IEMG/WL features, model training and actuator integration.'},
    result:{ru:'Рабочий пайплайн для распознавания жестов в реальном времени.',en:'A working real-time gesture-recognition pipeline.'},
    tags:['Python','PyTorch','EMG','Signal processing','MCU','Actuators']
  },
  {
    id:'rare-places', category:'web', featured:true, image:'assets/projects/rare-places-main.webp', gallery:['assets/projects/rare-places-main.webp','assets/projects/rare-places-title.webp','assets/projects/rare-places-concept.webp','assets/projects/rare-places-ui.webp'],
    title:{ru:'CPG — Cool Places Guide',en:'CPG — Cool Places Guide'},
    kicker:{ru:'Команда I-Tea · Hackathon',en:'I-Tea Team · Hackathon'},
    summary:{ru:'Сервис поиска известных и малоизвестных мест с построением маршрутов, фильтрацией по интересам, чатом и пользовательским добавлением объектов.',en:'A service for discovering well-known and hidden places with route building, interest filters, chat and user-added locations.'},
    task:{ru:'Помочь гостям регионов находить интересные места и строить маршрут по собственным интересам.',en:'Help regional visitors discover interesting places and build routes around their interests.'},
    role:{ru:'Командная разработка концепции, пользовательских сценариев, структуры функций и представление проекта.',en:'Team concept development, user scenarios, functional structure and project presentation.'},
    result:{ru:'Концепт включает маршруты от текущего местоположения, фильтры, чат, многоязычную информацию и добавление новых мест пользователями.',en:'The concept includes routes from the current location, filters, chat, multilingual information and user-added places.'},
    tags:['Routes','Maps','Interest filters','Chat','Multilingual','User content']
  },
  {
    id:'tatar-game', category:'software', image:'assets/projects/tatar-game-1.webp', gallery:['assets/projects/tatar-game-1.webp','assets/projects/tatar-game-2.webp'],
    title:{ru:'TatCult — игра о татарской культуре и кухне',en:'TatCult — Tatar Culture & Cuisine Game'},
    kicker:{ru:'Татар.Бу · 3-е место',en:'Tatar.Bu · 3rd place'},
    summary:{ru:'Платформенная 2D-игра: герой проходит маршрут, собирает ингредиенты и знакомится с рецептами татарских блюд.',en:'A 2D platform game where the hero travels through levels, collects ingredients and discovers Tatar recipes.'},
    task:{ru:'Через игровую механику познакомить пользователя с национальной кухней и культурой.',en:'Introduce users to national cuisine and culture through gameplay.'},
    role:{ru:'Игровая логика, объекты, сбор ингредиентов, экраны с рецептами, интерфейс и командная презентация.',en:'Game logic, objects, ingredient collection, recipe screens, interface and team presentation.'},
    result:{ru:'Командный проект занял 3-е место на хакатоне Татар.Бу.',en:'The team project won 3rd place at the Tatar.Bu hackathon.'},
    tags:['Python','2D Game','OOP','Game loop','UI','Hackathon']
  },
  {
    id:'bots', category:'software', image:'assets/projects/bots.svg', gallery:['assets/projects/bots.svg'],
    title:{ru:'Telegram- и Discord-боты',en:'Telegram & Discord Bots'},
    kicker:{ru:'Python · Automation',en:'Python · Automation'},
    summary:{ru:'Прикладные боты и скрипты для команд, уведомлений, обработки данных, файлов и API.',en:'Applied bots and scripts for commands, notifications, data, files and API integrations.'},
    task:{ru:'Автоматизировать повторяющиеся пользовательские и информационные процессы.',en:'Automate repetitive user and information workflows.'},
    role:{ru:'Архитектура команд, обработчики событий, интеграции, хранение состояния и обработка ошибок.',en:'Command architecture, event handlers, integrations, state storage and error handling.'},
    result:{ru:'Набор прототипов и утилит для учебных, пользовательских и инженерных сценариев.',en:'A set of prototypes and utilities for educational, user and engineering scenarios.'},
    tags:['Python','Telegram Bot API','Discord API','JSON','REST API','Automation']
  },
  {
    id:'web-sites', category:'web', image:'assets/projects/rare-places-main.webp', gallery:['assets/projects/rare-places-main.webp'],
    title:{ru:'Сайты и веб-интерфейсы',en:'Websites & Interfaces'},
    kicker:{ru:'Frontend · Fullstack',en:'Frontend · Fullstack'},
    summary:{ru:'Адаптивные страницы, формы, динамика, базы данных, регистрация и пользовательские роли.',en:'Responsive pages, forms, dynamic behavior, databases, registration and user roles.'},
    task:{ru:'Создавать удобные веб-интерфейсы и связывать их с данными и серверной логикой.',en:'Create usable web interfaces and connect them to data and server-side logic.'},
    role:{ru:'Вёрстка, JavaScript, DOM, формы, валидация, CRUD, аутентификация и администрирование.',en:'Layout, JavaScript, DOM, forms, validation, CRUD, authentication and administration.'},
    result:{ru:'Учебные, самостоятельные и конкурсные сайты; опыт с Tilda и Bitrix24.',en:'Educational, independent and competition websites; experience with Tilda and Bitrix24.'},
    tags:['HTML5','CSS3','JavaScript','DOM','SQL','Auth','Tilda','Bitrix24']
  },
  {
    id:'android', category:'mobile', image:'assets/projects/android.svg', gallery:['assets/projects/android.svg'],
    title:{ru:'Android-приложения',en:'Android Applications'},
    kicker:{ru:'Java · Kotlin',en:'Java · Kotlin'},
    summary:{ru:'Мобильные приложения с экранами, навигацией, пользовательским вводом и локальными данными.',en:'Mobile applications with screens, navigation, user input and local data.'},
    task:{ru:'Реализовать прикладную логику и понятный пользовательский поток на Android.',en:'Implement application logic and a clear Android user flow.'},
    role:{ru:'UI, Activity/Intent, обработчики событий, списки, хранение данных и отладка.',en:'UI, Activity/Intent, event handlers, lists, data storage and debugging.'},
    result:{ru:'Серия учебных и хакатонных мобильных прототипов на Java и Kotlin.',en:'A series of educational and hackathon mobile prototypes in Java and Kotlin.'},
    tags:['Android Studio','Java','Kotlin','XML','Activity','Intent','Local data']
  }
];

const researchTopics = [
  {ru:'Embedded-системы, firmware и микроконтроллерные устройства',en:'Embedded systems, firmware and microcontroller devices'},
  {ru:'Assistive-tech: Брайль, навигация и носимые устройства для незрячих',en:'Assistive tech: Braille, navigation and wearables for visually impaired users'},
  {ru:'EMG, биосигналы и управление бионическими устройствами',en:'EMG, biosignals and bionic-device control'},
  {ru:'Киберфизические системы, датчики, IoT и беспроводные решения',en:'Cyber-physical systems, sensors, IoT and wireless solutions'},
  {ru:'Схемотехника, измерения, моделирование и испытания электроники',en:'Circuit design, measurements, modeling and electronics testing'},
];

const highlights = [
  {year:'7-я волна', title:{ru:'«Студенческий стартап»',en:'Student Startup'}, text:{ru:'Победитель программы «Студенческий стартап» с собственным технологическим проектом.',en:'Winner of the Student Startup program with an original technology project.'}},
  {year:'2025', title:{ru:'«Инженер года»',en:'Engineer of the Year'}, text:{ru:'Победитель в номинации «Радиоэлектроника» с проектом дисплея Брайля.',en:'Winner in the Radio Electronics category with the Braille display project.'}},
  {year:'2024–2025', title:{ru:'Конкурсы имени Лобачевского',en:'Lobachevsky Competitions'}, text:{ru:'Победы и призовые результаты с assistive-tech проектами.',en:'Winning and prize results with assistive-tech projects.'}},
  {year:'2024–2025', title:{ru:'Инженерные хакатоны',en:'Engineering Hackathons'}, text:{ru:'Победитель «Микропроцессорных решений для умного мира» и призёр проектных соревнований.',en:'Winner of Microprocessor Solutions for a Smart World and prize-winner in project competitions.'}},
  {year:'2024–2026', title:{ru:'Государственные стипендии',en:'National Scholarships'}, text:{ru:'Стипендии Президента РФ, Правительства РФ и имени Валиева.',en:'President of Russia, Government of Russia and Valiev scholarships.'}},
];

const awards = [
  {image:'assets/awards/award-01.webp', title:{ru:'Финал конкурса «Первый шаг»',en:'First Step Competition Final'}, category:'science', text:{ru:'Выход в финал конкурсной программы научно-технического фестиваля «Первый шаг», 2024.',en:'Finalist of the First Step scientific and technical competition, 2024.'}},
  {image:'assets/awards/award-14.webp', title:{ru:'Победитель конкурса имени Лобачевского — 2024',en:'Lobachevsky Competition Winner — 2024'}, category:'science', text:{ru:'Диплом победителя в номинации «Первые шаги в науку».',en:'Winner diploma in the First Steps in Science category.'}},
  {image:'assets/awards/award-13.webp', title:{ru:'Победитель конкурса имени Лобачевского — 2025',en:'Lobachevsky Competition Winner — 2025'}, category:'science', text:{ru:'Диплом победителя II степени во Всероссийском конкурсе научных работ.',en:'Second-degree winner diploma at the national scientific works competition.'}},
  {image:'assets/awards/award-15.webp', title:{ru:'«Инженер года Республики Татарстан» — 2024',en:'Engineer of the Year of Tatarstan — 2024'}, category:'science', text:{ru:'Участник второго очного тура республиканского конкурса.',en:'Participant in the second in-person round of the regional competition.'}},
  {image:'assets/awards/award-19.webp', title:{ru:'3-е место на хакатоне «Тел»',en:'3rd Place at Tel Hackathon'}, category:'hackathons', text:{ru:'Командный диплом III степени проектного хакатона.',en:'Third-degree team diploma at a project hackathon.'}},
  {image:'assets/awards/award-22.webp', title:{ru:'Призёр NeuroTechCup — 2021',en:'NeuroTechCup Prize Winner — 2021'}, category:'hackathons', text:{ru:'Диплом призёра республиканского конкурса в составе команды «Джойстики».',en:'Prize-winner diploma in the regional competition as part of Team Joysticks.'}},
  {image:'assets/awards/award-21.webp', title:{ru:'Участник хакатона «Татар.Бу»',en:'Tatar.Bu Hackathon Participant'}, category:'hackathons', text:{ru:'Сертификат активного участия в хакатоне по татарскому языку и культуре.',en:'Certificate of active participation in a Tatar language and culture hackathon.'}},
  {image:'assets/awards/award-11.webp', title:{ru:'Разработка киберфизических систем',en:'Cyber-Physical Systems Development'}, category:'education', text:{ru:'Сертификат Университета Иннополис по программе разработки киберфизических систем.',en:'Innopolis University certificate in cyber-physical systems development.'}},
  {image:'assets/awards/award-20.webp', title:{ru:'Разработка 2D-игр на Python',en:'2D Game Development in Python'}, category:'education', text:{ru:'Сертификат Университета Иннополис: 144 академических часа.',en:'Innopolis University certificate: 144 academic hours.'}},
  {image:'assets/awards/award-12.webp', title:{ru:'1-е место в предметной олимпиаде КНИТУ-КАИ',en:'1st Place in KNRTU-KAI University Olympiad'}, category:'education', text:{ru:'Диплом I степени по дисциплине «Метрология, стандартизация и сертификация».',en:'First-degree diploma in Metrology, Standardization and Certification.'}},
];

const publicationImages = Array.from({length: 29}, (_, i) => `assets/articles/publication-${String(i+1).padStart(2,'0')}.webp`);

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const t = key => i18n[state.lang][key] || key;
const tr = obj => obj?.[state.lang] ?? obj?.ru ?? '';

function renderStaticTranslations() {
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el => { const key = el.dataset.i18n; if (i18n[state.lang][key]) el.textContent = i18n[state.lang][key]; });
  $('.lang-toggle').textContent = state.lang === 'ru' ? 'EN' : 'RU';
  document.title = state.lang === 'ru' ? 'Сирена Гарафутдинова — Embedded Developer & Engineer' : 'Sirena Garafutdinova — Embedded Developer & Engineer';
}

function renderSkills() {
  $('#skills-grid').innerHTML = skills.map(skill => `
    <article class="skill-card">
      <h3>${tr(skill.title)}<span>${tr(skill.level)}</span></h3>
      <div class="skill-tags">${skill.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    </article>`).join('');
}

function renderCourses() {
  $('#courses-grid').innerHTML = courses.map((course, index) => `
    <article class="course-card reveal" data-delay="${Math.min(index * 55, 275)}">
      <div class="course-top">
        <span class="course-icon course-${course.accent}">${course.icon}</span>
        <span class="course-year">${course.year}</span>
      </div>
      <div class="course-copy">
        <p class="course-provider">${tr(course.provider)}</p>
        <h3>${tr(course.title)}</h3>
        <p class="course-qualification">${tr(course.qualification)}</p>
      </div>
      <div class="course-tags">${course.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
      ${course.certificate ? `<button class="course-certificate" type="button" data-course-certificate="${course.certificate}" data-course-title="${tr(course.title)}">${state.lang === 'ru' ? 'Открыть сертификат' : 'View certificate'} <span>↗</span></button>` : ''}
    </article>`).join('');
  $$('[data-course-certificate]').forEach(button => button.addEventListener('click', () => openImage(button.dataset.courseCertificate, button.dataset.courseTitle, state.lang === 'ru' ? 'Документ о прохождении программы повышения квалификации.' : 'Professional development certificate.')));
  observeDynamic();
}

function renderExperience() {
  $('#experience-list').innerHTML = experience.map(item => `
    <article class="timeline-item">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-card">
        <div class="timeline-head"><div><h3><span class="company">${item.company}</span></h3><p class="timeline-role">${tr(item.role)}</p></div><span class="timeline-period">${tr(item.period)}</span></div>
        <p class="timeline-description">${tr(item.description)}</p>
        <ul class="timeline-points">${item.points[state.lang].map(point => `<li>${point}</li>`).join('')}</ul>
      </div>
    </article>`).join('');
  observeDynamic();
}

const projectFilters = ['all','embedded','software','web','mobile','research'];
function renderProjectFilters() {
  $('#project-filters').innerHTML = projectFilters.map(filter => `<button class="filter-button ${state.projectFilter === filter ? 'active' : ''}" type="button" data-project-filter="${filter}">${t(filter)}</button>`).join('');
}

function renderProjects() {
  const visible = projects.filter(project => state.projectFilter === 'all' || project.category === state.projectFilter);
  $('#projects-grid').innerHTML = visible.map(project => `
    <article class="project-card ${project.featured ? 'featured' : ''}" tabindex="0" role="button" data-project-id="${project.id}" aria-label="${tr(project.title)}">
      <div class="project-image"><img src="${project.image}" alt="${tr(project.title)}" loading="lazy"></div>
      <div class="project-body"><span class="project-kicker">${tr(project.kicker)}</span><h3>${tr(project.title)}</h3><p>${tr(project.summary)}</p><div class="project-meta"><span>${project.tags.slice(0,3).join(' · ')}</span><span class="arrow">↗</span></div></div>
    </article>`).join('');
  $$('.project-card').forEach(card => {
    card.addEventListener('click', () => openProject(card.dataset.projectId));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(card.dataset.projectId); } });
  });
  observeDynamic();
}

function openProject(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  const modal = $('#project-modal');
  const gallery = project.gallery?.length ? project.gallery : [project.image];
  const mainImage = $('.modal-main-image', modal);
  const galleryEl = $('.modal-gallery', modal);
  const selectImage = (src, button) => {
    mainImage.src = src;
    mainImage.alt = tr(project.title);
    $$('.modal-thumb', galleryEl).forEach(item => item.classList.toggle('active', item === button));
  };
  mainImage.src = gallery[0];
  mainImage.alt = tr(project.title);
  galleryEl.innerHTML = gallery.length > 1 ? gallery.map((src, i) => `<button class="modal-thumb ${i === 0 ? 'active' : ''}" type="button" data-src="${src}" aria-label="${tr(project.title)} — ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join('') : '';
  galleryEl.hidden = gallery.length <= 1;
  $$('.modal-thumb', galleryEl).forEach(button => button.addEventListener('click', () => selectImage(button.dataset.src, button)));
  $('.modal-kicker', modal).textContent = tr(project.kicker);
  $('h2', modal).textContent = tr(project.title);
  $('.modal-description', modal).textContent = tr(project.summary);
  $('.modal-details', modal).innerHTML = [
    [t('task'), tr(project.task)], [t('role'), tr(project.role)], [t('result'), tr(project.result)]
  ].map(([label,value]) => `<div class="modal-detail"><strong>${label}</strong><span>${value}</span></div>`).join('');
  $('.modal-tags', modal).innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');
  modal.showModal();
  document.body.classList.add('modal-open');
}

function renderResearchTopics() {
  $('#research-topics').innerHTML = researchTopics.map((topic, i) => `<div class="topic-item"><span>${String(i+1).padStart(2,'0')}</span>${tr(topic)}</div>`).join('');
  $('#publication-strip').innerHTML = publicationImages.slice(0, 16).map((image, i) => `
    <article class="publication-card" tabindex="0" role="button" data-image="${image}" data-title="${t('publication')} ${i+1}">
      <img src="${image}" alt="${t('publication')} ${i+1}" loading="lazy"><div><strong>${t('publication')} ${String(i+1).padStart(2,'0')}</strong><span>${t('preview')}</span></div>
    </article>`).join('');
  $$('.publication-card').forEach(card => {
    const action = () => openImage(card.dataset.image, card.dataset.title, t('detailsFromDocument'));
    card.addEventListener('click', action);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') action(); });
  });
}

function renderHighlights() {
  $('#achievement-highlights').innerHTML = highlights.map(item => `<article class="highlight-card"><span>${item.year}</span><h3>${tr(item.title)}</h3><p>${tr(item.text)}</p></article>`).join('');
}

const awardFilters = ['all','science','hackathons','education'];
function renderAwardFilters() {
  $('#award-filters').innerHTML = awardFilters.map(filter => `<button class="filter-button ${state.awardFilter === filter ? 'active' : ''}" type="button" data-award-filter="${filter}">${t(filter)}</button>`).join('');
}

function renderAwards() {
  const filtered = awards.filter(item => state.awardFilter === 'all' || item.category === state.awardFilter);
  const visible = filtered.slice(0, state.awardLimit);
  $('#awards-grid').innerHTML = visible.map(item => `
    <article class="award-card" tabindex="0" role="button" data-image="${item.image}" data-title="${tr(item.title)}" data-text="${tr(item.text)}">
      <img src="${item.image}" alt="${tr(item.title)}" loading="lazy"><div><h3>${tr(item.title)}</h3><p>${tr(item.text)}</p></div>
    </article>`).join('');
  $$('.award-card').forEach(card => {
    const action = () => openImage(card.dataset.image, card.dataset.title, card.dataset.text);
    card.addEventListener('click', action);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') action(); });
  });
  const more = $('#load-more-awards');
  more.hidden = state.awardLimit >= filtered.length;
}

function openImage(src, title, text) {
  const modal = $('#image-modal');
  $('img', modal).src = src;
  $('img', modal).alt = title;
  $('h3', modal).textContent = title;
  $('p', modal).textContent = text;
  modal.showModal();
  document.body.classList.add('modal-open');
}

function bindFilters() {
  $('#project-filters').addEventListener('click', e => {
    const button = e.target.closest('[data-project-filter]');
    if (!button) return;
    state.projectFilter = button.dataset.projectFilter;
    renderProjectFilters(); renderProjects();
  });
  $('#award-filters').addEventListener('click', e => {
    const button = e.target.closest('[data-award-filter]');
    if (!button) return;
    state.awardFilter = button.dataset.awardFilter;
    state.awardLimit = 12;
    renderAwardFilters(); renderAwards();
  });
  $('#load-more-awards').addEventListener('click', () => { state.awardLimit += 12; renderAwards(); });
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
  document.body.classList.remove('modal-open');
}

function bindDialogs() {
  $$('.modal-close').forEach(button => button.addEventListener('click', () => closeDialog(button.closest('dialog'))));
  $$('dialog').forEach(dialog => {
    dialog.addEventListener('click', e => { if (e.target === dialog) closeDialog(dialog); });
    dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
  });
}

function showToast(message) {
  const toast = $('.toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function bindGlobalUI() {
  $('.lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'ru' ? 'en' : 'ru';
    localStorage.setItem('portfolio-lang', state.lang);
    renderAll();
  });
  $('.theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('portfolio-theme', next);
  });
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark';

  const menu = $('.nav-links');
  $('.menu-toggle').addEventListener('click', e => {
    const open = menu.classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-links a').forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); $('.menu-toggle').setAttribute('aria-expanded','false'); }));

  $('.copy-email').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('khakimsiiln04@mail.ru'); showToast(t('copied')); }
    catch { window.location.href = 'mailto:khakimsiiln04@mail.ru'; }
  });
  $('.back-to-top').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  $('#year').textContent = new Date().getFullYear();
}

let revealObserver;
function setupObservers() {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    });
  }, {threshold:.12});
  observeDynamic();

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$('[data-counter]', entry.target).forEach(counter => animateCounter(counter));
      counterObserver.unobserve(entry.target);
    });
  }, {threshold:.35});
  counterObserver.observe($('.stats'));

  const sections = $$('main section[id]');
  const navLinks = $$('.nav-links a');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, {rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section => sectionObserver.observe(section));
}

function observeDynamic() {
  if (!revealObserver) return;
  $$('.reveal:not(.visible), .timeline-item:not(.visible), .project-card:not(.visible)').forEach(el => revealObserver.observe(el));
}

function animateCounter(el) {
  const target = Number(el.dataset.counter);
  const start = performance.now();
  const duration = 1100;
  const step = now => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function bindScrollUI() {
  const header = $('.site-header');
  const topButton = $('.back-to-top');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', scrollY > 12);
    topButton.classList.toggle('visible', scrollY > 650);
  }, {passive:true});
}

function renderAll() {
  renderStaticTranslations();
  renderSkills();
  renderCourses();
  renderExperience();
  renderProjectFilters();
  renderProjects();
  renderResearchTopics();
  renderHighlights();
  renderAwardFilters();
  renderAwards();
}

renderAll();
bindFilters();
bindDialogs();
bindGlobalUI();
setupObservers();
bindScrollUI();
