const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const DOMAIN = 'https://family-ties.online';

const T = {
	ru: {
		title: 'Семейные связи — кто кому кем приходится',
		desc: 'Семейные связи: нажмите на любого родственника и узнайте, кто кому кем приходится — шурин, деверь, золовка, сват. Онлайн и бесплатно.',
		keywords: 'Семейные связи, семейное древо, родословная, степень родства, родственные связи, кто кому кем приходится, названия родственников, калькулятор родственных связей, шурин, деверь, золовка, свояченица, свёкор, тесть, тёща, сват, невестка, зять',
		siteName: 'Семейные связи',
		locale: 'ru_RU',
		currency: 'RUB',
		browserReq: 'Требуется JavaScript и современный веб-браузер',
		noscript: 'Для интерактивного пересчёта связей нужен JavaScript — включите его, чтобы нажимать на карточки.\n      Ниже описаны сервис и основные названия родственников.',
		mainTitle: 'Семейные связи',
		subTitle: 'Нажмите на любую карточку — все родственники пересчитаются относительно выбранного человека',
		gen_m2: 'Поколение −2 • Бабушки и дедушки',
		gen_m1: 'Поколение −1 • Родители, дяди и тёти',
		gen_0: 'Поколение 0 • Муж и жена, братья и сёстры',
		gen_p1: 'Поколение +1 • Дети и племянники',
		gen_p2: 'Поколение +2 • Внуки',
		legendSelf: 'Выбранный человек (Я)',
		legendBlood: 'Кровная родня',
		legendInlaw: 'Свойственники (термины через брак)',
		legendDesc: 'Дальняя связь (описательная)',
		legendMarriage: 'Брак (муж и жена)',
		legendParentsChildren: 'Родители → Дети и братья/сёстры',
		featureList: [
			'Интерактивная схема семьи из 33 человек в пяти поколениях с расчётом родственных связей',
			'Автоматический расчёт родственных связей при выборе любого человека',
			'Названия родственников: шурин, деверь, золовка, свояченица, свёкор, тесть, тёща, сват, сватья, зять, невестка',
			'Поиск по названиям родственных связей и именам',
			'Интерфейс на русском, английском и испанском языках'
		],
		faq: [
			['Кто такой шурин?', 'Шурин — это брат жены. Сестра жены приходится свояченицей.'],
			['Кто такой деверь и кто такая золовка?', 'Деверь — это брат мужа, а золовка — сестра мужа.'],
			['Кто такие свёкор, свекровь, тесть и тёща?', 'Свёкор и свекровь — это отец и мать мужа. Тесть и тёща — отец и мать жены.'],
			['Кто такие сват и сватья?', 'Сват и сватья — это родители одного из супругов по отношению к родителям другого супруга: сват — отец, сватья — мать.'],
			['Кто такой зять и кто такая невестка?', 'Зять — это муж дочери, а также муж сестры. Невестка, или сноха, — жена сына, а также жена брата.'],
			['Кем приходятся двоюродные и троюродные братья и сёстры?', 'Двоюродные братья и сёстры — дети родных братьев и сестёр. Троюродные — дети двоюродных братьев и сестёр.'],
			['Как пользоваться интерактивным древом?', 'Нажмите на карточку любого из 33 родственников — он станет точкой отсчёта, и на остальных карточках появятся названия связей относительно него. Поиск помогает подсветить родственников по названию связи, например «шурин» или «сват», а кнопки RU, EN и ES переключают язык интерфейса.']
		]
	},
	en: {
		title: 'Family Ties — who is who in the family',
		desc: 'Family Ties: click any relative and see who is who — brother-in-law, sister-in-law, father-in-law, cousin and other kinship terms explained. Free and online.',
		keywords: 'family ties, family tree, kinship terms, kinship calculator, who is who in the family, relatives names, brother-in-law, sister-in-law, father-in-law, mother-in-law, son-in-law, daughter-in-law, cousin, uncle, aunt, nephew, niece, co-parent-in-law',
		siteName: 'Family Ties',
		locale: 'en_US',
		currency: 'USD',
		browserReq: 'JavaScript and a modern web browser are required',
		noscript: 'JavaScript is required for the interactive recalculation — enable it to click the cards.\n      The service and the main kinship terms are described below.',
		mainTitle: 'Family Ties',
		subTitle: 'Click any person card — all relatives will recalculate relative to the selected person',
		gen_m2: 'Generation −2 • Grandparents',
		gen_m1: 'Generation −1 • Parents, Aunts & Uncles',
		gen_0: 'Generation 0 • Husband & Wife, Siblings',
		gen_p1: 'Generation +1 • Children, Nieces & Nephews',
		gen_p2: 'Generation +2 • Grandchildren',
		legendSelf: 'Selected Person (Me)',
		legendBlood: 'Blood Relatives',
		legendInlaw: 'In-laws (Direct Marriage Terms)',
		legendDesc: 'Extended / Descriptive Connection',
		legendMarriage: 'Marriage (Husband & Wife)',
		legendParentsChildren: 'Parents → Children & Sibling Lines',
		featureList: [
			'Interactive family diagram of 33 people across five generations with automatic kinship calculation',
			'Automatic recalculation of kinship terms when any person is selected',
			'Kinship terms: brother-in-law, sister-in-law, father-in-law, mother-in-law, son-in-law, daughter-in-law, co-parent-in-law',
			'Search by kinship terms and names',
			'Interface in English, Russian and Spanish'
		],
		faq: [
			['What is a brother-in-law?', 'A brother-in-law is the brother of your wife (шурин) or of your husband (деверь). The sister of your wife is your sister-in-law (свояченица).'],
			['What are dever and zolovka?', 'Dever (деверь) is the brother of your husband, and zolovka (золовка) is the sister of your husband.'],
			['What are svekr, svekrov, test and teshcha?', 'Svekr (свёкор) and svekrov (свекровь) are the father and mother of a husband. Test (тесть) and teshcha (тёща) are the father and mother of a wife.'],
			['What are svat and svatya?', 'Svat (сват) and svatya (сватья) are the parents of one spouse in relation to the parents of the other spouse: svat is the father, svatya is the mother.'],
			['What are zyat and nevestka?', 'Zyat (зять) is the husband of a daughter, and also the husband of a sister. Nevestka, also known as snokha (сноха), is the wife of a son, and also the wife of a brother.'],
			['What are first and second cousins?', 'First cousins are the children of one\'s uncles and aunts. Second cousins are the children of one\'s first cousins.'],
			['How do I use the interactive family tree?', 'Click the card of any of the 33 relatives — that person becomes the point of reference, and every other card shows the kinship term relative to them. The search box highlights relatives by kinship term, for example “brother-in-law”, and the EN, RU and ES buttons switch the interface language.']
		]
	},
	es: {
		title: 'Lazos familiares — quién es quién en la familia',
		desc: 'Lazos familiares: pulse sobre cualquier familiar y descubra qué parentesco le une — cuñado, suegro, sobrino y más. Gratis y online.',
		keywords: 'lazos familiares, árbol genealógico, términos de parentesco, calculadora de parentesco, quién es quién en la familia, nombres de parientes, cuñado, cuñada, suegro, suegra, yerno, nuera, primo, tía, tío, sobrino, sobrina, consuegro',
		siteName: 'Lazos familiares',
		locale: 'es_ES',
		currency: 'EUR',
		browserReq: 'Se requiere JavaScript y un navegador moderno',
		noscript: 'Se necesita JavaScript para el recálculo interactivo — actívelo para pulsar las tarjetas.\n      El servicio y los principales términos de parentesco se describen abajo.',
		mainTitle: 'Lazos familiares',
		subTitle: 'Haga clic en cualquier tarjeta — los parientes se recalcularán automáticamente',
		gen_m2: 'Generación −2 • Abuelos',
		gen_m1: 'Generación −1 • Padres, Tíos',
		gen_0: 'Generación 0 • Marido y mujer, Hermanos',
		gen_p1: 'Generación +1 • Hijos, Sobrinos',
		gen_p2: 'Generación +2 • Nietos',
		legendSelf: 'Persona seleccionada (Yo)',
		legendBlood: 'Parientes consanguíneos',
		legendInlaw: 'Parientes políticos',
		legendDesc: 'Conexión extendida / descriptiva',
		legendMarriage: 'Matrimonio (marido y mujer)',
		legendParentsChildren: 'Padres → Hijos y hermanos',
		featureList: [
			'Esquema familiar interactivo de 33 personas en cinco generaciones con cálculo automático de parentescos',
			'Recalculación automática de los términos de parentesco al seleccionar cualquier persona',
			'Términos de parentesco: cuñado, cuñada, suegro, suegra, yerno, nuera, consuegro',
			'Búsqueda por términos de parentesco y nombres',
			'Interfaz en español, ruso e inglés'
		],
		faq: [
			['¿Qué es un cuñado?', 'Un cuñado es el hermano de tu esposa (шурин) o de tu marido (деверь). La hermana de tu esposa es tu cuñada (свояченица).'],
			['¿Qué son el consuegro y la consuegra?', 'El consuegro (сват) y la consuegra (сватья) son los padres de un cónyuge con respecto a los padres del otro cónyuge: el consuegro es el padre y la consuegra es la madre.'],
			['¿Qué son suegro, suegra, yerno y nuera?', 'El suegro y la suegra son el padre y la madre del cónyuge. El yerno (зять) es el esposo de la hija y también de la hermana; la nuera (невестка, сноха) es la esposa del hijo y también del hermano.'],
			['¿Qué son el primo hermano y el primo tercero?', 'Los primos hermanos son los hijos de los tíos o de las tías. Los primos terceros son los hijos de los primos hermanos.'],
			['¿Qué es un concuñado?', 'El concuñado (свояк) es el esposo de la cuñada: el marido de la hermana de tu esposa.'],
			['¿Qué son el tío político y la tía política?', 'El tío político es el esposo de la tía, y la tía política es la esposa del tío: parientes por afinidad y no por sangre.'],
			['¿Cómo se usa el árbol familiar interactivo?', 'Pulsa la tarjeta de cualquiera de los 33 parientes: esa persona se convierte en el punto de referencia y las demás tarjetas muestran el parentesco con ella. El buscador resalta parientes por término, por ejemplo «cuñado», y los botones ES, RU y EN cambian el idioma de la interfaz.']
		]
	}
};

const RU_NOSCRIPT = 'Для интерактивного пересчёта связей нужен JavaScript — включите его, чтобы нажимать на карточки.\n      Ниже описаны сервис и основные названия родственников.';

function jsonLd(lang, pageUrl) {
	const t = T[lang];
	const graph = [
		{
			'@type': 'WebSite',
			'@id': pageUrl + '#website',
			'url': pageUrl,
			'name': t.siteName,
			'description': t.desc,
			'inLanguage': lang
		},
		{
			'@type': 'WebApplication',
			'@id': pageUrl + '#webapp',
			'name': t.siteName,
			'url': pageUrl,
			'description': t.desc,
			'applicationCategory': 'EducationalApplication',
			'operatingSystem': 'Any',
			'browserRequirements': t.browserReq,
			'isAccessibleForFree': true,
			'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': t.currency},
			'inLanguage': lang,
			'isPartOf': {'@id': pageUrl + '#website'},
			'featureList': t.featureList
		},
		{
			'@type': 'FAQPage',
			'@id': pageUrl + '#faq',
			'inLanguage': lang,
			'isPartOf': {'@id': pageUrl + '#website'},
			'mainEntity': t.faq.map(([q, a]) => ({
				'@type': 'Question',
				'name': q,
				'acceptedAnswer': {'@type': 'Answer', 'text': a}
			}))
		}
	];
	return JSON.stringify({'@context': 'https://schema.org', '@graph': graph}, null, 2);
}

function replaceI18n(h, key, value) {
	return h.replace(
		new RegExp(`(data-i18n="${key}"[^>]*>)[^<]*(</)`,''),
		(_, pre, post) => pre + value + post
	);
}

function buildLegendHTML(t) {
	const dots = [
		['rel-self', t.legendSelf],
		['rel-blood', t.legendBlood],
		['rel-inlaw', t.legendInlaw],
		['rel-descriptive', t.legendDesc]
	];
	const lines = [
		['#e11d48', t.legendMarriage],
		['#475569', t.legendParentsChildren]
	];
	return dots.map(([cls, label]) =>
		`<span class="legend-item"><span class="dot ${cls}"></span>${label}</span>`
	).join('') + lines.map(([color, label]) =>
		`<span class="legend-item"><span class="line-sample" style="background:${color};"></span>${label}</span>`
	).join('');
}

function buildPage(src, lang, pageUrl, keepAllSections) {
	const t = T[lang];
	let h = src;

	h = h.replace('<html lang="ru">', `<html lang="${lang}">`);
	h = h.replace(/<title[^>]*>[\s\S]*?<\/title>/, `<title>${t.title}</title>`);

	const meta = (re, val) => { h = h.replace(re, `$1${val}$2`); };
	meta(/(<meta name="description" content=")[^"]*(")/, t.desc);
	meta(/(<meta name="keywords" content=")[^"]*(")/, t.keywords);
	meta(/(<meta property="og:site_name" content=")[^"]*(")/, t.siteName);
	meta(/(<meta property="og:locale" content=")[^"]*(")/, t.locale);
	meta(/(<meta property="og:title" content=")[^"]*(")/, t.title);
	meta(/(<meta property="og:description" content=")[^"]*(")/, t.desc);
	meta(/(<meta property="og:image:alt" content=")[^"]*(")/, t.title);
	meta(/(<meta name="twitter:title" content=")[^"]*(")/, t.title);
	meta(/(<meta name="twitter:description" content=")[^"]*(")/, t.desc);

	h = h.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${pageUrl}"`);

	h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,
		`<script type="application/ld+json">\n${jsonLd(lang, pageUrl)}\n</script>`);

	h = h.replace(RU_NOSCRIPT, t.noscript);

	['mainTitle','subTitle','gen_m2','gen_m1','gen_0','gen_p1','gen_p2'].forEach(k => {
		if (t[k]) h = replaceI18n(h, k, t[k]);
	});
	h = h.replace(/(<div[^>]*id="legendBox"[^>]*>)[\s\S]*?(<\/div>)/,
		(_, open, close) => open + buildLegendHTML(t) + close);

	if (!keepAllSections) {
		h = h.replace(/<section class="seo-section" id="seo-[a-z]+"[^>]*>[\s\S]*?<\/section>\s*/g, m => {
			const id = m.match(/id="seo-([a-z]+)"/)[1];
			if (id !== lang) return '';
			return m.replace(/ hidden(?=[ >])/, '');
		});
	}
	return h;
}

function copyAssets() {
	['style.css', 'script.js', 'sitemap.xml', 'robots.txt',
	 'favicon.svg', 'apple-touch-icon.png', 'og-image.png'].forEach(f => {
		fs.copyFileSync(path.join(ROOT, f), path.join(DIST, f));
	});
}

fs.rmSync(DIST, {recursive: true, force: true});
fs.mkdirSync(DIST, {recursive: true});
['ru', 'en', 'es'].forEach(l => fs.mkdirSync(path.join(DIST, l), {recursive: true}));

const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

fs.writeFileSync(path.join(DIST, 'index.html'), buildPage(src, 'ru', DOMAIN + '/ru/', true));
fs.writeFileSync(path.join(DIST, 'ru', 'index.html'), buildPage(src, 'ru', DOMAIN + '/ru/', false));
fs.writeFileSync(path.join(DIST, 'en', 'index.html'), buildPage(src, 'en', DOMAIN + '/en/', false));
fs.writeFileSync(path.join(DIST, 'es', 'index.html'), buildPage(src, 'es', DOMAIN + '/es/', false));

copyAssets();
console.log('dist built: index.html, ru/, en/, es/');
