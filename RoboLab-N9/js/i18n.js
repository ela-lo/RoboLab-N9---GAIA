'use strict';

// ==========================================================================
// RoboLab N9 — სრული ორენოვანი მხარდაჭერა (ქართული | English)
// ნაგულისხმევი ენა: ქართული ('ka'). არჩევანი ინახება localStorage-ში.
// ==========================================================================

(function () {
  const STORAGE_KEY = 'robolab_n9_lang';
  const DEFAULT_LANG = 'ka';

  const KA_TO_EN = {
    // --- გლობალური ნავიგაცია, ჰედერი და ფუტერი ---
    'გადასვლა მთავარ შინაარსზე': 'Skip to main content',
    'მთავარი': 'Home',
    'ჩვენ შესახებ': 'About Us',
    'აქტივობები': 'Activities',
    'პროექტები': 'Projects',
    'გალერეა': 'Gallery',
    'თამაშები': 'Games',
    'ფილმები': 'Films',
    'კონტაქტი': 'Contact',
    'ფილმები — RoboLab N9': 'Films — RoboLab N9',
    'ფილმები — RoboLab N9-ის საგანმანათლებლო და სათავგადასავლო ფილმების კოლექცია.': 'Films — educational and adventure movie collection from RoboLab N9.',
    'კინოთეკა': 'Cinema',
    'რეკომენდებული ფილმები რობოტიკასა და ტექნოლოგიებზე': 'Recommended Films on Robotics & Technology',
    'შეარჩიე სასურველი ფილმი და იმოგზაურე რობოტების, კოსმოსისა და გამოგონებების სამყაროში.': 'Pick a movie and explore the world of robots, space, and inventions.',
    'შეარჩიე საინტერესო ფილმი და იმოგზაურე რობოტების, კოსმოსისა და გამოგონებების სამყაროში.': 'Pick an interesting movie and explore the world of robots, space, and inventions.',
    'ფილმის ნახვა': 'Watch Film',
    'ასტრო ბიჭუნა': 'Astro Kid',
    'დიდი გმირი 6': 'Big Hero 6',
    'უოლი': 'WALL·E',
    'რობოტები': 'Robots',
    'მიტჩელები მანქანების წინააღმდეგ': 'The Mitchells vs. the Machines',
    'ანიმაცია • კოსმოსი': 'Animation • Space',
    'ანიმაცია • რობოტიკა': 'Animation • Robotics',
    'ანიმაცია • ეკოლოგია': 'Animation • Ecology',
    'ანიმაცია • ინჟინერია': 'Animation • Engineering',
    'ანიმაცია • სათავგადასავლო': 'Animation • Adventure',
    'ასტრო ბიჭუნა — პოსტერი': 'Astro Kid — poster',
    'დიდი გმირი 6 — პოსტერი': 'Big Hero 6 — poster',
    'უოლი — პოსტერი': 'WALL·E — poster',
    'რობოტები — პოსტერი': 'Robots — poster',
    'მიტჩელები მანქანების წინააღმდეგ — პოსტერი': 'The Mitchells vs. the Machines — poster',
    'ფილმები — RoboLab N9-ის საგანმანათლებლო და დოკუმენტური ფილმები რობოტიკისა და ავიაციის შესახებ.': 'Films — educational and documentary films about robotics and aviation from RoboLab N9.',
    'საგანმანათლებლო და დოკუმენტური ფილმები': 'Educational & Documentary Films',
    'მეცნიერების, ავიაციის, რობოტიკისა და ტექნოლოგიების შესახებ შერჩეული ფილმები და ვიდეო მასალები.': 'Selected films and video materials about science, aviation, robotics, and technology.',
    'ვიდეოთეკა': 'Video Library',
    'კლუბში ნანახი და რეკომენდებული ფილმები': 'Watched & Recommended Films',
    'აქ ეტაპობრივად დაემატება კლუბის შეხვედრებზე ნანახი დოკუმენტური და შემეცნებითი ფილმები.': 'Documentary and educational films watched during club meetings will be added here progressively.',
    'ალექსანდრე ქართველი — ქართველი ავიაკონსტრუქტორი': 'Alexander Kartveli — Georgian Aircraft Designer',
    'დოკუმენტური ფილმი ცნობილი ქართველი ავიაკონსტრუქტორის, ალექსანდრე ქართველის ცხოვრებისა და მსოფლიო ავიაციის განვითარებაში შეტანილი წვლილის შესახებ.': 'A documentary film about the life of the renowned Georgian aircraft designer Alexander Kartveli and his contributions to world aviation.',
    'აქტივობის ნახვა →': 'View activity →',
    'ქ. გორი, სტალინის 32': '32 Stalin Ave, Gori',
    'გორის N9 საჯარო სკოლის მდებარეობა რუკაზე': 'Location of Gori Public School No. 9 on the map',
    'RoboLab N9 — მთავარი გვერდი': 'RoboLab N9 — Home',
    'RoboLab N9 ლოგო': 'RoboLab N9 logo',
    'ნავიგაციის გახსნა': 'Open navigation',
    'ნავიგაციის დახურვა': 'Close navigation',
    'მთავარი ნავიგაცია': 'Main navigation',
    'ქვედა ნავიგაცია': 'Footer navigation',
    'გორის N9 საჯარო სკოლის ვებსაიტი': 'Gori Public School No. 9 website',
    'გორის N9 საჯარო სკოლის ლოგო': 'Gori Public School No. 9 logo',
    'საგანმანათლებლო რობოტიკისა და ინჟინერიის კლუბი საქართველოში.': 'Educational robotics and engineering club in Georgia.',
    'RoboLab N9. ყველა უფლება დაცულია.': 'RoboLab N9. All rights reserved.',
    'სსიპ ვაჟა-ფშაველას სახელობის ქ. გორის N9 საჯარო სკოლა': 'LEPL Vazha-Pshavela Gori Public School No. 9',
    'საქართველო': 'Georgia',
    'შემდეგი ნაბიჯი': 'Next step',
    'ფანჯრის დახურვა': 'Close dialog',
    'წინა ფოტო': 'Previous photo',
    'შემდეგი ფოტო': 'Next photo',
    'ტექსტი დაკოპირდა': 'Copied to clipboard',
    'კოპირება ვერ მოხერხდა': 'Copy failed',
    'კოპირება': 'Copy',
    'ენის არჩევა': 'Language selection',

    // --- მთავარი გვერდი (index.html) ---
    'მთავარი — RoboLab N9': 'Home — RoboLab N9',
    'RoboLab N9 — სსიპ ვაჟა - ფშაველას სახელობის ქ. გორის N9 საჯარო სკოლი რობოტიკისა კლუბი.': 'RoboLab N9 — Robotics club of LEPL Vazha-Pshavela Gori Public School No. 9.',
    'RoboLab N9 ბანერი': 'RoboLab N9 banner',
    'RoboLab N9 ბანერი — რობოტის მოდელი, მექანიკური მანიპულატორი და პროგრამირების ეკრანი': 'RoboLab N9 banner — robot model, mechanical manipulator, and programming screen',
    'პრაქტიკული გამოცდილება': 'Hands-on experience',
    'RoboLab N9-ის შესახებ': 'About RoboLab N9',
    'როგორ შეიქმნა RoboLab N9?': 'How was RoboLab N9 created?',
    'რობოტიკის კლუბი შეიქმნა საქართველოს განათლების სამინისტროს მხარდაჭერით განხორციელებული პროგრამის ფარგლებში. ტესტირების საფუძველზე ჩვენი სკოლა საქართველოს': 'The robotics club was established under a program supported by the Ministry of Education of Georgia. Based on testing results, our school was selected among the',
    'შერჩეულ სკოლას შორის მოხვდა და კლუბის ჩამოყალიბების შესაძლებლობა მიიღო.': 'selected schools in Georgia and earned the opportunity to launch the club.',
    'ჩვენი მიზანი': 'Our Mission',
    'ტექნოლოგიების, რობოტიკისა და პროგრამირებისადმი ინტერესის გაღვივება, პრაქტიკული უნარების განვითარება და მოსწავლეებში შემოქმედებითი აზროვნებისა და გუნდური მუშაობის ხელშეწყობა.': 'To spark interest in technology, robotics, and programming, develop practical skills, and encourage creative thinking and teamwork among students.',
    'რას ვაკეთებთ?': 'What We Do',
    'ვქმნით საინჟინრო კონსტრუქციებს, ვატარებთ პრაქტიკულ ექსპერიმენტებს, ვიკვლევთ მექანიზმების მუშაობის პრინციპებს და ვეძებთ პრობლემების გადაჭრის ახალ გზებს.': 'We design engineering structures, conduct hands-on experiments, explore how mechanisms work, and search for new ways to solve problems.',
    'ჩვენი მიდგომა': 'Our Approach',
    'ჩვენთვის მნიშვნელოვანია არა მხოლოდ საბოლოო შედეგი, არამედ თავად შექმნის პროცესი — იდეის მოფიქრება, გამოცდა, შედეგების გაანალიზება და კონსტრუქციის გაუმჯობესება.': 'What matters to us is not only the final result, but the creation process itself — coming up with an idea, testing it, analyzing the results, and improving the design.',
    'კლუბის აქტივობები': 'Club Activities',
    'მოსწავლეთა': 'Student',
    'გუნდური პროექტები': 'team projects',
    ', საინჟინრო გამოწვევები და': ', engineering challenges, and',
    'ინტერაქტიული პლატფორმები': 'interactive platforms',
    'ნახვა →': 'View →',
    'გახსნა ↗': 'Open ↗',
    'ფოტო დაემატება': 'Photo coming soon',
    'ქაღალდის ხიდი': 'Paper Bridge',
    'კატაპულტი': 'Catapult',
    'ვენტილატორი': 'Ventilator',
    'ფრენის გამოწვევა': 'Flight Challenge',
    'ქაღალდის კოშკი': 'Paper Tower',
    'მოძრავი მექანიზმები': 'Moving Mechanisms',
    'კატაპულტი — მოსწავლეთა ნამუშევრები': 'Catapult — student projects',
    'ვენტილატორი — სამი დასრულებული მოდელი': 'Ventilator — three completed models',
    'ფრენის გამოწვევა — ქაღალდის თვითმფრინავები': 'Flight Challenge — paper airplanes',
    'პროგრამირება თამაშით': 'Programming Through Games',
    'პროგრამირება თამაშით — RoboLab N9': 'Programming Through Games — RoboLab N9',
    'პროგრამირება თამაშით — Microsoft MakeCode Arcade': 'Programming Through Games — Microsoft MakeCode Arcade',
    'პროგრამირება თამაშით — Microsoft MakeCode Arcade აქტივობა RoboLab N9-ში.': 'Programming Through Games — Microsoft MakeCode Arcade activity at RoboLab N9.',
    'Microsoft MakeCode Arcade — საკუთარი თამაშების შექმნა, პერსონაჟების დიზაინი და ბლოკური პროგრამირება.': 'Microsoft MakeCode Arcade — creating custom games, designing characters, and block-based coding.',
    'აქტივობის ფარგლებში მოსწავლეებმა Microsoft MakeCode Arcade-ის პლატფორმაზე შექმნეს საკუთარი კომპიუტერული თამაშები. მათ პრაქტიკულად ისწავლეს ბლოკური პროგრამირების საფუძვლები, პერსონაჟების (სპრაიტების) ხატვა, მოძრაობისა და შეჯახების ლოგიკის აგება და თამაშის ტესტირება.': 'During this activity, students created their own video games on the Microsoft MakeCode Arcade platform. They learned the basics of block-based programming, drawing pixel characters (sprites), building movement and collision logic, and testing their games.',
    'მუშაობის პროცესში კლუბის წევრებმა დამოუკიდებლად მოიფიქრეს თამაშების იდეები, გატესტეს საკუთარი კოდი და შეასწორეს აღმოჩენილი ხარვეზები.': 'Along the way, club members invented their own game ideas, tested their code, and fixed bugs they discovered.',
    'მოსწავლეების შექმნილი თამაშები': 'Student-Created Games',
    'თამაში 1 — MakeCode Arcade': 'Game 1 — MakeCode Arcade',
    'თამაში 2 — MakeCode Arcade': 'Game 2 — MakeCode Arcade',
    'თამაში 3 — MakeCode Arcade': 'Game 3 — MakeCode Arcade',
    'გახსენი და გამოსცადე მოსწავლის მიერ შექმნილი თამაში ბრაუზერში.': 'Open and play this student-created game directly in your browser.',
    'თამაშის გახსნა ↗': 'Play Game ↗',
    'მოსწავლე ტესტავს საკუთარ თამაშს MakeCode Arcade-ში': 'Student testing their game in MakeCode Arcade',
    'თამაშის ტესტირება': 'Game Testing',
    'მოსწავლე ამოწმებს MakeCode Arcade-ში შექმნილ თამაშს.': 'A student tests a game built in MakeCode Arcade.',
    'ფოტოს გადიდება: თამაშის ტესტირება': 'Enlarge photo: Game Testing',
    'ყვავილის სპრაიტის ხატვა MakeCode Arcade-ის რედაქტორში': 'Drawing a flower sprite in the MakeCode Arcade editor',
    'პერსონაჟის დიზაინი': 'Character Design',
    'მოსწავლე ხატავს პიქსელურ ობიექტს თამაშისთვის.': 'A student draws a pixel sprite for a game.',
    'ფოტოს გადიდება: პერსონაჟის დიზაინი': 'Enlarge photo: Character Design',
    'ნარინჯისფერი მანქანის სპრაიტი MakeCode Arcade-ში': 'Orange car sprite in MakeCode Arcade',
    'მანქანის სპრაიტის შექმნა': 'Car Sprite Creation',
    'საკუთარი ხელით შექმნილი მანქანის მოდელი პიქსელურ რედაქტორში.': 'A hand-drawn car model inside the pixel editor.',
    'ფოტოს გადიდება: მანქანის სპრაიტის შექმნა': 'Enlarge photo: Car Sprite Creation',
    'წითელი მანქანის დიზაინი MakeCode Arcade-ის რედაქტორში': 'Red car design in the MakeCode Arcade editor',
    'გრაფიკული რედაქტორი': 'Graphics Editor',
    'მოსწავლის მიერ შექმნილი თამაშის პერსონაჟი.': 'A game character designed by a student.',
    'ფოტოს გადიდება: გრაფიკული რედაქტორი': 'Enlarge photo: Graphics Editor',
    'მოსწავლე თამაშობს თავის შექმნილ თამაშს': 'Student playing their own game',
    'შექმნილი თამაშის გამოცდა': 'Testing the Finished Game',
    'მოსწავლე ატარებს თამაშის პრაქტიკულ ტესტირებას.': 'A student runs a live playtest of their game.',
    'ფოტოს გადიდება: შექმნილი თამაშის გამოცდა': 'Enlarge photo: Testing the Finished Game',
    'მოსწავლე აწყობს ბლოკურ კოდს MakeCode Arcade-ში': 'Student assembling block code in MakeCode Arcade',
    'ბლოკური პროგრამირება': 'Block Programming',
    'მოსწავლე წერს თამაშის ლოგიკას ფერადი კოდის ბლოკებით.': 'A student writes game logic using colorful code blocks.',
    'ფოტოს გადიდება: ბლოკური პროგრამირება': 'Enlarge photo: Block Programming',
    'მოსწავლე ამოწმებს პერსონაჟის მოძრაობას ეკრანზე': 'Student checking character movement on screen',
    'პერსონაჟის მართვა': 'Character Controls',
    'კლუბის წევრი ამოწმებს პერსონაჟის მოძრაობასა და ქულების სისტემას.': 'A club member checks character movement and scoring.',
    'ფოტოს გადიდება: პერსონაჟის მართვა': 'Enlarge photo: Character Controls',
    'მოსწავლე მუშაობს MakeCode Arcade-ის პროექტზე': 'Student working on a MakeCode Arcade project',
    'პროექტზე მუშაობა': 'Working on the Project',
    'თამაშის ლოგიკის დაგეგმვა და გაუმჯობესება.': 'Planning and refining the game logic.',
    'ფოტოს გადიდება: პროექტზე მუშაობა': 'Enlarge photo: Working on the Project',
    'მოსწავლეები ქმნიან თამაშებს კომპიუტერულ ლაბორატორიაში': 'Students creating games in the computer lab',
    'კოდინგის სესია ლაბორატორიაში': 'Coding Session in the Lab',
    'მოსწავლეები დამოუკიდებლად აწყობენ თავიანთ პირველ ვიდეოთამაშებს.': 'Students independently build their first video games.',
    'ფოტოს გადიდება: კოდინგის სესია ლაბორატორიაში': 'Enlarge photo: Coding Session in the Lab',
    'სსიპ - ვაჟა - ფშაველას სახელობის ქ. გორის N9 საჯარო კოლა': 'LEPL Vazha-Pshavela Gori Public School No. 9',
    'რობოტიკის კლუბი RoboLab N9': 'RoboLab N9 Robotics Club',
    'RoboLab N9 არის პრაქტიკაზე დაფუძნებული სასწავლო სივრცე, სადაც მონაწილეები ეცნობიან რობოტიკის, ელექტრონიკის, პროგრამირებისა და თანამედროვე ინჟინერიის საფუძვლებს.': 'RoboLab N9 is a hands-on learning space where participants explore the fundamentals of robotics, electronics, programming, and modern engineering.',
    'პროექტების ნახვა': 'View Projects',
    'მიმართულებები და გვერდები': 'Sections & Pages',
    'გაეცანით RoboLab N9-ს': 'Explore RoboLab N9',
    'კლუბის მიდგომა, სასწავლო აქტივობები, პროექტები, ვიზუალური არქივი და საკონტაქტო ინფორმაცია.': 'Our club’s approach, learning activities, projects, visual archive, and contact information.',
    'კლუბის მიზანი, სასწავლო მიდგომა და პრაქტიკაზე დაფუძნებული ინჟინერული მეთოდოლოგია.': 'Our club’s mission, learning approach, and practice-based engineering methodology.',
    'გვერდზე გადასვლა': 'Go to page',
    'რობოტიკის, პროგრამირების, ელექტრონიკისა და გუნდური ვორქშოპების კატეგორიები.': 'Categories for robotics, programming, electronics, and team workshops.',
    'მოსწავლეთა ინჟინერული ნამუშევრები, პროტოტიპები და დეტალური მიმოხილვა.': 'Student engineering builds, prototypes, and detailed project overviews.',
    'სახელოსნოს სამუშაო პროცესის ფოტოები და ვიდეო არქივის ბლოკები.': 'Workshop process photos and video archive sections.',
    'საკონტაქტო არხები, სამუშაო საათები და კლუბის მდებარეობის ინფორმაცია.': 'Contact channels, meeting hours, and club location details.',
    'ინჟინერული კულტურა': 'Engineering Culture',
    'კონცეფციიდან და ნახაზიდან გამართულ, გატესტილ პროტოტიპამდე — სისტემური პრაქტიკით.': 'From concept and blueprint to a working, tested prototype — through systematic practice.',
    'დეტალურად': 'Learn more',
    'რჩეული მიმართულებები': 'Featured Work',
    'პროექტების ნიმუშები': 'Project Highlights',
    'ყველა პროექტის ნახვა': 'View All Projects',
    'მრავალღერძიანი მექანიკური კონსტრუქცია და მოძრაობის კოორდინაცია.': 'Multi-axis mechanical construction and motion coordination.',
    'პროექტზე გადასვლა': 'View project',
    'ავტომატიზაცია': 'Automation',
    'სენსორული მოდულებით აღჭურვილი მობილური შასის პროექტირება.': 'Designing a mobile chassis equipped with sensor modules.',
    'სენსორული მართვის დაფა': 'Sensor Control Board',
    'მართვის ელექტრონული მოდულის სქემატური დაგეგმვა და ტესტირება.': 'Schematic planning and testing of an electronic control module.',
    'გაქვთ შეკითხვები RoboLab N9-ის შესახებ?': 'Have questions about RoboLab N9?',
    'დაათვალიერეთ ჩვენი გალერეა ან დაგვიკავშირდით საკონტაქტო გვერდის მეშვეობით.': 'Browse our gallery or reach out to us via the contact page.',
    'გალერეის ნახვა': 'View Gallery',
    'დაკავშირება': 'Get in touch',
    'მუქი მწვანე ბეჭდური პლატა და პინცეტი სამუშაო მაგიდაზე': 'Dark green printed circuit board and tweezers on a workbench',

    // --- ჩვენ შესახებ (about.html) ---
    'RoboLab N9 — სსიპ ვაჟა-ფშაველას სახელობის ქ. გორის N9 საჯარო სკოლის რობოტიკის კლუბი.': 'RoboLab N9 — Robotics club of LEPL Vazha-Pshavela Gori Public School No. 9.',
    'RoboLab N9 — სსიპ ვაჟა-ფშაველას სახელობის ქ. გორის N9 საჯარო სკოლის რობოტიკის კლუბი': 'RoboLab N9 — Robotics Club of LEPL Vazha-Pshavela Gori Public School No. 9',
    'სსიპ ვაჟა-ფშაველას სახელობის ქ. გორის N9 საჯარო სკოლის რობოტიკის კლუბი': 'Robotics Club of LEPL Vazha-Pshavela Gori Public School No. 9',
    'რობოტიკის კლუბი RoboLab N9 შეიქმნა საქართველოს განათლების სამინისტროს მხარდაჭერით განხორციელებული პროგრამის ფარგლებში. ტესტირების საფუძველზე სსიპ ვაჟა-ფშაველას სახელობის ქ. გორის N9 საჯარო სკოლა საქართველოს': 'The RoboLab N9 robotics club was established under a program supported by the Ministry of Education of Georgia. Based on testing results, LEPL Vazha-Pshavela Gori Public School No. 9 was selected among the',
    'ორგანიზება': 'Organization',
    'კლუბის ინფორმაცია': 'Club Information',
    'კლუბის ხელმძღვანელი:': 'Club Leader:',
    'კომპ. ტექ. მასწავლებელი — ელა ლოთეშვილი': 'Computer Technology Teacher — Ela Loteshvili',
    'შეხვედრა:': 'Meetings:',
    'ყოველ ხუთშაბათს': 'Every Thursday',
    'შეხვედრის დრო:': 'Meeting Time:',
    'პირველი ჯგუფი:': 'Group 1:',
    'მეორე ჯგუფი:': 'Group 2:',
    'ხანგრძლივობა:': 'Duration:',
    '1 საათი': '1 hour',
    'საკონტაქტო:': 'Contact:',
    'RoboLab N9 — კლუბის ფოტო': 'RoboLab N9 — club photo',
    'ჩვენ შესახებ — RoboLab N9': 'About Us — RoboLab N9',
    'RoboLab N9-ის მიზანი, ხედვა და სასწავლო მიდგომა.': 'Mission, vision, and educational approach of RoboLab N9.',
    'კლუბის ხედვა და ინჟინერული მიდგომა': 'Club Vision & Engineering Approach',
    'თანამედროვე სასწავლო ლაბორატორიის გარემო, სადაც თეორიული საფუძვლები უშუალოდ პრაქტიკულ პროექტებში იკვეთება.': 'A modern learning laboratory where theoretical foundations connect directly with hands-on projects.',
    'კლუბის მიზანი': 'Club Mission',
    'ჩვენი მიზანია შევქმნათ მშვიდი, პროფესიონალური და ტექნოლოგიურად გამართული გარემო, სადაც ინტერესი გადაიქცევა რეალურ ინჟინერულ უნარებად.': 'Our goal is to create a calm, professional, and well-equipped environment where curiosity turns into real engineering skills.',
    'რობოტიკის კლუბი შეიქმნა განათლების სამინისტროს მხარდაჭერით განხორციელებული პროგრამის ფარგლებში. ტესტირების საფუძველზე ჩვენი სკოლა მოხვდა საქართველოს 100 შერჩეულ სკოლას შორის, რის შედეგადაც სკოლაში ჩამოყალიბდა რობოტიკის კლუბი. კლუბის მიზანია მოსწავლეებში ტექნოლოგიების, რობოტიკისა და პროგრამირებისადმი ინტერესის გაღვივება, პრაქტიკული უნარების განვითარება, შემოქმედებითი აზროვნებისა და გუნდური მუშაობის ხელშეწყობა.': 'The robotics club was established under a program supported by the Ministry of Education. Based on testing results, our school was selected among the top 100 schools in Georgia, leading to the creation of this robotics club. The club aims to spark students’ interest in technology, robotics, and programming while developing practical skills, creative thinking, and teamwork.',
    '👩‍💻 კლუბის ხელმძღვანელი: კომპ. ტექ. მასწავლებელი - ელა ლოთეშვილი': '👩‍💻 Club Leader: Computer Technology Teacher — Ela Loteshvili',
    'დაარსების წელი': 'Founded',
    '[2026 წლის 1 ოქტომბერი]': '[October 1, 2026]',
    'ასაკობრივი ჯგუფები': 'Age Groups',
    '[V-VI კლასის მოსწავლეები]': '[Grades 5–6 Students]',
    'მდებარეობა': 'Location',
    '[ქ. გორი]': '[Gori, Georgia]',
    'სამუშაო ფორმატი': 'Schedule',
    '[შეხვერდა იმართება კომპიუტერული ლაბორატორიის ოთახში ყოველ ხუთშაბათს]': '[Meetings are held in the computer lab every Thursday]',
    'პრაქტიკული სწავლება': 'Hands-on Learning',
    'თეორიული ცოდნის უშუალო გამოყენება რეალურ კომპონენტებსა და მუშა მოდელებზე.': 'Direct application of theoretical knowledge using real components and working models.',
    'სისტემური აზროვნება': 'Systems Thinking',
    'მექანიკის, ელექტრონიკისა და პროგრამული ლოგიკის ერთიან სისტემად გააზრება.': 'Understanding mechanics, electronics, and software logic as a unified system.',
    'გუნდური მუშაობა': 'Teamwork',
    'როლების განაწილება, იდეების დოკუმენტირება და პასუხისმგებლობა საერთო შედეგზე.': 'Sharing roles, documenting ideas, and taking responsibility for a common outcome.',
    'მეთოდოლოგია': 'Methodology',
    'სამუშაო პროცესის ეტაპები': 'Workflow Stages',
    'პროექტზე მუშაობა იწყება ამოცანის მკაფიო ჩამოყალიბებით და სრულდება პრაქტიკული შემოწმებით.': 'Every project starts with clearly defining the problem and ends with hands-on testing.',
    'ეტაპი 01': 'Stage 01',
    'კვლევა და იდეა': 'Research & Idea',
    'პრობლემის განსაზღვრა, მოთხოვნების ჩამოყალიბება და საწყისი კონცეფციის განხილვა.': 'Defining the problem, setting requirements, and discussing the initial concept.',
    'ეტაპი 02': 'Stage 02',
    'დაპროექტება': 'Design & Planning',
    'მექანიკური ნახაზის, ელექტრული სქემისა და პროგრამული სტრუქტურის დაგეგმვა.': 'Planning the mechanical sketch, electrical circuit, and software structure.',
    'ეტაპი 03': 'Stage 03',
    'აწყობა და კოდი': 'Build & Code',
    'კომპონენტების გაერთიანება, მიკროკონტროლერების კონფიგურაცია და მართვის ალგორითმი.': 'Assembling components, configuring microcontrollers, and writing the control algorithm.',
    'ეტაპი 04': 'Stage 04',
    'ტესტირება და პრეზენტაცია': 'Testing & Presentation',
    'პროტოტიპის გამოცდა, ხარვეზების გამოსწორება და შედეგის დოკუმენტირება.': 'Testing the prototype, fixing issues, and documenting the final result.',
    'გაეცანით კლუბის აქტივობებსა და პროექტებს': 'Explore our club activities and projects',
    'ნახეთ, რა მიმართულებებით მუშაობენ მონაწილეები RoboLab N9-ის სახელოსნოში.': 'See what areas students are working on inside the RoboLab N9 workshop.',

    // --- აქტივობები (activities.html) ---
    'აქტივობები — RoboLab N9': 'Activities — RoboLab N9',
    'RoboLab N9-ის აქტივობები, მიმართულებები და სასწავლო ეტაპები.': 'Activities, tracks, and learning stages at RoboLab N9.',
    'სასწავლო მიმართულებები და პრაქტიკული სესიები': 'Learning Tracks & Practical Sessions',
    'კატეგორიების მიხედვით დაჯგუფებული ძირითადი მიმართულებები და თანმიმდევრული სასწავლო ეტაპები.': 'Core tracks organized by category and sequential learning stages.',
    'კატეგორიები': 'Categories',
    'აქტივობების ფილტრი': 'Activity filter',
    'ძირითადი აქტივობები': 'Core Activities',
    'ყველა': 'All',
    'რობოტიკა': 'Robotics',
    'პროგრამირება': 'Programming',
    'ელექტრონიკა': 'Electronics',
    'ვორქშოპები': 'Workshops',
    'რობოტიკა და მექანიკა': 'Robotics & Mechanics',
    'კონსტრუქციების დაპროექტება, აწყობა, მექანიკური გადაცემების გაცნობა და მოძრაობის საბაზისო პრინციპები.': 'Designing and building structures, exploring mechanical transmissions, and basic principles of motion.',
    'დონე: [დონე] · განრიგი: [განრიგი]': 'Level: [Level] · Schedule: [Schedule]',
    'პროგრამირება და ავტომატიზაცია': 'Programming & Automation',
    'ალგორითმული აზროვნება, სენსორებიდან მიღებული მონაცემების დამუშავება და მართვის ლოგიკის შექმნა.': 'Algorithmic thinking, processing sensor data, and building control logic.',
    'ელექტრონიკა და მიკროკონტროლერები': 'Electronics & Microcontrollers',
    'წრედების აწყობა, საბაზისო გაზომვები, მიკროკონტროლერების ინტეგრაცია და პროტოტიპების ტესტირება.': 'Building circuits, basic measurements, microcontroller integration, and prototype testing.',
    'ვორქშოპები და ინჟინერული ამოცანები': 'Workshops & Engineering Challenges',
    'თემატური პრაქტიკული სესიები, გუნდური ტექნიკური დავალებები და პროექტების პრეზენტაციის კულტურა.': 'Themed hands-on sessions, team engineering challenges, and project presentation skills.',
    'ქრონოლოგია': 'Timeline',
    'სასწავლო ციკლის ეტაპები': 'Learning Cycle Stages',
    '01 · [პერიოდი]': '01 · [Period]',
    'საბაზისო გაცნობა': 'Foundations',
    'სახელოსნოს უსაფრთხოება, ინსტრუმენტების გამოყენება და საწყისი სქემები.': 'Workshop safety, using tools, and introductory circuits.',
    '02 · [პერიოდი]': '02 · [Period]',
    'პრაქტიკული მოდულები': 'Practical Modules',
    'სენსორების, ძრავებისა და მიკროკონტროლერების მართვის დავალებები.': 'Hands-on tasks controlling sensors, motors, and microcontrollers.',
    '03 · [პერიოდი]': '03 · [Period]',
    'გუნდური პროექტი': 'Team Project',
    'დამოუკიდებელი პროტოტიპის დაგეგმვა, აწყობა და ეტაპობრივი გაუმჯობესება.': 'Planning, building, and iteratively improving an independent prototype.',
    '04 · [პერიოდი]': '04 · [Period]',
    'შეჯამება და ჩვენება': 'Showcase & Review',
    'მზა ნამუშევრების ტესტირება, დოკუმენტაცია და პრეზენტაცია.': 'Testing finished builds, documentation, and presentations.',

    // --- პროექტები (projects.html) ---
    'პროექტები — RoboLab N9': 'Projects — RoboLab N9',
    'RoboLab N9-ის მოსწავლეთა ინჟინერული პროექტები და პროტოტიპები.': 'Student engineering projects and prototypes from RoboLab N9.',
    'მოსწავლეთა ინჟინერული პროექტები': 'Student Engineering Projects',
    'დააკლიკეთ ნებისმიერ ბარათზე პროექტის დეტალური ხედის გასახსნელად.': 'Click any card to open the detailed project view.',
    'კატალოგი': 'Catalog',
    'პროტოტიპები და ნამუშევრები': 'Prototypes & Builds',
    'პროექტების ფილტრი': 'Project filter',
    'მექანიკური მანიპულატორის პროტოტიპი': 'Mechanical Manipulator Prototype',
    'მრავალღერძიანი მექანიკური სისტემის დიზაინი და მოძრაობის კოორდინაცია.': 'Multi-axis mechanical system design and motion coordination.',
    'მექანიკური მანიპულატორის პროტოტიპი ალუმინის კონსტრუქციით': 'Mechanical manipulator prototype with aluminum frame',
    'მრავალღერძიანი მექანიკური სისტემის დიზაინი, კონსტრუქციული აწყობა და მოძრაობის კოორდინაციის საბაზისო მართვა. დეტალური ტექნიკური მონაცემები: [აღწერა].': 'Design, structural assembly, and basic motion coordination control of a multi-axis mechanical system. Detailed technical specs: [Description].',
    'ავტორები: [ავტორები] · წელი: [წელი]': 'Authors: [Authors] · Year: [Year]',
    'ავტონომიური მობილური პლატფორმა': 'Autonomous Mobile Platform',
    'სენსორული მოდულებით აღჭურვილი მობილური შასის დაპროექტება და მართვა.': 'Designing and controlling a mobile chassis equipped with sensor modules.',
    'ავტონომიური ოთხთვლიანი პლატფორმის პროტოტიპი სენსორით': 'Autonomous four-wheel platform prototype with sensor',
    'სენსორული მოდულებით აღჭურვილი მობილური შასის დაპროექტება, მართვის ლოგიკა და ტესტირების ეტაპები. დეტალური ტექნიკური მონაცემები: [აღწერა].': 'Design, control logic, and testing stages of a sensor-equipped mobile chassis. Detailed technical specs: [Description].',
    'ოთხთვლიანი ავტონომიური პლატფორმის პროტოტიპი ლაბორატორიის მაგიდაზე': 'Four-wheel autonomous platform prototype on a lab bench',
    'სენსორული მართვის ბეჭდური დაფა': 'Sensor Control PCB',
    'მუქი მწვანე ბეჭდური პლატა ელექტრონული კომპონენტებით': 'Dark green printed circuit board with electronic components',
    'მართვის ელექტრონული მოდულის სქემატური დაგეგმვა, კომპონენტების განლაგება და საბაზისო გაზომვები. დეტალური ტექნიკური მონაცემები: [აღწერა].': 'Schematic planning, component layout, and basic measurements of an electronic control module. Detailed technical specs: [Description].',
    'მუქი მწვანე ბეჭდური პლატა და ზუსტი ელექტრონული პინცეტი სამუშაო მაგიდაზე': 'Dark green printed circuit board and precision tweezers on a workbench',
    'იხილეთ სამუშაო პროცესის კადრები': 'See our workshop in action',
    'დაათვალიერეთ ფოტო და ვიდეო გალერეა ან დაგვიკავშირდით დეტალური ინფორმაციისთვის.': 'Browse the photo and video gallery or contact us for more details.',
    'გალერეასა და კონტაქტზე გადასვლა': 'Go to gallery and contact',

    // --- გალერეა (gallery.html) ---
    'გალერეა — RoboLab N9': 'Gallery — RoboLab N9',
    'RoboLab N9-ის ფოტო და ვიდეო გალერეა.': 'Photo and video gallery of RoboLab N9.',
    'ფოტო და ვიდეო გალერეა': 'Photo & Video Gallery',
    'სახელოსნოს გარემო, ინსტრუმენტები, ტესტირების პროცესი და ვიდეო არქივი.': 'Workshop environment, tools, testing process, and video archive.',
    'არქივი': 'Archive',
    'სამუშაო პროცესის კადრები': 'Workshop Moments',
    'გალერეის ფილტრი': 'Gallery filter',
    'ფოტო': 'Photo',
    'ვიდეო': 'Video',
    'სასწავლო სახელოსნოს სივრცე': 'Learning Workshop Space',
    'ინსტრუმენტები და კომპონენტები': 'Tools & Components',
    'კალიბრაცია და ტესტირება': 'Calibration & Testing',
    'მექანიკური მანიპულატორი': 'Mechanical Manipulator',
    'ავტონომიური პლატფორმა': 'Autonomous Platform',
    'ბეჭდური პლატა და ელექტრონიკა': 'PCB & Electronics',
    '[ვიდეო 01]': '[Video 01]',
    'სახელოსნოს ვიდეო მიმოხილვა': 'Workshop Video Overview',
    '[ვიდეო 02]': '[Video 02]',
    'პროტოტიპის ტესტირება': 'Prototype Testing',
    'RoboLab N9-ის რობოტიკისა და ინჟინერიის სახელოსნო': 'RoboLab N9 robotics and engineering workshop',
    'სამუშაო მაგიდები, მექანიკური მანიპულატორი და მიკროკონტროლერები.': 'Workbenches, mechanical manipulator, and microcontrollers.',
    'საინჟინრო ინსტრუმენტები, სახაზავი და მიკროკონტროლერი': 'Engineering tools, ruler, and microcontroller',
    'ორგანიზებული სამუშაო ზედაპირი და საზომი ხელსაწყოები.': 'Organized workspace and measuring instruments.',
    'სენსორული პროტოტიპის კალიბრაცია და სადენების შეერთება': 'Sensor prototype calibration and wiring',
    'სენსორული მოდულის შემოწმება სამუშაო მაგიდაზე.': 'Testing a sensor module at the workbench.',
    'ხელებით სენსორული მოდულის სადენების კალიბრაცია ლაბორატორიულ მაგიდაზე': 'Calibrating sensor module wires by hand on a lab table',
    'ალუმინის მექანიკური მანიპულატორის პროტოტიპი': 'Aluminum mechanical manipulator prototype',
    'მრავალღერძიანი მექანიკური კონსტრუქციის დეტალური კადრი.': 'Close-up of a multi-axis mechanical build.',
    'ალუმინის კონსტრუქციის მექანიკური მანიპულატორის პროტოტიპი': 'Mechanical manipulator prototype with aluminum construction',
    'ოთხთვლიანი ავტონომიური პლატფორმა': 'Four-wheel autonomous platform',
    'მობილური შასის და სენსორული ბლოკის განლაგება.': 'Layout of the mobile chassis and sensor module.',
    'ოთხთვლიანი ავტონომიური პლატფორმის პროტოტიპი': 'Four-wheel autonomous platform prototype',
    'მუქი მწვანე ბეჭდური პლატა და პინცეტი': 'Dark green PCB and tweezers',
    'ელექტრონული კომპონენტების აწყობისა და შემოწმების პროცესი.': 'Assembling and inspecting electronic components.',
    'მუქი მწვანე ბეჭდური პლატა და ზუსტი პინცეტი': 'Dark green PCB and precision tweezers',
    'ვიდეო ჩანაწერი 01': 'Video Recording 01',
    'ვიდეო ჩანაწერი 02': 'Video Recording 02',

    // --- კონტაქტი (contact.html) ---
    'კონტაქტი — RoboLab N9': 'Contact — RoboLab N9',
    'RoboLab N9-ის საკონტაქტო ინფორმაცია და მდებარეობა.': 'Contact information and location of RoboLab N9.',
    'დაგვიკავშირდით': 'Contact Us',
    'საკონტაქტო ინფორმაცია, სამუშაო საათები და კლუბის მდებარეობა.': 'Contact information, meeting hours, and club location.',
    'საკონტაქტო არხები': 'Contact Channels',
    'თუ გსურთ მეტი გაიგოთ RoboLab N9-ის საქმიანობის, სამუშაო მიმართულებების ან თანამშრომლობის შესახებ, მოგვმართეთ მითითებული არხებით.': 'If you would like to learn more about RoboLab N9’s activities, tracks, or collaboration opportunities, reach out through the channels below.',
    'ვიზიტის დაგეგმვა შესაძლებელია წინასწარი შეთანხმებით სამუშაო საათებში.': 'Visits can be arranged in advance during working hours.',
    'მისამართი': 'Address',
    '[ქ. გორი სტალინის 32]': '[32 Stalin Ave, Gori]',
    '[ქ. გორი, სტალინის 32]': '[32 Stalin Ave, Gori]',
    'ტელეფონი': 'Phone',
    'ელ. ფოსტა': 'Email',
    'ხუთშაბათი': 'Thursday',
    'გაიგე მეტი კლუბზე': 'Learn more about the club',
    'კლუბის მდებარეობა': 'Club Location',

    // --- კატაპულტი (activity-catapult.html) ---
    'კატაპულტი — RoboLab N9': 'Catapult — RoboLab N9',
    'კატაპულტი — RoboLab N9-ის კლუბის აქტივობა.': 'Catapult — RoboLab N9 club activity.',
    'კლუბის აქტივობა': 'Club Activity',
    'პრაქტიკული საინჟინრო დავალება — კონსტრუქციის აგება, გამოცდა და გაუმჯობესება.': 'Hands-on engineering challenge — building, testing, and improving a structure.',
    'აქტივობის დეტალები': 'Activity details',
    '← მთავარ გვერდზე დაბრუნება': '← Back to Home',
    'შეხვედრის დასაწყისში მოსწავლეებს გავაცანი კლუბის წესდება და უსაფრთხოების წესები, რათა მათ გაეცნობიერებინათ კლუბში მუშაობის პრინციპები, პასუხისმგებლობები და უსაფრთხო სამუშაო გარემოს მნიშვნელობა.': 'At the start of the session, I introduced the students to the club charter and safety rules so they understood the principles of working in the club, their responsibilities, and the importance of a safe workspace.',
    'მოსწავლეებს შევთავაზე პირველი პრაქტიკული დავალება — კატაპულტის შექმნა. დავალების მიზანი იყო მოსწავლეებში კონსტრუქციული და საინჟინრო აზროვნების განვითარება, პრობლემის გადაჭრის უნარის გაძლიერება და თეორიული ცოდნის პრაქტიკაში გამოყენება.': 'I offered the students their first hands-on challenge — building a catapult. The goal was to develop constructive and engineering thinking, strengthen problem-solving skills, and apply theoretical knowledge in practice.',
    'მოსწავლეებმა სამუშაოდ გამოიყენეს ხის ჩხირები, პლასტმასის ბოთლის თავსახური, რეზინი და წებო. მათ უნდა შეექმნათ ისეთი კატაპულტი, რომლის დახმარებითაც შეძლებდნენ ქაღალდის ჭიქების ჩამოშლას. მუშაობის პროცესში მოსწავლეები ფიქრობდნენ კონსტრუქციის აგებულებაზე, არჩევდნენ მასალების განლაგებას, ცდიდნენ საკუთარ იდეებს და საჭიროების შემთხვევაში აუმჯობესებდნენ ნამუშევარს.': 'Students used wooden craft sticks, a plastic bottle cap, rubber bands, and glue. Their challenge was to build a catapult capable of knocking down paper cups. Throughout the process, students thought through the structure, arranged materials, tested their ideas, and improved their designs when needed.',
    'დავალების დასრულების შემდეგ მოსწავლეებმა წარმოადგინეს თავიანთი ნამუშევრები და შეამოწმეს, რამდენად შეესაბამებოდა შექმნილი მოდელი დასახულ მიზანს.': 'After completing the task, students presented their creations and tested how well each model met the intended goal.',
    'დავალება მათ დაეხმარა გაეაზრებინათ, რომ საინჟინრო პროცესში მნიშვნელოვანია არა მხოლოდ მოდელის შექმნა, არამედ მისი გამოცდა, შედეგებზე დაკვირვება და საჭირო ცვლილებების შეტანაც.': 'The activity helped them realize that in the engineering process, what matters is not only building a model, but also testing it, observing the results, and making necessary improvements.',
    'შეხვედრამ ხელი შეუწყო მოსწავლეებში კვლევითი ინტერესის გაღვივებას, დამოუკიდებელი გადაწყვეტილებების მიღებასა და რობოტიკის კლუბის შემდგომი პრაქტიკული პროექტებისთვის საჭირო უნარების განვითარებას.': 'The meeting fostered curiosity, independent decision-making, and the foundational skills needed for future hands-on robotics club projects.',
    'ფოტო გალერეა': 'Photo Gallery',
    'მოსწავლეები კატაპულტის კონსტრუქციას აწყობენ': 'Students assembling a catapult structure',
    'კატაპულტის აწყობის პროცესი': 'Building the Catapult',
    'მოსწავლეები ხის ჩხირებითა და პლასტმასის თავსახურით ქმნიან კატაპულტის მოდელს.': 'Students build a catapult model using wooden sticks and a plastic cap.',
    'ფოტოს გადიდება: კატაპულტის აწყობის პროცესი': 'Enlarge photo: Building the Catapult',
    'მოსწავლეების მიერ შექმნილი სხვადასხვა კატაპულტის მოდელები': 'Various catapult models built by students',
    'შექმნილი კატაპულტები': 'Completed Catapults',
    'მოსწავლეების მიერ დამზადებული კატაპულტების მრავალფეროვანი კონსტრუქციები.': 'A variety of catapult designs created by the students.',
    'ფოტოს გადიდება: შექმნილი კატაპულტები': 'Enlarge photo: Completed Catapults',
    'ფერადი ხის ჩხირებისგან აწყობილი კატაპულტის მოდელი': 'Catapult model built from colorful wooden sticks',
    'მზა კატაპულტის მოდელი': 'Finished Catapult Model',
    'ხის ჩხირებით, რეზინითა და ბოთლის თავსახურით აწყობილი კატაპულტი.': 'A catapult assembled from wooden sticks, rubber bands, and a bottle cap.',
    'ფოტოს გადიდება: მზა კატაპულტის მოდელი': 'Enlarge photo: Finished Catapult Model',

    // --- ვენტილატორი (activity-fan.html) ---
    'ვენტილატორი — RoboLab N9': 'Ventilator — RoboLab N9',
    'ვენტილატორი — RoboLab N9-ის კლუბის აქტივობა.': 'Ventilator — RoboLab N9 club activity.',
    'მოძრაობისა და მექანიკური ენერგიის გადაცემის პრინციპების პრაქტიკული შესწავლა.': 'Hands-on exploration of motion and mechanical energy transfer.',
    'დავალების მიზანი': 'Task Objective',
    'მოსწავლეებმა პრაქტიკულად შეისწავლონ მოძრაობისა და მექანიკური ენერგიის გადაცემის პრინციპები, გამოსცადონ სხვადასხვა მასალა, განივითარონ ლოგიკური და შემოქმედებითი აზროვნება, პრობლემების გადაჭრისა და გუნდური მუშაობის უნარები.': 'Students practically explore the principles of motion and mechanical energy transfer, test different materials, and develop logical thinking, creativity, problem-solving, and teamwork skills.',
    'პრაქტიკული მუშაობის პროცესი': 'Hands-on Process',
    'კლუბში თითოეული ცდა ახალი აღმოჩენის შესაძლებლობაა — მოსწავლეები სწავლობენ არა მხოლოდ ნივთების აწყობას, არამედ საკუთარი იდეების გამოცდას, შეცდომების გაანალიზებასა და კონსტრუქციების გაუმჯობესებას.': 'In the club, every experiment is an opportunity for discovery — students learn not only how to assemble things, but also how to test their ideas, analyze mistakes, and improve their designs.',
    'მოსწავლეებმა დაასრულეს ვენტილატორების კონსტრუქციები, რომლებზეც მუშაობისას გამოიყენეს სხვადასხვა მასალა და კომპონენტი. განსაკუთრებული ყურადღება დაეთმო ძრავის, ბრუნვის მექანიზმისა და პროპელერის ურთიერთკავშირს. მათ პრაქტიკულად დააკვირდნენ, როგორ იწვევს ძრავის მუშაობა პროპელერის ბრუნვას და როგორ იქმნება ჰაერის ნაკადი.': 'Students completed their ventilator builds using various materials and components. Special attention was paid to how the motor, rotational mechanism, and propeller work together. They observed firsthand how motor motion spins the propeller and generates airflow.',
    'ნამუშევრების წარდგენა': 'Presenting the Builds',
    'შეხვედრის მნიშვნელოვანი ნაწილი დაეთმო ნამუშევრების წარდგენას. მოსწავლეებმა წარმოადგინეს საკუთარი მოწყობილობები, ისაუბრეს გამოყენებულ მასალებზე, შექმნის პროცესზე, მუშაობის პრინციპსა და იმ სირთულეებზე, რომლებიც კონსტრუქციის აწყობისას შეხვდათ. მათ ასევე შეძლეს ერთმანეთის ნამუშევრების გაცნობა, განსხვავებული იდეების შეფასება და საკუთარი გადაწყვეტილებების დასაბუთება.': 'An important part of the session was dedicated to presentations. Students showcased their devices, explained the materials used, the building process, the operating principle, and the challenges they encountered. They also explored one another’s work, evaluated different ideas, and justified their design decisions.',
    'მუყაოსგან აწყობილი ვენტილატორის მოდელი': 'Cardboard ventilator model',
    'მუყაოს ვენტილატორი': 'Cardboard Ventilator',
    'მუყაოსგან დამზადებული ვენტილატორის კონსტრუქცია.': 'A ventilator structure crafted from cardboard.',
    'ფოტოს გადიდება: მუყაოს ვენტილატორი': 'Enlarge photo: Cardboard Ventilator',
    'ლეგოს დეტალებით აწყობილი პროპელერი': 'Propeller built from LEGO pieces',
    'ლეგოს პროპელერი': 'LEGO Propeller',
    'ლეგოს ფერადი დეტალებით შექმნილი ბრუნვის მექანიზმი.': 'A rotating mechanism constructed from colorful LEGO pieces.',
    'ფოტოს გადიდება: ლეგოს პროპელერი': 'Enlarge photo: LEGO Propeller',
    'მწვანე ბოთლისა და ძრავისგან შექმნილი ვენტილატორი': 'Ventilator built from a green bottle and motor',
    'ელექტრო ვენტილატორი': 'Electric Ventilator',
    'პლასტმასის ბოთლისა და ჩამრთველის გამოყენებით აწყობილი ვენტილატორი.': 'A ventilator assembled using a plastic bottle and a switch.',
    'ფოტოს გადიდება: ელექტრო ვენტილატორი': 'Enlarge photo: Electric Ventilator',
    'მოსწავლე წარადგენს მუყაოს ვენტილატორის პროპელერს': 'Student presenting a cardboard ventilator propeller',
    'ნამუშევრის მომზადება': 'Preparing the Build',
    'მოსწავლე ამოწმებს მუყაოს პროპელერის კონსტრუქციას.': 'A student inspects the cardboard propeller design.',
    'ფოტოს გადიდება: ნამუშევრის მომზადება': 'Enlarge photo: Preparing the Build',
    'მოსწავლე ხის ჩხირებითა და ძაფით აწყობს ვენტილატორს': 'Student assembling a ventilator with wooden sticks and string',
    'მექანიკური პროპელერი': 'Mechanical Propeller',
    'ხის ჩხირებისა და თოკის გამოყენებით შექმნილი ბრუნვის მექანიზმი.': 'A rotating mechanism built using wooden sticks and string.',
    'ფოტოს გადიდება: მექანიკური პროპელერი': 'Enlarge photo: Mechanical Propeller',
    'მოსწავლეების გუნდური მუშაობა ვენტილატორების აწყობისას': 'Students collaborating while assembling ventilators',
    'გუნდური მუშაობა და წარდგენა': 'Teamwork & Presentation',
    'მოსწავლეები ერთად აწყობენ და ცდიან საკუთარ ვენტილატორებს.': 'Students build and test their ventilators together.',
    'ფოტოს გადიდება: გუნდური მუშაობა და წარდგენა': 'Enlarge photo: Teamwork & Presentation',

    // --- ფრენის გამოწვევა (activity-flight.html) ---
    'ფრენის გამოწვევა — RoboLab N9': 'Flight Challenge — RoboLab N9',
    'ფრენის გამოწვევა — RoboLab N9-ის კლუბის აქტივობა.': 'Flight Challenge — RoboLab N9 club activity.',
    'აეროდინამიკის საინჟინრო ექსპერიმენტი და ქართული ავიაციის ისტორიის გაცნობა.': 'An aerodynamics engineering experiment and an introduction to Georgian aviation history.',
    'საინჟინრო ექსპერიმენტი': 'Engineering Experiment',
    'დღეს ჩვენი კლუბის პატარა ინჟინრებმა თაბახის ფურცლებისგან ააწყვეს თვითმფრინავები და მიზანში მოხვედრა სცადეს.': 'Today our club’s young engineers built paper airplanes and tested their aim by trying to hit a target.',
    'თითოეულმა გუნდმა პრაქტიკული ცდების საშუალებით გამოსცადა ფიზიკისა და აეროდინამიკის ძირითადი კანონები. ბავშვები დააკვირდნენ, თუ როგორ ცვლის ფრენის ტრაექტორიას სამი ძირითადი ფაქტორი:': 'Through hands-on trials, each team explored fundamental laws of physics and aerodynamics. Students observed how three key factors change a plane’s flight path:',
    'ფრთის ფორმა:': 'Wing shape:',
    'რა გავლენას ახდენს ფრთის ფართობი და ფორმა ფრენის მანძილსა და ჰაერის წინააღმდეგობაზე.': 'How wing area and shape affect flight distance and air resistance.',
    'ცხვირის ფორმა და აეროდინამიკა:': 'Nose shape & aerodynamics:',
    'როგორ მოქმედებს თვითმფრინავის ცხვირის ფორმა და სიმძიმის ცენტრის განლაგება ფრენის მდგრადობაზე.': 'How the shape of the nose and the center of gravity affect flight stability.',
    'გაშვების ძალა და კუთხე:': 'Launch force & angle:',
    'როგორ განსაზღვრავს გაშვების ძალისა და კუთხის სწორად შერჩევა ფრენის მიმართულებასა და სიზუსტეს.': 'How choosing the right launch force and angle determines direction and accuracy.',
    'ექსპერიმენტის პროცესში ბავშვებმა არაერთხელ შეცვალეს კონსტრუქცია, გააანალიზეს წარუმატებელი ცდები და დაასკვნეს, რომ მიზნამდე მისაღწევად მხოლოდ ძალა საკმარისი არ არის — წარმატებას ზუსტი გათვლა და ფორმებთან ექსპერიმენტირება განაპირობებს.': 'During the experiment, students redesigned their planes multiple times, analyzed unsuccessful attempts, and concluded that strength alone isn’t enough to hit the target — success depends on careful calculation and experimenting with shape.',
    'ქართული ავიაციის ისტორია': 'Georgian Aviation History',
    'აქტივობის ფარგლებში მოსწავლეები გაეცნენ ცნობილ ქართველ ავიაკონსტრუქტორს,': 'As part of the activity, students learned about the renowned Georgian aircraft designer,',
    'ალექსანდრე ქართველს': 'Alexander Kartveli',
    '. მათ უყურეს მის შესახებ გადაღებულ დოკუმენტურ ფილმს და გაეცნენ მის ცხოვრებასა და ავიაციის განვითარებაში შეტანილ წვლილს.': '. They watched a documentary film about his life and his contributions to the development of aviation.',
    'მოსწავლეების მიერ აწყობილი ქაღალდის თვითმფრინავები': 'Paper airplanes built by students',
    'ქაღალდის თვითმფრინავების მოდელები': 'Paper Airplane Models',
    'ექსპერიმენტისთვის შექმნილი სხვადასხვა ფორმის ქაღალდის თვითმფრინავები.': 'Paper airplanes of different shapes crafted for the experiment.',
    'ფოტოს გადიდება: ქაღალდის თვითმფრინავების მოდელები': 'Enlarge photo: Paper Airplane Models',
    'მოსწავლეები უყურებენ დოკუმენტურ ფილმს ალექსანდრე ქართველის შესახებ': 'Students watching a documentary about Alexander Kartveli',
    'ალექსანდრე ქართველის გაცნობა': 'Discovering Alexander Kartveli',
    'მოსწავლეები ეცნობიან ცნობილ ქართველ ავიაკონსტრუქტორს, ალექსანდრე ქართველს.': 'Students learn about the famous Georgian aircraft designer, Alexander Kartveli.',
    'ფოტოს გადიდება: ალექსანდრე ქართველის გაცნობა': 'Enlarge photo: Discovering Alexander Kartveli',
    'კლუბის წევრები ერთად უყურებენ ავიაციის შესახებ დოკუმენტურ ფილმს': 'Club members watching a documentary about aviation together',
    'დოკუმენტური ფილმის ჩვენება კლუბის შეხვედრაზე.': 'Documentary screening during the club meeting.',
    'ფოტოს გადიდება: ქართული ავიაციის ისტორია': 'Enlarge photo: Georgian Aviation History',

    // --- თამაშების პორტალი (games.html) ---
    'თამაშები — RoboLab N9': 'Games — RoboLab N9',
    'RoboLab N9-ის საბავშვო, საგანმანათლებლო და ლოგიკური თამაშების პორტალი.': 'RoboLab N9 educational and logic games portal for children.',
    '🎮 RoboLab N9 სათამაშო პორტალი': '🎮 RoboLab N9 Games Portal',
    'ითამაშე, იფიქრე და აღმოაჩინე რობოტიკა!': 'Play, Think & Discover Robotics!',
    'აირჩიე შენი საყვარელი თამაში, დაეხმარე რობოტს დავალებების შესრულებაში და გახდი ნამდვილი პატარა ინჟინერი.': 'Choose your favorite game, help the robot complete missions, and become a young engineer.',
    'აირჩიე თამაში და დაიწყე თავგადასავალი': 'Pick a Game & Start Your Adventure',
    'ყოველი თამაში გასწავლის ლოგიკას, ყურადღებას და ალგორითმულ აზროვნებას მარტივად და სახალისოდ.': 'Every game teaches logic, focus, and algorithmic thinking in a simple and fun way.',
    '🧭 ნავიგაცია': '🧭 Navigation',
    'რობოტის ლაბირინთი': 'Robot Maze',
    'გაუძეხი მხიარულ რობოტს ფერად ლაბირინთში, აარიდე კედლებს და მიიყვანე ოქროს ვარსკვლავამდე!': 'Guide the friendly robot through a colorful maze, avoid walls, and reach the golden star!',
    'თამაშის დაწყება': 'Start Game',
    '🧩 ნაბიჯ-ნაბიჯ': '🧩 Step by Step',
    'დაალაგე ალგორითმი': 'Arrange the Algorithm',
    'დააწყვე ფერადი ბრძანებები სწორი თანმიმდევრობით და ასწავლე კომპიუტერს, რა გააკეთოს პირველად!': 'Put the colorful commands in the right order and teach the computer what to do first!',
    '💡 ტვინის ვარჯიში': '💡 Brain Training',
    'ლოგიკური თავსატეხები': 'Logic Puzzles',
    'ამოხსენი საინტერესო გამოცანები, დააკავშირე ფაზლები და იპოვე ყველაზე ჭკვიანური პასუხი!': 'Solve fun riddles, connect puzzles, and find the smartest answer!',
    '🔍 დეტექტივი': '🔍 Detective',
    'იპოვე შეცდომა': 'Find the Bug',
    'გახდი კოდის დეტექტივი! იპოვე დამალული შეცდომა და დაეხმარე რობოტს სწორად მუშაობაში.': 'Become a code detective! Find the hidden bug and help the robot work properly.',
    'გაქვთ იდეა ახალი თამაშისთვის?': 'Have an idea for a new game?',
    'გაგვიზიარეთ თქვენი მოსაზრება ან იხილეთ კლუბის პრაქტიკული პროექტები.': 'Share your idea with us or check out the club’s hands-on projects.',

    // --- რობოტის ლაბირინთი (maze.html + maze.js) ---
    'რობოტის ლაბირინთი — RoboLab N9': 'Robot Maze — RoboLab N9',
    'რობოტის ლაბირინთი — RoboLab N9-ის საგანმანათლებლო თამაში ბავშვებისთვის.': 'Robot Maze — RoboLab N9 educational game for kids.',
    '🤖 ინტერაქტიული თამაში': '🤖 Interactive Game',
    'შეადგინე მოძრაობის ბრძანებები, აარიდე რობოტი დაბრკოლებებს და მიიყვანე ოქროს ვარსკვლავამდე!': 'Build a sequence of movement commands, steer around obstacles, and guide the robot to the golden star!',
    '← თამაშების გვერდზე დაბრუნება': '← Back to Games',
    'რობოტის ლაბირინთის სათამაშო დაფა': 'Robot Maze game board',
    'ლაბირინთის ბადე': 'Maze grid',
    'მიმართულების ღილაკები': 'Direction buttons',
    'ტურების არჩევა': 'Select level',
    '1. აირჩიე მოძრაობის ბრძანებები': '1. Choose movement commands',
    '↑ წინ': '↑ Up',
    '↓ უკან': '↓ Down',
    '← მარცხნივ': '← Left',
    '→ მარჯვნივ': '→ Right',
    '2. შენი ბრძანებების რიგი': '2. Your command sequence',
    'ბრძანებები: 0': 'Commands: 0',
    'დააჭირე მიმართულების ღილაკებს ბრძანებების დასამატებლად.': 'Tap the direction buttons to add commands.',
    'გაშვება': 'Run',
    'გასუფთავება': 'Clear',
    'თავიდან დაწყება': 'Restart',
    'საწყისი უჯრა': 'Start tile',
    'დანიშნულების წერტილი': 'Goal tile',
    'დაბრკოლება': 'Obstacle',
    'დააჭირე წასაშლელად': 'Click to remove',
    'ხელახლა ცდა': 'Try Again',
    'შემდეგი ტური': 'Next Level',
    'თავიდან თამაში': 'Play Again',
    'თამაშების გვერდზე დაბრუნება': 'Back to Games',
    'პირველი ნაბიჯები': 'First Steps',
    'დაეხმარე რობოტს მარტივი გზით მივიდეს ოქროს ვარსკვლავამდე.': 'Help the robot take an easy path to reach the golden star.',
    'მოხვევა დაბრკოლებასთან': 'Turn Around the Wall',
    'შემოუარე ლურჯ კედლებს და იპოვე თავისუფალი გზა ზედა კუთხისკენ.': 'Go around the blue walls and find the open path to the top corner.',
    'ზიგზაგის გზა': 'Zigzag Path',
    'დაგეგმე მარშრუტი ზიგზაგით, რომ ყველა დაბრკოლებას გვერდი აუარო.': 'Plan a zigzag route to get past every obstacle.',
    'ლაბირინთის გასაღები': 'Key to the Maze',
    'ახლა უფრო დიდ ლაბირინთში ხარ! ყურადღებით დაითვალე ნაბიჯები.': 'Now you’re in a bigger maze! Count your steps carefully.',
    'ინჟინერის გამოცდა': 'Engineer’s Challenge',
    'ბოლო გამოწვევა! გაიკვლიე გზა რთულ ლაბირინთში და დაასრულე მისია.': 'Final challenge! Navigate the tricky maze and complete the mission.',
    'ჯერ დაამატე მოძრაობის ბრძანებები, შემდეგ კი დააჭირე „გაშვებას“.': 'First add movement commands, then press “Run”.',
    'უი! რობოტი ლაბირინთის საზღვარს გასცდა. შეცვალე ბრძანებები და სცადე თავიდან!': 'Oops! The robot went outside the maze. Change your commands and try again!',
    'უი! რობოტი დაბრკოლებას შეეჯახა. შეცვალე გზა და სცადე თავიდან!': 'Oops! The robot hit an obstacle. Change the path and try again!',
    'რობოტმა ყველა ბრძანება შეასრულა, მაგრამ ვარსკვლავამდე ჯერ არ მისულა. დაამატე ნაბიჯები!': 'The robot finished all commands, but hasn’t reached the star yet. Add more steps!',
    '🌟 შესანიშნავია! რობოტმა წარმატებით მიაღწია ვარსკვლავს!': '🌟 Awesome! The robot successfully reached the star!',
    '🎉 ყოჩაღ! შენ წარმატებით გაიარე ხუთივე ტური და გახდი ლაბირინთის ოსტატი!': '🎉 Well done! You beat all five levels and became a Maze Master!',

    // --- დაალაგე ალგორითმი (algorithm.html + algorithm.js) ---
    'დაალაგე ალგორითმი — RoboLab N9': 'Arrange the Algorithm — RoboLab N9',
    'დაალაგე ალგორითმი — RoboLab N9-ის საგანმანათლებლო თამაში ბავშვებისთვის.': 'Arrange the Algorithm — RoboLab N9 educational game for kids.',
    '🧩 ლოგიკა და თანმიმდევრობა': '🧩 Logic & Sequence',
    'გადააადგილე ფერადი ბარათები სწორი თანმიმდევრობით და შეადგინე გამართული ალგორითმი ყოველდღიური დავალებებისთვის!': 'Arrange the colorful cards in the right order to build working algorithms for everyday tasks!',
    'დაალაგე ალგორითმის სათამაშო დაფა': 'Arrange the Algorithm game board',
    'ალგორითმის ნაბიჯები': 'Algorithm steps',
    'გადაათრიე ბარათები მაუსით ან გამოიყენე ↑ / ↓ ისრები სწორი რიგის შესადგენად:': 'Drag and drop the cards or use the ↑ / ↓ arrows to put them in order:',
    'პასუხის შემოწმება': 'Check Answer',
    'ზემოთ გადატანა': 'Move up',
    'ქვემოთ გადატანა': 'Move down',
    'ყველა ტურის თავიდან გავლა': 'Replay All Levels',
    '🌟 ყოჩაღ! ალგორითმი სრულიად სწორია! ნაბიჯები იდეალურად დაალაგე.': '🌟 Great job! The algorithm is completely correct! You arranged every step perfectly.',
    '🎉 გილოცავ! შენ წარმატებით დაალაგე რვავე ალგორითმი და დაამარცხე ყველა ტური!': '🎉 Congratulations! You solved all eight algorithms and completed every level!',
    'კბილების გახეხვა': 'Brushing Teeth',
    'დაალაგე ნაბიჯები სწორი თანმიმდევრობით.': 'Arrange the steps in the correct order.',
    'დაალაგე ნაბიჯები სწორი თანმიმდევრობით, რომ კბილები სუფთად გაიხეხო.': 'Put the steps in the right order to brush your teeth properly.',
    'დაფიქრდი: ჯერ ჯაგრისი და პასტა გვჭირდება, ბოლოს კი პირის გამოვლება.': 'Think: first you need the brush and toothpaste, and rinsing comes last.',
    'აიღე კბილის ჯაგრისი': 'Pick up the toothbrush',
    'წაუსვი კბილის პასტა ჯაგრისზე': 'Put toothpaste on the brush',
    'გაიხეხე კბილები წრიული მოძრაობით': 'Brush teeth in circular motions',
    'გამოივლე პირი სუფთა წყლით': 'Rinse your mouth with clean water',
    'ყვავილის დარგვა': 'Planting a Flower',
    'დაეხმარე პატარა მებაღეს ლამაზი ყვავილის დარგვაში.': 'Help the young gardener plant a beautiful flower.',
    'ჯერ ქოთანი და მიწა მოამზადე, შემდეგ ჩადე თესლი და მორწყე.': 'Prepare the pot and soil first, then plant the seed and water it.',
    'აიღე ქოთანი და ჩაყარე მიწა': 'Take a pot and fill it with soil',
    'ჩადე ყვავილის თესლი მიწაში': 'Place the flower seed in the soil',
    'მორწყე თესლი წყლით': 'Water the seed',
    'დადგი ქოთანი მზიან ადგილას': 'Place the pot in a sunny spot',
    'სენდვიჩის მომზადება': 'Making a Sandwich',
    'მოამზადე გემრიელი სენდვიჩი სწორი ალგორითმით!': 'Make a tasty sandwich using the right algorithm!',
    'პირველ რიგში პური აიღე, შიგნით ინგრედიენტები მოათავსე და ბოლოს მეორე ნაჭერი დააფარე.': 'Start with the bread, add the fillings inside, and finish with the top slice.',
    'აიღე პურის ორი ნაჭერი': 'Take two slices of bread',
    'წაუსვი პურს კარაქი ან სოუსი': 'Spread butter or sauce on the bread',
    'დაადე ყველი და ბოსტნეული': 'Add cheese and vegetables',
    'დააფარე ზემოდან მეორე ნაჭერი პური': 'Place the second slice of bread on top',
    'სკოლისთვის მომზადება': 'Getting Ready for School',
    'დილაა! დაალაგე მოქმედებები ისე, რომ სკოლაში დროულად წახვიდე.': 'It’s morning! Order the steps so you get to school on time.',
    'ჯერ გაიღვიძე და ისაუზმე, შემდეგ ჩაალაგე ჩანთა და ჩაიცვი ფეხსაცმელი.': 'Wake up and have breakfast first, then pack your bag and put on your shoes.',
    'გაიღვიძე დილით და ჩაიცვი ტანსაცმელი': 'Wake up in the morning and get dressed',
    'ისაუზმე გემრიელად': 'Eat a healthy breakfast',
    'ჩაალაგე წიგნები და რვეულები ჩანთაში': 'Pack books and notebooks in your bag',
    'ჩაიცვი ფეხსაცმელი': 'Put on your shoes',
    'გაემართე სკოლისკენ': 'Head to school',
    'ლეგოს მოდელის აწყობა': 'Building a LEGO Model',
    'ააწყვე ფერადი ლეგოს მანქანა ნაბიჯ-ნაბიჯ.': 'Build a colorful LEGO car step by step.',
    'ყუთის გახსნისა და ინსტრუქციის ნახვის შემდეგ ჯერ ძირი ააწყვე, ბოლოს კი შეამოწმე.': 'After opening the box and reading the instructions, build the base first and check the model last.',
    'გახსენი ყუთი და დაალაგე დეტალები': 'Open the box and sort the pieces',
    'დაათვალიერე აწყობის ინსტრუქცია': 'Look at the building instructions',
    'ააწყვე მოდელის მყარი ძირი': 'Build the sturdy base of the model',
    'დაამაგრე ზედა ნაწილები და ბორბლები': 'Attach the upper pieces and wheels',
    'შეამოწმე აწყობილი მოდელი': 'Check the finished model',
    'რობოტის დახმარება დავალებაში': 'Helping a Robot Complete a Task',
    'დაეხმარე რობოტს გადაიტანოს ყუთი დანიშნულების ადგილას.': 'Help the robot carry a box to its destination.',
    'პროგრამის გაშვებამდე შეამოწმე ბატარეა და დაწერე ბრძანებები.': 'Check the battery and write the commands before running the program.',
    'შეამოწმე, აქვს თუ არა რობოტს ენერგია': 'Check if the robot has battery power',
    'დაწერე მოძრაობის ბრძანებები': 'Write the movement commands',
    'გაუშვი პროგრამა რობოტზე': 'Run the program on the robot',
    'რობოტი მივა და აიღებს ყუთს': 'The robot drives over and picks up the box',
    'მიიტანს ყუთს დანიშნულების ადგილას': 'It delivers the box to the destination',
    'ჩაის მომზადება': 'Making Tea',
    'დაალაგე 6 ნაბიჯი სწორად, რომ არომატული ჩაი მოამზადო.': 'Put all 6 steps in order to make a cup of warm tea.',
    'ჯერ წყალი ჩაასხი და აადუღე, შემდეგ ჩადე ჩაის პაკეტი ფინჯანში.': 'Pour and boil the water first, then put the tea bag in the cup.',
    'ჩაასხი სუფთა წყალი ჩაიდანში': 'Pour clean water into the kettle',
    'აადუღე წყალი': 'Boil the water',
    'ჩადე ჩაის პაკეტი ფინჯანში': 'Place a tea bag in the cup',
    'დაასხი ცხელი წყალი ფინჯანში': 'Pour hot water into the cup',
    'დაელოდე 2–3 წუთი დასაყენებლად': 'Wait 2–3 minutes for it to steep',
    'დაამატე ცოტა თაფლი ან ლიმონი': 'Add a little honey or lemon',
    'რობოტის აწყობა RoboLab-ში': 'Building a Robot in RoboLab',
    'ბოლო გამოცდა! შექმენი და გამოსცადე ნამდვილი მინი რობოტი.': 'Final challenge! Build and test a real mini robot.',
    'მექანიკური აწყობის შემდეგ შეაერთე სენსორები, ჩატვირთე კოდი და ბოლოს გატესტე.': 'After assembling the body, connect the sensors, upload the code, and test it last.',
    'მოამზადე სქემა და საჭირო დეტალები': 'Prepare the schematic and required parts',
    'ააწყვე რობოტის კორპუსი და ბორბლები': 'Assemble the robot’s body and wheels',
    'შეაერთე ძრავები და სენსორები': 'Connect the motors and sensors',
    'ჩატვირთე მართვის კოდი': 'Upload the control code',
    'ჩაატარე ტესტირება საცდელ ტრასაზე': 'Test it on the practice track',
    'გამოასწორე ხარვეზი და დაასრულე პროექტი': 'Fix any issue and finish the project'
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  }

  let currentLang = getSavedLang();

  function translateText(kaText, lang = currentLang) {
    if (lang !== 'en' || !kaText) return kaText;
    const trimmed = kaText.replace(/\s+/g, ' ').trim();
    if (!trimmed) return kaText;

    if (KA_TO_EN[trimmed]) return KA_TO_EN[trimmed];

    // Dynamic patterns (e.g., "ტური 1 / 5", "ბრძანებები: 3", "დასრულებული ტურები: 2 / 8")
    let m;
    if ((m = trimmed.match(/^ტური (\d+)( \/ (\d+))?$/))) {
      return m[2] ? `Level ${m[1]} / ${m[3]}` : `Level ${m[1]}`;
    }
    if ((m = trimmed.match(/^ბრძანებები: (\d+)$/))) {
      return `Commands: ${m[1]}`;
    }
    if ((m = trimmed.match(/^დასრულებული ტურები: (\d+) \/ (\d+)$/))) {
      return `Completed levels: ${m[1]} / ${m[2]}`;
    }
    if ((m = trimmed.match(/^🤔 თითქმის გამოგივიდა! სწორ ადგილზეა (\d+) ნაბიჯი (\d+)-დან\.$/))) {
      return `🤔 Almost there! ${m[1]} of ${m[2]} steps are in the right place.`;
    }
    if ((m = trimmed.match(/^მინიშნება: (.+)$/))) {
      return `Hint: ${KA_TO_EN[m[1]] || m[1]}`;
    }
    return kaText;
  }

  const origTextMap = new WeakMap();
  const origAttrMap = new WeakMap();
  let origTitle = null;
  let origMetaDesc = null;

  const TRANSLATABLE_ATTRS = [
    'alt',
    'aria-label',
    'title',
    'data-modal-tag',
    'data-modal-title',
    'data-modal-description',
    'data-modal-meta',
    'data-modal-alt'
  ];

  function translateDOM(lang) {
    document.documentElement.lang = lang;

    if (origTitle === null) origTitle = document.title;
    document.title = lang === 'en' ? translateText(origTitle, 'en') : origTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      if (origMetaDesc === null) origMetaDesc = metaDesc.getAttribute('content') || '';
      metaDesc.setAttribute('content', lang === 'en' ? translateText(origMetaDesc, 'en') : origMetaDesc);
    }

    // Text nodes
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        if (parent.closest('.lang-switcher')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      if (!raw || !raw.trim()) continue;
      if (!origTextMap.has(node)) {
        origTextMap.set(node, raw);
      }
      const orig = origTextMap.get(node);
      if (lang === 'ka') {
        node.nodeValue = orig;
      } else {
        const trimmed = orig.replace(/\s+/g, ' ').trim();
        const translated = translateText(trimmed, 'en');
        if (translated !== trimmed) {
          const leading = orig.match(/^\s*/)[0];
          const trailing = orig.match(/\s*$/)[0];
          node.nodeValue = `${leading}${translated}${trailing}`;
        }
      }
    }

    // Attributes
    const elements = document.querySelectorAll(
      TRANSLATABLE_ATTRS.map((a) => `[${a}]`).join(',')
    );
    elements.forEach((el) => {
      if (el.closest('.lang-switcher')) return;
      let saved = origAttrMap.get(el);
      if (!saved) {
        saved = {};
        origAttrMap.set(el, saved);
      }
      TRANSLATABLE_ATTRS.forEach((attr) => {
        if (!el.hasAttribute(attr)) return;
        if (!(attr in saved)) {
          saved[attr] = el.getAttribute(attr);
        }
        el.setAttribute(attr, lang === 'en' ? translateText(saved[attr], 'en') : saved[attr]);
      });
    });

    // Update switcher UI buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function injectLanguageSwitcher() {
    const headerInner = document.querySelector('.site-header .header-inner');
    if (!headerInner || headerInner.querySelector('.lang-switcher')) return;

    const switcher = document.createElement('div');
    switcher.className = 'lang-switcher';
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'ენის არჩევა / Language switcher');
    switcher.innerHTML = `
      <button type="button" class="lang-btn" data-lang="ka" aria-pressed="true">ქართული</button>
      <span class="lang-sep" aria-hidden="true">|</span>
      <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">English</button>
    `;

    switcher.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLang(btn.dataset.lang);
      });
    });

    const schoolLogo = headerInner.querySelector('.school-logo-link');
    if (schoolLogo) {
      headerInner.insertBefore(switcher, schoolLogo);
    } else {
      headerInner.appendChild(switcher);
    }
  }

  function setLang(lang) {
    const next = lang === 'en' ? 'en' : 'ka';
    currentLang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    translateDOM(next);
    window.dispatchEvent(new CustomEvent('robolab:langchange', { detail: { lang: next } }));
  }

  window.RoboLabI18n = {
    getLang: () => currentLang,
    setLang,
    t: (kaText) => translateText(kaText, currentLang),
    apply: () => translateDOM(currentLang)
  };

  function init() {
    injectLanguageSwitcher();
    translateDOM(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
