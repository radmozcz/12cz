// [název, podkategorie, dělení: kraj | dalnice | cr]
const K=[
['Restaurace a hospody',['Pizza','Česká hospoda','Burger','Steak','Čína a Asie','Italská kuchyně','Světová kuchyně','Polední menu'],'kraj'],
['Kavárny a cukrárny',['Kavárna','Cukrárna','Zmrzlina','Snídaně','Pekárna'],'kraj'],
['Na cestách',['D1','D2','D5','D8','D10','D11','Cestou k moři'],'dalnice'],
['Výlety',['Příroda','Hrady a zámky','Rozhledny','Koupání','Na kole','Když prší'],'kraj'],
['Ubytování',['Hotel','Penzion','Chata','Kemp','Se psem'],'kraj'],
['S dětmi',['Zoo a farmy','Hřiště','Herny','Muzea','Restaurace s koutkem'],'kraj'],
['Sport a pohyb',['Bazén','Fitko','Lezení','Bowling','Půjčovna kol','Lyžování'],'kraj'],
['Kultura a zábava',['Divadlo','Kino','Únikovka','Hudební klub','Letní akce'],'kraj'],
['Krása a relax',['Kadeřník','Barber','Masáže','Wellness','Kosmetika'],'kraj'],
['Obchůdky a trhy',['Řezník','Farmářské trhy','Vinotéka','Sekáč','Květinářství','Knihkupectví'],'kraj'],
['Se zvířaty',['Veterinář','Psí salon','Hotel pro psy','Kam se psem'],'kraj'],
['Opravy a řemesla',['Autoservis','Pneuservis','Instalatér','Elektrikář','Opravy telefonů','Opravy kol'],'kraj']];
K.forEach(x=>x[0]=x[0].replace(" a "," a\u00a0"));
const KR=['Praha','Celá ČR','Středočeský kraj','Jihočeský kraj','Plzeňský kraj','Karlovarský kraj','Ústecký kraj','Liberecký kraj','Královéhradecký kraj','Pardubický kraj','Kraj Vysočina','Jihomoravský kraj','Olomoucký kraj','Zlínský kraj','Moravskoslezský kraj'];
const P={'Pizza U Komína':'Těsto zraje dva dny a okraj křupe.','Pec na rohu':'Malý krám, velká pizza.','Tři bazalky':'Rajčata chutnají jako ze zahrady.','Těsto a oheň':'Peče se přímo před vámi.','Kulatá radost':'Děti tu dostanou vlastní vál.','U Moučné paní':'Tenká, lehká a vždycky horká.','Modrá pec':'Čtyři sýry a žádné šetření.','Na Schodech':'Kousek na ruku i po půlnoci.','Sedmý plátek':'Skvělá i bez masa.','Zlatá kůrka':'Okraj sníte jako první.','Za Vodou':'Zahrádka přímo u řeky.','Dvanáctá pec':'Poctivá pizza za rozumné peníze.'};
const L={
'0-0|Praha':{rows:Object.entries(P),nas:[0,3,6],cek:['Pizza Za Rohem','Pec a plamen','U Zeleného stolu']},
'0-0|Celá ČR':{rows:['Hanácká pec','Pizza U Komína','Ostrá salámová','Pec na rohu','Pod Ještědem','Tři bazalky','Jihočeská kůrka','Těsto a oheň','Pizza U Kašny','Kulatá radost','Valašský vál','U Moučné paní'].map(n=>[n,P[n]||'Místní na ni nedají dopustit.']),nas:[1,7],cek:['Slezský plátek']},
'3-0|Praha':{rows:[['Skalní vyhlídka','Západ slunce za to schodiště stojí.'],['Mlýnské údolí','Celou cestu podél potoka.'],['Lipová alej','Rovinka i pro kočárek.'],['Tichý rybník','Lavička, voda a klid.'],['Kamenný můstek','Nejhezčí na podzim.'],['Borový okruh','Voní tu jehličí.'],['Stará cihelna','Kousek divočiny u města.'],['Bílá stráň','Na jaře samá sasanka.'],['Hliněný vrch','Krátký kopec, velký výhled.'],['Luční stezka','Bosky a bez spěchu.'],['Vrbová tůň','Děti tu hledají žáby.'],['Dvanáct dubů','Stín i v největším vedru.']],nas:[1],cek:['Dlouhá mez']},
'1-0|Praha':{rows:[["Kávový roh", "Barista si pamatuje, co pijete."], ["Modrý hrnek", "Dort i pro ty, co dort nechtějí."], ["U Tří zrnek", "Praží si sami a voní to až ven."], ["Dvorek", "Klid pár kroků od tramvaje."], ["Bez spěchu", "Nikdo vás nevyhání."], ["Pára", "Nejlepší flat white cestou do práce."], ["Na Lávce", "Výhled na vodu zdarma."], ["Kocour v okně", "Kocour je skutečný."], ["Starý mlýnek", "Křesla, ze kterých se nechce."], ["Ranní pták", "Otevřeno, když ostatní spí."], ["Sladká tečka", "Větrník velký jako dlaň."], ["Polední káva", "Malá, levná, poctivá."]],nas:[2],cek:['Zelená konvice']}};
const uloz=(k,v)=>{try{localStorage.setItem('n12_'+k,JSON.stringify(v))}catch{}};
const nacti=(k,v)=>{try{return JSON.parse(localStorage.getItem('n12_'+k))??v}catch{return v}};
const TEXTY={h1a:'Co je NEJ,',h1b:'víte vy.',lead:'Kam zajít, co zažít a na koho se spolehnout.',pon:'Nová dvanáctka každé pondělí ve 12:00'};
