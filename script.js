const CARD_W=132,CARD_H=82,CANVAS_W=1980,CANVAS_H=770;
let currentLang='ru', centerPersonId='husband';
const PATH_LANG=(()=>{const m=location.pathname.match(/^\/(en|es|ru)(\/|$)/);return m?m[1]:'ru';})();
function switchSeoLang(lang){['ru','en','es'].forEach(l=>{const el=document.getElementById('seo-'+l);if(el)el.hidden=l!==lang;});}
const REL_CLASS={self:'rel-self',blood:'rel-blood',inlaw:'rel-inlaw',descriptive:'rel-descriptive'};
const i18n={
	ru:{pageTitle:'Семейные связи — кто кому кем приходится',metaDesc:'Семейные связи: нажмите на любого родственника и узнайте, кто кому кем приходится — шурин, деверь, золовка, сват. Онлайн и бесплатно.',mainTitle:'Семейные связи',
		subTitle:'Нажмите на любую карточку — все родственники пересчитаются относительно выбранного человека',
		searchPlaceholder:'Поиск (шурин, сват, зять)...',
		gen_m2:'Поколение −2 • Бабушки и дедушки',gen_m1:'Поколение −1 • Родители, дяди и тёти',
		gen_0:'Поколение 0 • Муж и жена, братья и сёстры',gen_p1:'Поколение +1 • Дети и племянники',gen_p2:'Поколение +2 • Внуки',
		legendSelf:'Выбранный человек (Я)',legendBlood:'Кровная родня',legendInlaw:'Свойственники (термины через брак)',
		legendDesc:'Дальняя связь (описательная)',legendMarriage:'Брак (муж и жена)',legendParentsChildren:'Родители → Дети и братья/сёстры',
		originLabel:'Точка отсчёта:',originHint:'Кликните на любую карточку, чтобы сделать её центром.',
		detailHeader:n=>`Связи относительно <span style="color:#b45309;">${n}</span>:`,
		detailStats:(b,i,d)=>`Кровная родня: <b>${b}</b> • Свойственники: <b>${i}</b> • Дальние: <b>${d}</b>`,selfBadge:'ЭТО ВЫ'},
	en:{pageTitle:'Family Ties & Kinship Calculator',metaDesc:'Family ties: click any relative to see who is who — brother-in-law, uncle, cousin and other kinship terms explained. Free, online, no sign-up.',mainTitle:'Family Ties',
		subTitle:'Click any person card — all relatives will recalculate relative to the selected person',
		searchPlaceholder:'Search (brother-in-law, uncle, cousin)...',
		gen_m2:'Generation −2 • Grandparents',gen_m1:'Generation −1 • Parents, Aunts & Uncles',
		gen_0:'Generation 0 • Husband & Wife, Siblings',gen_p1:'Generation +1 • Children, Nieces & Nephews',gen_p2:'Generation +2 • Grandchildren',
		legendSelf:'Selected Person (Me)',legendBlood:'Blood Relatives',legendInlaw:'In-laws (Direct Marriage Terms)',
		legendDesc:'Extended / Descriptive Connection',legendMarriage:'Marriage (Husband & Wife)',legendParentsChildren:'Parents → Children & Sibling Lines',
		originLabel:'Point of Reference:',originHint:'Click any card to make it the centre and recalculate.',
		detailHeader:n=>`Kinship terms relative to <span style="color:#b45309;">${n}</span>:`,
		detailStats:(b,i,d)=>`Blood: <b>${b}</b> • In-laws: <b>${i}</b> • Extended: <b>${d}</b>`,selfBadge:'THIS IS YOU'},
	es:{pageTitle:'Lazos familiares y calculadora de parentesco',metaDesc:'Lazos familiares: pulse sobre cualquier familiar y descubra qué parentesco le une — cuñado, suegro, sobrino y más. Gratis y online.',mainTitle:'Lazos familiares',
		subTitle:'Haga clic en cualquier tarjeta — los parientes se recalcularán automáticamente',
		searchPlaceholder:'Buscar (cuñado, suegro, sobrino)...',
		gen_m2:'Generación −2 • Abuelos',gen_m1:'Generación −1 • Padres, Tíos',
		gen_0:'Generación 0 • Marido y mujer, Hermanos',gen_p1:'Generación +1 • Hijos, Sobrinos',gen_p2:'Generación +2 • Nietos',
		legendSelf:'Persona seleccionada (Yo)',legendBlood:'Parientes consanguíneos',legendInlaw:'Parientes políticos',
		legendDesc:'Conexión extendida / descriptiva',legendMarriage:'Matrimonio (marido y mujer)',legendParentsChildren:'Padres → Hijos y hermanos',
		originLabel:'Punto de referencia:',originHint:'Haga clic en cualquier tarjeta para recalcular los parentescos.',
		detailHeader:n=>`Parentescos relativos a <span style="color:#b45309;">${n}</span>:`,
		detailStats:(b,i,d)=>`Consanguíneos: <b>${b}</b> • Políticos: <b>${i}</b> • Extendidos: <b>${d}</b>`,selfBadge:'ERES TÚ'},
};
const peopleFull=[
	{id:'h_g_uncle',name:{ru:'Николай',en:'Nikolay',es:'Nikolái'},   gender:'male',  x:110, y:36,  baseDesc:{ru:'Брат деда Петра',          en:"Brother of Grandpa Pyotr",        es:'Hermano del abuelo Pyotr'}},
	{id:'h_gf',     name:{ru:'Пётр',   en:'Pyotr',  es:'Pedro'},     gender:'male',  x:340, y:36,  baseDesc:{ru:'Дед Алексея',               en:"Alexey's Grandfather",            es:'Abuelo de Alexéi'}},
	{id:'h_gm',     name:{ru:'Мария',  en:'Maria',  es:'María'},     gender:'female',x:496, y:36,  baseDesc:{ru:'Бабушка Алексея',           en:"Alexey's Grandmother",            es:'Abuela de Alexéi'}},
	{id:'w_gf',     name:{ru:'Василий',en:'Vasily', es:'Basilio'},   gender:'male',  x:1320,y:36,  baseDesc:{ru:'Дед Елены',                 en:"Elena's Grandfather",             es:'Abuelo de Elena'}},
	{id:'w_gm',     name:{ru:'Анна',   en:'Anna',   es:'Ana'},       gender:'female',x:1476,y:36,  baseDesc:{ru:'Бабушка Елены',             en:"Elena's Grandmother",             es:'Abuela de Elena'}},
	{id:'h_aunt_inlaw',name:{ru:'Светлана',en:'Svetlana',es:'Svetlana'},gender:'female',x:60,  y:186,baseDesc:{ru:'Жена дяди Виктора',        en:'Wife of Uncle Viktor',            es:'Esposa del tío Víktor'}},
	{id:'h_uncle',  name:{ru:'Виктор', en:'Viktor', es:'Víktor'},    gender:'male',  x:216, y:186,baseDesc:{ru:'Брат отца Алексея',          en:"Brother of Alexey's Father",      es:'Hermano del padre de Alexéi'}},
	{id:'h_f',      name:{ru:'Сергей', en:'Sergey', es:'Serguéi'},   gender:'male',  x:490, y:186,baseDesc:{ru:'Отец Алексея',               en:"Alexey's Father",                 es:'Padre de Alexéi'}},
	{id:'h_m',      name:{ru:'Ольга',  en:'Olga',   es:'Olga'},      gender:'female',x:646, y:186,baseDesc:{ru:'Мать Алексея',               en:"Alexey's Mother",                 es:'Madre de Alexéi'}},
	{id:'w_f',      name:{ru:'Владимир',en:'Vladimir',es:'Vladímir'},gender:'male',  x:1180,y:186,baseDesc:{ru:'Отец Елены',                 en:"Elena's Father",                  es:'Padre de Elena'}},
	{id:'w_m',      name:{ru:'Татьяна',en:'Tatiana',es:'Tatiana'},   gender:'female',x:1336,y:186,baseDesc:{ru:'Мать Елены',                 en:"Elena's Mother",                  es:'Madre de Elena'}},
	{id:'w_aunt',   name:{ru:'Наталья',en:'Natalia',es:'Natalia'},   gender:'female',x:1680,y:186,baseDesc:{ru:'Сестра матери Елены',        en:"Sister of Elena's Mother",        es:'Hermana de la madre de Elena'}},
	{id:'h_cousin_w',name:{ru:'Юлия', en:'Yulia',  es:'Julia'},     gender:'female',x:24,  y:342,baseDesc:{ru:'Жена кузена Артёма',         en:'Wife of Cousin Artyom',           es:'Esposa del primo Artyom'}},
	{id:'h_cousin', name:{ru:'Артём',  en:'Artyom', es:'Artyom'},    gender:'male',  x:170, y:342,baseDesc:{ru:'Сын дяди Виктора',           en:'Son of Uncle Viktor',             es:'Hijo del tío Víktor'}},
	{id:'h_bro_w',  name:{ru:'Ирина',  en:'Irina',  es:'Irina'},     gender:'female',x:326, y:342,baseDesc:{ru:'Жена брата Дмитрия',         en:'Wife of Brother Dmitry',          es:'Esposa del hermano Dmitri'}},
	{id:'h_bro',    name:{ru:'Дмитрий',en:'Dmitry', es:'Dmitri'},    gender:'male',  x:472, y:342,baseDesc:{ru:'Брат Алексея',               en:"Alexey's Brother",                es:'Hermano de Alexéi'}},
	{id:'h_sis_h',  name:{ru:'Максим', en:'Maxim',  es:'Maxim'},     gender:'male',  x:622, y:342,baseDesc:{ru:'Муж сестры Ангелины',        en:'Husband of Sister Angelina',      es:'Esposo de la hermana Angélica'}},
	{id:'h_sis',    name:{ru:'Ангелина',en:'Angelina',es:'Angélica'},gender:'female',x:768, y:342,baseDesc:{ru:'Сестра Алексея',             en:"Alexey's Sister",                 es:'Hermana de Alexéi'}},
	{id:'husband',  name:{ru:'Алексей',en:'Alexey', es:'Alexéi'},    gender:'male',  x:924, y:342,baseDesc:{ru:'Глава семьи (муж)',          en:'Head of Family (Husband)',        es:'Cabeza de familia (esposo)'}},
	{id:'wife',     name:{ru:'Елена',  en:'Elena',  es:'Elena'},     gender:'female',x:1080,y:342,baseDesc:{ru:'Глава семьи (жена)',         en:'Head of Family (Wife)',           es:'Cabeza de familia (esposa)'}},
	{id:'w_sis',    name:{ru:'Екатерина',en:'Ekaterina',es:'Ekaterina'},gender:'female',x:1236,y:342,baseDesc:{ru:'Сестра Елены',           en:"Elena's Sister",                  es:'Hermana de Elena'}},
	{id:'w_sis_h',  name:{ru:'Роман',  en:'Roman',  es:'Román'},     gender:'male',  x:1382,y:342,baseDesc:{ru:'Муж сестры Екатерины',      en:'Husband of Sister Ekaterina',     es:'Esposo de la hermana Ekaterina'}},
	{id:'w_bro',    name:{ru:'Кирилл', en:'Kirill', es:'Kiril'},     gender:'male',  x:1532,y:342,baseDesc:{ru:'Брат Елены',                en:"Elena's Brother",                 es:'Hermano de Elena'}},
	{id:'w_bro_w',  name:{ru:'Марина', en:'Marina', es:'Marina'},    gender:'female',x:1678,y:342,baseDesc:{ru:'Жена брата Кирилла',        en:'Wife of Brother Kirill',          es:'Esposa del hermano Kiril'}},
	{id:'w_cousin', name:{ru:'Дарья',  en:'Daria',  es:'Daria'},     gender:'female',x:1824,y:342,baseDesc:{ru:'Дочь тёти Натальи',         en:'Daughter of Aunt Natalia',        es:'Hija de la tía Natalia'}},
	{id:'h_nephew', name:{ru:'Егор',   en:'Egor',   es:'Egor'},      gender:'male',  x:400, y:496,baseDesc:{ru:'Сын Дмитрия и Ирины',       en:'Son of Dmitry & Irina',           es:'Hijo de Dmitri e Irina'}},
	{id:'son_w',    name:{ru:'Алиса',  en:'Alisa',  es:'Alicia'},    gender:'female',x:760, y:496,baseDesc:{ru:'Жена сына Ивана',           en:'Wife of Son Ivan',                es:'Esposa del hijo Iván'}},
	{id:'son',      name:{ru:'Иван',   en:'Ivan',   es:'Iván'},      gender:'male',  x:916, y:496,baseDesc:{ru:'Сын Алексея и Елены',       en:'Son of Alexey & Elena',           es:'Hijo de Alexéi y Elena'}},
	{id:'daughter', name:{ru:'София',  en:'Sofia',  es:'Sofía'},     gender:'female',x:1088,y:496,baseDesc:{ru:'Дочь Алексея и Елены',      en:'Daughter of Alexey & Elena',      es:'Hija de Alexéi y Elena'}},
	{id:'daughter_h',name:{ru:'Павел', en:'Pavel',  es:'Pablo'},     gender:'male',  x:1244,y:496,baseDesc:{ru:'Муж дочери Софии',          en:'Husband of Daughter Sofia',       es:'Esposo de la hija Sofía'}},
	{id:'w_niece',  name:{ru:'Полина', en:'Polina', es:'Paulina'},   gender:'female',x:1460,y:496,baseDesc:{ru:'Дочь Екатерины и Романа',   en:'Daughter of Ekaterina & Roman',   es:'Hija de Ekaterina y Román'}},
	{id:'grandson', name:{ru:'Тимофей',en:'Timofey',es:'Timoteo'},   gender:'male',  x:838, y:648,baseDesc:{ru:'Сын Ивана и Алисы',         en:'Son of Ivan & Alisa',             es:'Hijo de Iván y Alicia'}},
	{id:'granddaughter',name:{ru:'Вера',en:'Vera',  es:'Vera'},      gender:'female',x:1166,y:648,baseDesc:{ru:'Дочь Софии и Павла',        en:'Daughter of Sofia & Pavel',       es:'Hija de Sofía y Pablo'}},
];
const peopleMap={};
peopleFull.forEach(p=>peopleMap[p.id]=p);

const marriages=[['h_gf','h_gm'],['w_gf','w_gm'],['h_aunt_inlaw','h_uncle'],['h_f','h_m'],['w_f','w_m'],
	['h_cousin_w','h_cousin'],['h_bro_w','h_bro'],['h_sis_h','h_sis'],['husband','wife'],
	['w_sis','w_sis_h'],['w_bro','w_bro_w'],['son_w','son'],['daughter','daughter_h']];

const familyBranches=[
	{parents:[],siblingsLineOnly:true,children:['h_g_uncle','h_gf'],busY:16},
	{parents:['h_gf','h_gm'],children:['h_uncle','h_f'],busY:148},
	{parents:['w_gf','w_gm'],children:['w_m','w_aunt'],busY:148},
	{parents:['h_aunt_inlaw','h_uncle'],children:['h_cousin'],busY:302},
	{parents:['h_f','h_m'],children:['h_bro','h_sis','husband'],busY:302},
	{parents:['w_f','w_m'],children:['wife','w_sis','w_bro'],busY:302},
	{parents:['w_aunt'],children:['w_cousin'],busY:302},
	{parents:['h_bro_w','h_bro'],children:['h_nephew'],busY:458},
	{parents:['husband','wife'],children:['son','daughter'],busY:458},
	{parents:['w_sis','w_sis_h'],children:['w_niece'],busY:458},
	{parents:['son_w','son'],children:['grandson'],busY:612},
	{parents:['daughter','daughter_h'],children:['granddaughter'],busY:612},
];

const edges=[];

function addMarriage(a, b) {
	edges.push({from: a, to: b, rel: 'spouse'});
	edges.push({from: b, to: a, rel: 'spouse'});
}

function addParentChild(p, c) {
	edges.push({from: p, to: c, rel: 'child'});
	edges.push({from: c, to: p, rel: 'parent'});
}

marriages.forEach(([a, b]) => addMarriage(a, b));
const VGG = 'v_ggf';
addParentChild(VGG, 'h_gf');
addParentChild(VGG, 'h_g_uncle');
familyBranches.forEach(br => {
	if (br.parents.length > 0) br.parents.forEach(p => br.children.forEach(c => addParentChild(p, c)));
});
const RELATION_TERMS={
	'parent':                        {male:{ru:'Отец',              en:'Father',                    es:'Padre'},              female:{ru:'Мать',                en:'Mother',                   es:'Madre'}},
	'child':                         {male:{ru:'Сын',               en:'Son',                       es:'Hijo'},               female:{ru:'Дочь',               en:'Daughter',                 es:'Hija'}},
	'sibling':                       {male:{ru:'Родной брат',       en:'Brother',                   es:'Hermano'},            female:{ru:'Родная сестра',       en:'Sister',                   es:'Hermana'}},
	'parent-parent':                 {male:{ru:'Дедушка',           en:'Grandfather',               es:'Abuelo'},             female:{ru:'Бабушка',            en:'Grandmother',              es:'Abuela'}},
	'child-child':                   {male:{ru:'Внук',              en:'Grandson',                  es:'Nieto'},              female:{ru:'Внучка',             en:'Granddaughter',            es:'Nieta'}},
	'parent-parent-parent':          {male:{ru:'Прадедушка',        en:'Great-grandfather',         es:'Bisabuelo'},          female:{ru:'Прабабушка',         en:'Great-grandmother',        es:'Bisabuela'}},
	'child-child-child':             {male:{ru:'Правнук',           en:'Great-grandson',            es:'Bisnieto'},           female:{ru:'Правнучка',          en:'Great-granddaughter',      es:'Bisnieta'}},
	'parent-parent-parent-parent':   {male:{ru:'Прапрадедушка',     en:'Great-great-grandfather',   es:'Tatarabuelo'},        female:{ru:'Прапрабабушка',       en:'Great-great-grandmother',  es:'Tatarabuela'}},
	'child-child-child-child':       {male:{ru:'Праправнук',        en:'Great-great-grandson',      es:'Tataranieto'},        female:{ru:'Праправнучка',        en:'Great-great-granddaughter',es:'Tataranieta'}},
	'parent-sibling':                {male:{ru:'Дядя',              en:'Uncle',                     es:'Tío'},                female:{ru:'Тётя',               en:'Aunt',                     es:'Tía'}},
	'sibling-child':                 {male:{ru:'Племянник',         en:'Nephew',                    es:'Sobrino'},            female:{ru:'Племянница',         en:'Niece',                    es:'Sobrina'}},
	'parent-sibling-child':          {male:{ru:'Двоюродный брат (кузен)',en:'First Cousin',          es:'Primo'},              female:{ru:'Двоюродная сестра (кузина)',en:'First Cousin',      es:'Prima'}},
	'parent-parent-sibling':         {male:{ru:'Двоюродный дедушка',en:'Great-uncle',               es:'Tío abuelo'},         female:{ru:'Двоюродная бабушка', en:'Great-aunt',               es:'Tía abuela'}},
	'sibling-child-child':           {male:{ru:'Внучатый племянник',en:'Grandnephew',               es:'Sobrino nieto'},      female:{ru:'Внучатая племянница',en:'Grandniece',               es:'Sobrina nieta'}},
	'parent-parent-sibling-child':   {male:{ru:'Двоюродный дядя',   en:'1st Cousin Once Removed',   es:'Primo segundo'},      female:{ru:'Двоюродная тётя',    en:'1st Cousin Once Removed',  es:'Prima segunda'}},
	'parent-sibling-child-child':    {male:{ru:'Двоюродный племянник',en:'1st Cousin Once Removed', es:'Sobrino segundo'},    female:{ru:'Двоюродная племянница',en:'1st Cousin Once Removed',es:'Sobrina segunda'}},
	'parent-parent-sibling-child-child':{male:{ru:'Троюродный брат',en:'Second Cousin',             es:'Primo tercero'},      female:{ru:'Троюродная сестра',  en:'Second Cousin',            es:'Prima tercera'}},
	'spouse':                        {male:{ru:'Муж',               en:'Husband',                   es:'Esposo'},             female:{ru:'Жена',              en:'Wife',                     es:'Esposa'}},
	'child-spouse':                  {male:{ru:'Зять',              en:'Son-in-law',                es:'Yerno'},              female:{ru:'Невестка / Сноха',   en:'Daughter-in-law',          es:'Nuera'}},
	'sibling-spouse':                {male:{ru:'Зять',              en:'Brother-in-law',            es:'Cuñado'},             female:{ru:'Невестка',           en:'Sister-in-law',            es:'Cuñada'}},
	'parent-sibling-spouse':         {male:{ru:'Дядя (муж тёти)',   en:'Uncle (by marriage)',       es:'Tío político'},       female:{ru:'Тётя (жена дяди)',   en:'Aunt (by marriage)',       es:'Tía política'}},
	'child-spouse-parent':           {male:{ru:'Сват',              en:'Co-parent-in-law',          es:'Consuegro'},          female:{ru:'Сватья',             en:'Co-parent-in-law',         es:'Consuegra'}},
};

function findPath(fromId, toId) {
	if (fromId === toId) return [];
	const visited = new Set([fromId]), queue = [[fromId, []]];
	while (queue.length) {
		const [cur, path] = queue.shift();
		for (const e of edges) {
			if (e.from !== cur || visited.has(e.to)) continue;
			const np = [...path, {rel: e.rel, to: e.to}];
			if (e.to === toId) return np;
			visited.add(e.to);
			queue.push([e.to, np]);
		}
	}
	return null;
}

function simplifySteps(path) {
	let collapsed = [];
	for (let i = 0; i < path.length; i++) {
		if (i + 1 < path.length && path[i].rel === 'parent' && path[i + 1].rel === 'child') {
			collapsed.push({rel: 'sibling', to: path[i + 1].to});
			i++;
		} else {
			collapsed.push({rel: path[i].rel, to: path[i].to});
		}
	}
	return collapsed;
}
function buildDescriptivePhrase(lang,steps,gB,gA){
	const rels=steps.map(s=>s.rel);
	const sig=rels.join('-');
	const spouseGender=rels[0]==='spouse'?peopleMap[steps[0].to].gender:null;
	if(lang==='ru'){
		const sw=spouseGender==='male'?'мужа':'жены';
		if(sig==='spouse-parent-parent')return gB==='male'?`Дед ${sw}`:`Бабушка ${sw}`;
		if(sig==='child-child-spouse')return gB==='male'?'Муж внучки':'Жена внука';
		if(sig==='spouse-child-child')return gB==='male'?`Внук ${sw}`:`Внучка ${sw}`;
		if(sig==='spouse-parent-sibling')return gB==='male'?`Дядя ${sw}`:`Тётя ${sw}`;
		if(sig==='spouse-sibling-child')return gB==='male'?`Племянник ${sw}`:`Племянница ${sw}`;
		if(sig==='parent-sibling-child-spouse')return gB==='male'?'Муж двоюродной сестры':'Жена двоюродного брата';
		if(sig==='spouse-parent-sibling-child')return gB==='male'?`Двоюродный брат ${sw}`:`Двоюродная сестра ${sw}`;
		if(sig==='parent-spouse-parent')return gB==='male'?'Дед (по некровной линии)':'Бабушка (по некровной линии)';
	}
	if(lang==='en'){
		const sw=spouseGender==='male'?"Husband's":"Wife's";
		if(sig==='spouse-parent-parent')return gB==='male'?`${sw} grandfather`:`${sw} grandmother`;
		if(sig==='child-child-spouse')return gB==='male'?'Granddaughter\'s husband':'Grandson\'s wife';
		if(sig==='spouse-child-child')return gB==='male'?`${sw} grandson`:`${sw} granddaughter`;
		if(sig==='spouse-parent-sibling')return gB==='male'?`${sw} uncle`:`${sw} aunt`;
		if(sig==='spouse-sibling-child')return gB==='male'?`${sw} nephew`:`${sw} niece`;
		if(sig==='parent-sibling-child-spouse')return gB==='male'?'Female cousin\'s husband':'Male cousin\'s wife';
		if(sig==='spouse-parent-sibling-child')return gB==='male'?`${sw} male cousin`:`${sw} female cousin`;
		if(sig==='parent-spouse-parent')return gB==='male'?'Grandfather (by marriage)':'Grandmother (by marriage)';
	}
	if(lang==='es'){
		const sw=spouseGender==='male'?'del marido':'de la esposa';
		if(sig==='spouse-parent-parent')return gB==='male'?`Abuelo ${sw}`:`Abuela ${sw}`;
		if(sig==='child-child-spouse')return gB==='male'?'Esposo de la nieta':'Esposa del nieto';
		if(sig==='spouse-child-child')return gB==='male'?`Nieto ${sw}`:`Nieta ${sw}`;
		if(sig==='spouse-parent-sibling')return gB==='male'?`Tío ${sw}`:`Tía ${sw}`;
		if(sig==='spouse-sibling-child')return gB==='male'?`Sobrino ${sw}`:`Sobrina ${sw}`;
		if(sig==='parent-sibling-child-spouse')return gB==='male'?'Esposo de la prima':'Esposa del primo';
		if(sig==='spouse-parent-sibling-child')return gB==='male'?`Primo ${sw}`:`Prima ${sw}`;
		if(sig==='parent-spouse-parent')return gB==='male'?'Abuelo político':'Abuela política';
	}
	const spouseIdx=rels.indexOf('spouse');
	if(spouseIdx!==-1){
		if(spouseIdx===rels.length-1&&spouseIdx>0){
			const leftSig=rels.slice(0,spouseIdx).join('-');
			const leftPerson=peopleMap[steps[spouseIdx-1].to];
			if(lang==='ru'){const g=toGenitiveRU(leftSig,leftPerson.gender);if(g)return`${gB==='male'?'Муж':'Жена'} ${g}`;}
			if(lang==='en'){const g=toGenitiveEN(leftSig,leftPerson.gender);if(g)return`${g} ${gB==='male'?'husband':'wife'}`;}
			if(lang==='es'){const g=toGenitiveES(leftSig,leftPerson.gender);if(g)return`${gB==='male'?'Esposo':'Esposa'} ${g}`;}
		}
		if(spouseIdx===0&&rels.length>1){
			const rightSig=rels.slice(1).join('-');
			if(lang==='ru'){const n=toNominativeRU(rightSig,gB);const sw=gA==='male'?'жены':'мужа';if(n)return`${n} ${sw}`;}
			if(lang==='en'){const n=toNominativeEN(rightSig,gB);const sw=gA==='male'?"wife's":"husband's";if(n)return`${n} of ${sw}`;}
			if(lang==='es'){const n=toNominativeES(rightSig,gB);const sw=gA==='male'?'de la esposa':'del marido';if(n)return`${n} ${sw}`;}
		}
		if(spouseIdx>0&&spouseIdx<rels.length-1){
			const leftSig=rels.slice(0,spouseIdx).join('-');
			const rightSig=rels.slice(spouseIdx+1).join('-');
			const leftPerson=peopleMap[steps[spouseIdx-1].to];
			const spouseGender=peopleMap[steps[spouseIdx].to].gender;
			if(lang==='ru'){const rn=toNominativeRU(rightSig,gB);const lg=toGenitiveRU(leftSig,leftPerson.gender);if(rn&&lg)return`${rn} ${spouseGender==='male'?'мужа':'жены'} ${lg}`;}
			if(lang==='en'){const rn=toNominativeEN(rightSig,gB);const lg=toGenitiveEN(leftSig,leftPerson.gender);if(rn&&lg)return`${rn} of ${lg} ${spouseGender==='male'?'husband':'wife'}`;}
			if(lang==='es'){const rn=toNominativeES(rightSig,gB);const lg=toGenitiveES(leftSig,leftPerson.gender);if(rn&&lg)return`${rn} ${spouseGender==='male'?'del marido':'de la esposa'} ${lg}`;}
		}
	}
	const lastStep=steps[steps.length-1];
	const prevPerson=peopleMap[steps[steps.length-2].to];
	if(lang==='ru'){
		const lw={spouse:gB==='male'?'Муж':'Жена',child:gB==='male'?'Сын':'Дочь',parent:gB==='male'?'Отец':'Мать',sibling:gB==='male'?'Брат':'Сестра'}[lastStep.rel]||lastStep.rel;
		return`${lw} (${prevPerson.name.ru})`;
	}
	if(lang==='en'){
		const lw={spouse:gB==='male'?'Husband':'Wife',child:gB==='male'?'Son':'Daughter',parent:gB==='male'?'Father':'Mother',sibling:gB==='male'?'Brother':'Sister'}[lastStep.rel]||lastStep.rel;
		return`${lw} (${prevPerson.name.en})`;
	}
	if(lang==='es'){
		const lw={spouse:gB==='male'?'Esposo':'Esposa',child:gB==='male'?'Hijo':'Hija',parent:gB==='male'?'Padre':'Madre',sibling:gB==='male'?'Hermano':'Hermana'}[lastStep.rel]||lastStep.rel;
		return`${lw} (${prevPerson.name.es})`;
	}
	return`${lastStep.rel} (${prevPerson.name.ru})`;
}
function toNominativeRU(sig,g){
	return({parent:{male:'Отец',female:'Мать'},child:{male:'Сын',female:'Дочь'},sibling:{male:'Брат',female:'Сестра'},'parent-parent':{male:'Дед',female:'Бабушка'},'child-child':{male:'Внук',female:'Внучка'},'parent-sibling':{male:'Дядя',female:'Тётя'},'sibling-child':{male:'Племянник',female:'Племянница'},'parent-sibling-child':{male:'Двоюродный брат',female:'Двоюродная сестра'},'parent-parent-sibling':{male:'Двоюродный дед',female:'Двоюродная бабушка'}}[sig]||{})[g];
}
function toGenitiveRU(sig,g){
	return({parent:{male:'отца',female:'матери'},child:{male:'сына',female:'дочери'},sibling:{male:'брата',female:'сестры'},'parent-parent':{male:'деда',female:'бабушки'},'child-child':{male:'внука',female:'внучки'},'parent-sibling':{male:'дяди',female:'тёти'},'sibling-child':{male:'племянника',female:'племянницы'},'parent-sibling-child':{male:'двоюродного брата',female:'двоюродной сестры'},'parent-parent-sibling':{male:'двоюродного деда',female:'двоюродной бабушки'}}[sig]||{})[g];
}
function toNominativeEN(sig,g){
	return({parent:{male:'Father',female:'Mother'},child:{male:'Son',female:'Daughter'},sibling:{male:'Brother',female:'Sister'},'parent-parent':{male:'Grandfather',female:'Grandmother'},'child-child':{male:'Grandson',female:'Granddaughter'},'parent-sibling':{male:'Uncle',female:'Aunt'},'sibling-child':{male:'Nephew',female:'Niece'},'parent-sibling-child':{male:'Cousin',female:'Cousin'},'parent-parent-sibling':{male:'Great-uncle',female:'Great-aunt'}}[sig]||{})[g];
}
function toGenitiveEN(sig,g){
	return({parent:{male:"father's",female:"mother's"},child:{male:"son's",female:"daughter's"},sibling:{male:"brother's",female:"sister's"},'parent-parent':{male:"grandfather's",female:"grandmother's"},'child-child':{male:"grandson's",female:"granddaughter's"},'parent-sibling':{male:"uncle's",female:"aunt's"},'sibling-child':{male:"nephew's",female:"niece's"},'parent-sibling-child':{male:"cousin's",female:"cousin's"},'parent-parent-sibling':{male:"great-uncle's",female:"great-aunt's"}}[sig]||{})[g];
}
function toNominativeES(sig,g){
	return({parent:{male:'Padre',female:'Madre'},child:{male:'Hijo',female:'Hija'},sibling:{male:'Hermano',female:'Hermana'},'parent-parent':{male:'Abuelo',female:'Abuela'},'child-child':{male:'Nieto',female:'Nieta'},'parent-sibling':{male:'Tío',female:'Tía'},'sibling-child':{male:'Sobrino',female:'Sobrina'},'parent-sibling-child':{male:'Primo',female:'Prima'},'parent-parent-sibling':{male:'Tío abuelo',female:'Tía abuela'}}[sig]||{})[g];
}
function toGenitiveES(sig,g){
	return({parent:{male:'del padre',female:'de la madre'},child:{male:'del hijo',female:'de la hija'},sibling:{male:'del hermano',female:'de la hermana'},'parent-parent':{male:'del abuelo',female:'de la abuela'},'child-child':{male:'del nieto',female:'de la nieta'},'parent-sibling':{male:'del tío',female:'de la tía'},'sibling-child':{male:'del sobrino',female:'de la sobrina'},'parent-sibling-child':{male:'del primo',female:'de la prima'},'parent-parent-sibling':{male:'del tío abuelo',female:'de la tía abuela'}}[sig]||{})[g];
}
function getRelation(fromId,toId,lang){
	if(fromId===toId)return{term:i18n[lang].selfBadge,cls:REL_CLASS.self};
	const rawPath=findPath(fromId,toId);
	if(!rawPath)return{term:'?',cls:REL_CLASS.descriptive};
	const steps=simplifySteps(rawPath);
	const rels=steps.map(s=>s.rel),sig=rels.join('-');
	const gB=peopleMap[toId].gender,gA=peopleMap[fromId].gender;
	const DUAL={
		'spouse-parent':{
			'male-male':{ru:'Тесть',en:'Father-in-law',es:'Suegro'},
			'male-female':{ru:'Тёща',en:'Mother-in-law',es:'Suegra'},
			'female-male':{ru:'Свёкор',en:'Father-in-law',es:'Suegro'},
			'female-female':{ru:'Свекровь',en:'Mother-in-law',es:'Suegra'},
		},
		'spouse-sibling':{
			'male-male':{ru:'Шурин',en:'Brother-in-law',es:'Cuñado'},
			'male-female':{ru:'Свояченица',en:'Sister-in-law',es:'Cuñada'},
			'female-male':{ru:'Деверь',en:'Brother-in-law',es:'Cuñado'},
			'female-female':{ru:'Золовка',en:'Sister-in-law',es:'Cuñada'},
		},
		'spouse-sibling-spouse':{
			'male-male':{ru:'Свояк',en:'Co-brother-in-law',es:'Concuñado'},
			'male-female':{ru:'Невестка (жена шурина)',en:'Sister-in-law (wife of wife\'s brother)',es:'Cuñada (esposa del hermano de la esposa)'},
			'female-female':{ru:'Невестка (ятровь)',en:'Sister-in-law (wife of husband\'s brother)',es:'Cuñada (esposa del hermano del marido)'},
			'female-male':{ru:'Зять (муж золовки)',en:'Brother-in-law (husband of husband\'s sister)',es:'Cuñado (esposo de la hermana del marido)'},
		},
	};
	if(DUAL[sig]){return{term:DUAL[sig][gA+'-'+gB]?.[lang]??sig,cls:REL_CLASS.inlaw};}
	if(RELATION_TERMS[sig]){
		const term=RELATION_TERMS[sig][gB]?.[lang]??'?';
		return{term,cls:rels.some(r=>r==='spouse')?REL_CLASS.inlaw:REL_CLASS.blood};
	}
	return{term:buildDescriptivePhrase(lang,steps,gB,gA),cls:REL_CLASS.descriptive};
}

function svgEl(tag, attrs) {
	const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
	for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
	return el;
}

function drawSvgConnections() {
	const svg = document.getElementById('svgLines');
	svg.innerHTML = `
    <defs>
      <marker id="arrowChild" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569" />
      </marker>
    </defs>
  `;
	const cx = id => peopleMap[id].x + CARD_W / 2;

	marriages.forEach(([idA, idB]) => {
		const a = peopleMap[idA];
		const b = peopleMap[idB];
		if (!a || !b) return;
		const left = a.x < b.x ? a : b;
		const right = a.x < b.x ? b : a;
		const x1 = left.x + CARD_W;
		const x2 = right.x + 10;
		const y = left.y + CARD_H / 2;

		svg.appendChild(svgEl('line', {
			x1: x1, y1: y, x2: x2, y2: y,
			stroke: '#e11d48',
			'stroke-width': '2'
		}))
	});

	familyBranches.forEach(br => {
		const busY = br.busY;
		const childPoints = br.children.filter(id => peopleMap[id]).map(cid => {
			const c = peopleMap[cid];
			return { x: cx(cid), y: c.y };
		});
		const vp = br.parents.filter(id => peopleMap[id]);
		let dropX = null;

		if (vp.length === 2) {
			const p1 = peopleMap[vp[0]];
			const p2 = peopleMap[vp[1]];
			const left = p1.x < p2.x ? p1 : p2;
			const right = p1.x < p2.x ? p2 : p1;
			dropX = (left.x + CARD_W + right.x) / 2;
			const startY = left.y + CARD_H / 2;
			svg.appendChild(svgEl('line', {
				x1: dropX, y1: startY, x2: dropX, y2: busY,
				stroke: '#475569', 'stroke-width': '1.5'
			}));
			svg.appendChild(svgEl('circle', {cx: dropX, cy: startY, r: '4', fill: '#e11d48'}));
		} else if (vp.length === 1) {
			const p1 = peopleMap[vp[0]];
			dropX = cx(vp[0]);
			svg.appendChild(svgEl('line', {
				x1: dropX, y1: p1.y + CARD_H, x2: dropX, y2: busY,
				stroke: '#475569', 'stroke-width': '1.5'
			}));
		}

		const allXs = childPoints.map(pt => pt.x);
		if (dropX !== null) allXs.push(dropX);
		if (allXs.length) {
			const minX = Math.min(...allXs);
			const maxX = Math.max(...allXs);
			if (maxX > minX) {
				const busAttrs = {
					x1: minX, y1: busY, x2: maxX, y2: busY,
					stroke: '#475569', 'stroke-width': '1.5'
				};
				if (br.siblingsLineOnly) busAttrs['stroke-dasharray'] = '5,4';
				svg.appendChild(svgEl('line', busAttrs));
			}
		}

		childPoints.forEach(pt => {
			svg.appendChild(svgEl('line', {
				x1: pt.x, y1: busY, x2: pt.x, y2: pt.y - 3,
				stroke: '#475569', 'stroke-width': '1.5',
				'marker-end': 'url(#arrowChild)'
			}));
		});
	});
}

function applyTranslations(lang) {
	const t = i18n[lang];
	document.querySelectorAll('[data-i18n]').forEach(el => {
		const k = el.dataset.i18n;
		if (typeof t[k] === 'string') el.textContent = t[k];
	});
	document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
		const k = el.dataset.i18nPlaceholder;
		if (typeof t[k] === 'string') el.placeholder = t[k];
	});
	if (t.pageTitle) document.title = t.pageTitle;
}

function updateMeta(lang) {
	const t = i18n[lang];
	document.documentElement.lang = lang;
	const localeMap = {ru: 'ru_RU', en: 'en_US', es: 'es_ES'};
	const meta = (sel, value) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', value); };
	if (t.pageTitle) {
		meta('meta[property="og:title"]', t.pageTitle);
		meta('meta[name="twitter:title"]', t.pageTitle);
	}
	if (t.metaDesc) {
		meta('meta[name="description"]', t.metaDesc);
		meta('meta[property="og:description"]', t.metaDesc);
		meta('meta[name="twitter:description"]', t.metaDesc);
	}
	if (localeMap[lang]) meta('meta[property="og:locale"]', localeMap[lang]);
}

function setLang(lang) {
	currentLang = lang;
	switchSeoLang(lang);
	document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.id === 'lang_' + lang));
	applyTranslations(lang);
	updateMeta(lang);
	updateCardTexts();
	updateBanner();
	const newPath = '/' + lang + '/';
	if (location.pathname !== newPath) history.pushState({lang}, '', newPath);
}
window.addEventListener('popstate', () => {
	const m = location.pathname.match(/^\/(en|es|ru)(\/|$)/);
	setLang(m ? m[1] : 'ru');
});

function selectCenter(id) {
	centerPersonId = id;
	updateCardTexts();
	updateBanner();
}

function updateBanner() {
	const t = i18n[currentLang], person = peopleMap[centerPersonId];
	if (!person) return;
	const name = person.name[currentLang];
	document.getElementById('infoMain').innerHTML = `<div style="font-size:12px;color:#92400e;margin-top:4px;">${t.originHint}</div>`;
	let blood = 0, inlaw = 0, desc = 0;
	peopleFull.forEach(p => {
		if (p.id === centerPersonId) return;
		const {term, cls} = getRelation(centerPersonId, p.id, currentLang);
		if (cls === REL_CLASS.blood) blood++;
		else if (cls === REL_CLASS.inlaw) inlaw++;
		else if (cls === REL_CLASS.descriptive) desc++;
	});
	document.getElementById('detailBox').innerHTML =
		`<div>${t.originLabel} <strong>${name}</strong></div><div>${t.detailStats(blood, inlaw, desc)}</div>`;
	const lDots = [['rel-self', 'legendSelf'], ['rel-blood', 'legendBlood'], ['rel-inlaw', 'legendInlaw'], ['rel-descriptive', 'legendDesc']];
	const lLines = [['#e11d48', false, 'legendMarriage'], ['#475569', false, 'legendParentsChildren']];
	document.getElementById('legendBox').innerHTML =
		lDots.map(([cls, k]) => `<span class="legend-item"><span class="dot ${cls}"></span>${t[k]}</span>`).join('') +
		lLines.map(([c, d, k]) => `<span class="legend-item"><span class="line-sample" style="background:${d ? `repeating-linear-gradient(90deg,${c} 0,${c} 4px,transparent 4px,transparent 8px)` : c};"></span>${t[k]}</span>`).join('');
}

function buildCards() {
	const canvas = document.getElementById('treeCanvas');
	peopleFull.forEach(p => {
		const card = document.createElement('div');
		card.className = `person-card ${p.gender}`;
		card.id = 'card_' + p.id;
		card.style.left = p.x + 'px';
		card.style.top = p.y + 'px';
		card.onclick = () => selectCenter(p.id);
		card.innerHTML = `<div class="person-name" id="pname_${p.id}"></div><div class="person-role" id="prole_${p.id}"></div><div class="relation-badge" id="pbadge_${p.id}"></div>`;
		canvas.appendChild(card);
	});
}

function updateCardTexts() {
	peopleFull.forEach(p => {
		const nameEl = document.getElementById('pname_' + p.id);
		const roleEl = document.getElementById('prole_' + p.id);
		const badgeEl = document.getElementById('pbadge_' + p.id);
		const card = document.getElementById('card_' + p.id);
		if (!nameEl) return;
		nameEl.textContent = p.name[currentLang];
		roleEl.textContent = p.baseDesc[currentLang];
		const {term, cls} = getRelation(centerPersonId, p.id, currentLang);
		badgeEl.textContent = term;
		badgeEl.className = 'relation-badge ' + cls;
		card.classList.toggle('center-person', p.id === centerPersonId);
	});
}

function filterTerms() {
	const query = document.getElementById('searchInput').value.toLowerCase().trim();
	peopleFull.forEach(p => {
		const card = document.getElementById('card_' + p.id);
		if (!card) return;
		if (!query) {
			card.classList.remove('highlight-search');
			return;
		}
		const {term} = getRelation(centerPersonId, p.id, currentLang);
		const hit = Object.values(p.name).some(n => n.toLowerCase().includes(query))
			|| term.toLowerCase().includes(query)
			|| Object.values(p.baseDesc).some(d => d.toLowerCase().includes(query));
		card.classList.toggle('highlight-search', hit);
	});
}

drawSvgConnections();
buildCards();
setLang(PATH_LANG);
selectCenter('husband');