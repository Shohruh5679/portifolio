// Barcha taom nomlari va narxlar demo uchun. Ular maskanlarning rasmiy menyusi emas.
const demoMenus = {
  'terrassa': [
    {name:'Shivit oshi',detail:'Xorazmcha ko‘k lag‘mon',price:58000},
    {name:'Tuxum barak',detail:'Tuxumli xamir taomi',price:45000},
    {name:'Mol go‘shtli shashlik',detail:'Bir porsiya',price:68000},
    {name:'Ko‘k choy',detail:'Choynakda',price:18000}
  ],
  'mirza': [
    {name:'Shivit oshi',detail:'Milliy taom',price:52000},
    {name:'Qovoqli somsa',detail:'2 dona',price:28000},
    {name:'Mastava',detail:'Bir kosa',price:36000},
    {name:'Ko‘k choy',detail:'Choynakda',price:15000}
  ],
  'arxi': [
    {name:'Xorazmcha osh',detail:'Bir porsiya',price:55000},
    {name:'Shivit oshi',detail:'Milliy taom',price:58000},
    {name:'Qo‘y go‘shtli shashlik',detail:'Bir porsiya',price:72000},
    {name:'Limonli choy',detail:'Choynakda',price:23000}
  ],
  'khiva-moon': [
    {name:'Tuxum barak',detail:'Xorazmcha xamir taomi',price:47000},
    {name:'Xiva oshi',detail:'Bir porsiya',price:53000},
    {name:'Baliq kabob',detail:'Bir porsiya',price:74000},
    {name:'Ko‘k choy',detail:'Choynakda',price:16000}
  ],
  'sultan': [
    {name:'Mastava',detail:'Bir kosa',price:36000},
    {name:'Tuxum barak',detail:'Bir porsiya',price:46000},
    {name:'Shashlik assorti',detail:'Bir porsiya',price:79000},
    {name:'Ayran',detail:'Bir stakan',price:18000}
  ],
  'zarafshon': [
    {name:'Qovoqli sho‘rva',detail:'Bir kosa',price:38000},
    {name:'Shivit oshi',detail:'Milliy taom',price:56000},
    {name:'Dimlama',detail:'Bir porsiya',price:65000},
    {name:'Ko‘k choy',detail:'Choynakda',price:17000}
  ],
  'bir-gumbaz': [
    {name:'Somsa',detail:'2 dona',price:30000},
    {name:'Tuxum barak',detail:'Bir porsiya',price:45000},
    {name:'Ko‘k choy',detail:'Choynakda',price:15000},
    {name:'Limonli choy',detail:'Choynakda',price:22000}
  ],
  'ayvon': [
    {name:'Shivit oshi',detail:'Milliy taom',price:57000},
    {name:'Xorazmcha osh',detail:'Bir porsiya',price:54000},
    {name:'Sabzavotli salat',detail:'Bir porsiya',price:34000},
    {name:'Ko‘k choy',detail:'Choynakda',price:18000}
  ],
  'aim': [
    {name:'Amerikano',detail:'Bir finjon',price:24000},
    {name:'Kapuchino',detail:'Bir finjon',price:32000},
    {name:'Cheesecake',detail:'Bir bo‘lak',price:39000},
    {name:'Sendvich',detail:'Bir porsiya',price:42000}
  ],
  'real-pizza': [
    {name:'Margarita pitsa',detail:'O‘rtacha o‘lcham',price:85000},
    {name:'Pepperoni pitsa',detail:'O‘rtacha o‘lcham',price:99000},
    {name:'Kartoshka fri',detail:'Bir porsiya',price:32000},
    {name:'Limonad',detail:'Bir stakan',price:22000}
  ],
  'ata': [
    {name:'Gamburger',detail:'Bir dona',price:36000},
    {name:'Lavash',detail:'Bir dona',price:42000},
    {name:'Kartoshka fri',detail:'Bir porsiya',price:28000},
    {name:'Ayran',detail:'Bir stakan',price:16000}
  ],
  'tapas': [
    {name:'Shivit oshi',detail:'Milliy taom',price:59000},
    {name:'Tuxum barak',detail:'Bir porsiya',price:48000},
    {name:'Shashlik',detail:'Bir porsiya',price:69000},
    {name:'Ko‘k choy',detail:'Choynakda',price:19000}
  ]
};

// Har bir takrorlanmas taom 2×2 tasvir to‘plamining alohida qismiga bog‘langan.
const menuPhotoSheets = [
  ['Shivit oshi','Tuxum barak','Mol go‘shtli shashlik','Ko‘k choy'],
  ['Qovoqli somsa','Mastava','Xorazmcha osh','Qo‘y go‘shtli shashlik'],
  ['Limonli choy','Xiva oshi','Baliq kabob','Shashlik assorti'],
  ['Ayran','Qovoqli sho‘rva','Dimlama','Somsa'],
  ['Sabzavotli salat','Amerikano','Kapuchino','Cheesecake'],
  ['Sendvich','Margarita pitsa','Pepperoni pitsa','Kartoshka fri'],
  ['Limonad','Gamburger','Lavash','Shashlik']
];
const menuPhotos = Object.fromEntries(menuPhotoSheets.flatMap((names,sheet)=>names.map((name,tile)=>[name,{sheet:sheet+1,tile}])));
const venueCoverDish = {
  terrassa:'Shivit oshi',mirza:'Qovoqli somsa',arxi:'Xorazmcha osh',
  'khiva-moon':'Baliq kabob',sultan:'Qo‘y go‘shtli shashlik',
  zarafshon:'Dimlama','bir-gumbaz':'Ko‘k choy',ayvon:'Sabzavotli salat',
  aim:'Kapuchino','real-pizza':'Margarita pitsa',ata:'Gamburger',tapas:'Shashlik assorti'
};
