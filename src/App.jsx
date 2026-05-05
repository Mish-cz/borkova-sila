import React, { useState, useEffect, useRef } from "react";
import {
  Calendar, Apple, Activity, MessageCircle, User, ChevronRight, ChevronLeft,
  Sparkles, AlertCircle, Check, X, RefreshCw, Sun, Moon, Coffee, Utensils,
  Cookie, Soup, Pizza, Trophy, Dumbbell, Heart, Droplet, Zap, Info,
  Plus, Trash2, Edit3, Save, ArrowRight, Flame, Brain, Bone, Wheat,
  Award, Target, Star, TrendingUp, Crown, Medal, ArrowUp, School
} from "lucide-react";

// ============= BOREK PROFIL =============
const BOREK_PROFILE = {
  name: "Bořek",
  age: 11,
  height: 150,
  weight: 36,
  sports: ["tenis", "fotbal"],
  hero: "Carlos Alcaraz",
  preferences: {
    loves: ["pizza 🍕", "těstoviny", "rýže", "rohlíky", "chléb", "maso",
            "bramborová kaše", "vejce", "ryby (losos, tuňák, rybí prsty)",
            "jablka", "borůvky", "maliny", "rajče", "okurka", "paprika",
            "Termix", "lívance"],
    dislikes: ["rizoto ❌", "tvaroh samotný", "cottage", "tvrdé sýry",
               "luštěniny", "vařená zelenina", "fazole", "čočka", "houby"],
  },
};

// ============= ATP ŽEBŘÍČEK (květen 2026) =============
// Bodové levely odpovídají reálným tenisovým hráčům
// Cíl 80% = TOP 10 (mezi profesionály)
const ATP_LEVELS = [
  { 
    name: "Začátečník", min: 0, max: 14, 
    badge: "🎾", 
    player: "ATP Top 500",
    desc: "Rozjezd. Každý začínal tady — i Alcaraz!",
    color: "stone"
  },
  { 
    name: "Junior", min: 15, max: 29, 
    badge: "🥉", 
    player: "ATP Top 100",
    desc: "Profi okruh. Hráči jako Cobolli (#13) tu jsou.",
    color: "stone"
  },
  { 
    name: "Profík", min: 30, max: 49, 
    badge: "🎯", 
    player: "ATP Top 50",
    desc: "Solidní profesionál. Lehečka, Bublik, Rublev.",
    color: "blue"
  },
  { 
    name: "Talent", min: 50, max: 64, 
    badge: "🥈", 
    player: "ATP Top 25",
    desc: "Schopný porazit kohokoliv. Top hráči světa.",
    color: "indigo"
  },
  { 
    name: "Šampion", min: 65, max: 79, 
    badge: "🥇", 
    player: "ATP Top 10",
    desc: "Sinner #1, Alcaraz #2, Zverev #3, Djoković #4.",
    color: "purple"
  },
  { 
    name: "Hvězda", min: 80, max: 94, 
    badge: "🏆", 
    player: "ATP Top 5",
    desc: "🎯 BOŘKŮV CÍL — mezi nejlepšími na světě!",
    color: "amber",
    isGoal: true
  },
  { 
    name: "Alcaraz Level", min: 95, max: 999, 
    badge: "👑", 
    player: "World #1",
    desc: "Carlos Alcaraz. Career Grand Slam ve 22 letech.",
    color: "rose"
  },
];

// ============= ALCARAZ =============
const ALCARAZ_QUOTES = [
  "Vždycky věřím, že můžu vyhrát, i když to vypadá špatně.",
  "Když jím zdravě, hraju lépe. Tělo je nástroj.",
  "Zelenina není trest, je to palivo pro vítězství.",
  "Pravidelná snídaně = pravidelný výkon.",
  "Voda je tajná zbraň. Více piju = lépe se soustředím.",
  "Po tréninku doplnit energii do 30 minut. To je pravidlo.",
  "Spánek je důležitější než další hodina v posilovně.",
  "Ryba dvakrát týdně. Pro mozek a svaly.",
  "Disciplína v jídle = disciplína na hřišti.",
];

const ALCARAZ_FACTS = [
  "Alcaraz dokončil Career Grand Slam v únoru 2026 — nejmladší v historii (22 let).",
  "Alcaraz má 7 Grand Slamů: AO 2026, RG 2024+25, W 2023+24, USO 2022+25.",
  "Před zápasem snídá ovesnou kaši s ovocem.",
  "Po tréninku má vždy bílkoviny + sacharidy do 30 minut.",
  "Pije 3-4 litry vody denně.",
  "Sladké si dá ALE jen po zápase nebo o víkendu.",
  "Jeho semifinále AO 2026 trvalo 5h 27min — třetí nejdelší zápas v historii.",
  "Vydělává nejvíc ze všech aktivních tenistů na světě.",
];

const ALCARAZ_STATS = {
  age: 22,
  birthDate: "5. května 2003",
  hometown: "El Palmar, Murcia, Španělsko",
  ranking: "🥈 ATP #2 (květen 2026)",
  grandSlams: [
    { year: 2022, tournament: "US Open", emoji: "🇺🇸" },
    { year: 2023, tournament: "Wimbledon", emoji: "🌱" },
    { year: 2024, tournament: "Roland Garros", emoji: "🟠" },
    { year: 2024, tournament: "Wimbledon", emoji: "🌱" },
    { year: 2025, tournament: "Roland Garros", emoji: "🟠" },
    { year: 2025, tournament: "US Open", emoji: "🇺🇸" },
    { year: 2026, tournament: "Australian Open", emoji: "🇦🇺" },
  ],
  records: [
    "Career Grand Slam dokončen v únoru 2026 — NEJMLADŠÍ v historii",
    "Olympijská stříbrná medaile (Paříž 2024)",
    "66 týdnů jako světová jednička",
    "55 výher proti TOP 10 hráčům",
    "Channel Slam 2024 (Roland Garros + Wimbledon)",
  ],
};

// ============= AKTUÁLNÍ TOP 10 ATP =============
const ATP_TOP10_2026 = [
  { rank: 1, name: "Jannik Sinner", country: "🇮🇹" },
  { rank: 2, name: "Carlos Alcaraz", country: "🇪🇸", isHero: true },
  { rank: 3, name: "Alexander Zverev", country: "🇩🇪" },
  { rank: 4, name: "Novak Djoković", country: "🇷🇸" },
  { rank: 5, name: "Felix Auger-Aliassime", country: "🇨🇦" },
  { rank: 6, name: "Ben Shelton", country: "🇺🇸" },
  { rank: 7, name: "Taylor Fritz", country: "🇺🇸" },
  { rank: 8, name: "Alex De Minaur", country: "🇦🇺" },
  { rank: 9, name: "Lorenzo Musetti", country: "🇮🇹" },
  { rank: 10, name: "Daniil Medvedev", country: "🇷🇺" },
];

// ============= BODOVÝ SYSTÉM =============
const POINTS_RULES = {
  monthlyMax: 100,
  goalThreshold: 80, // 80% = Bořkův cíl
  rewards: {
    breakfast: 3,
    morning_snack: 2,
    afternoon_snack: 2,
    lunch: 2,
    preworkout: 3,
    postworkout: 4,
    dinner: 3,
    evening_snack: 2,
    fish_bonus: 5,
    veggie_bonus: 3,
    water_15L: 2,
    full_day: 5,
  },
  challenges: [
    { id: "ch1", name: "🐟 Rybař", desc: "Sníst rybu 2× za týden", points: 10, target: 2 },
    { id: "ch2", name: "🥬 Zelený týden", desc: "Sníst zeleninu 5× za týden", points: 10, target: 5 },
    { id: "ch3", name: "💧 Hydratace", desc: "5 dní v řadě 1.5L+ vody", points: 8, target: 5 },
    { id: "ch4", name: "🌅 Snídaňový šampion", desc: "Snídat 7 dní v řadě", points: 12, target: 7 },
    { id: "ch5", name: "🎒 Sváčový hrdina", desc: "Sníst svačinu 5× ze 5", points: 10, target: 5 },
  ],
};

// ============= AKTIVITY =============
const ACTIVITY_TYPES = {
  rest: { label: "Volno", emoji: "🛋️", intensity: 0, color: "#94a3b8" },
  school: { label: "Jen škola", emoji: "📚", intensity: 1, color: "#64748b" },
  tennis_training: { label: "Tenis trénink", emoji: "🎾", intensity: 3, color: "#10b981" },
  football_training: { label: "Fotbal trénink", emoji: "⚽", intensity: 3, color: "#3b82f6" },
  match: { label: "Zápas / Turnaj", emoji: "🏆", intensity: 5, color: "#f59e0b" },
  light: { label: "Lehká aktivita", emoji: "🚴", intensity: 2, color: "#a78bfa" },
};

// ============= ŠKOLNÍ JÍDELNÍČEK 2026 =============
// Reálná data z Strava.cz (PORG gymnázium Praha 2353)
const SCHOOL_MENU = {
  // Květen 2026
  "2026-05-05": {
    snack_morning: { name: "Houska s máslem a plátkovým eidamem, ovoce", why: "🦴 Sýr = vápník (kosti). Ovoce = vit C." },
    soup: { name: "Květáková s vejci", why: "💪 Vejce = bílkoviny + cholin pro mozek." },
    lunch1: { name: "Maďarský perekelt s těstovinami, ovoce", why: "💪 Maso + sacharidy = energie + svaly.", borek: "★★★★" },
    lunch2: { name: "Bramboráčky s uzeným masem a zelným salátem", why: "✅ Plnohodnotné, ale bramboráčky obsahují víc tuku.", borek: "★★★" },
    lunch3: { name: "🍕 Lívance s ostružinovým coulis a tvarohem", why: "⚡ MILUJE! Sladké jídlo — energie. K večeři dej bílkoviny.", borek: "★★★★★", sweet: true },
    snack_afternoon: { name: "Chléb s tuňákem, vejci a červenou cibulkou", why: "🐟 OMEGA-3 (DNA APOE E4)! +5 b za rybu." },
    recommendation: "lunch1", // Doporučení Bořkovi
    note: "🐟 RYBÍ DEN! Doporučujeme sváčinu Chléb s tuňákem — APOE E4 omega-3 bonus."
  },
  "2026-05-06": {
    snack_morning: { name: "Ovocná taštička, mléko", why: "🦴 Mléko = vápník. Sladké, ale OK." },
    soup: { name: "Čočková", why: "❌ Bořek nemusí luštěniny. Sní jen pokud chce." },
    lunch1: { name: "Hovězí na houbách s dušenou rýží", why: "❌ Houby Bořek nesnáší. Vyber lunch 3.", borek: "★" },
    lunch2: { name: "Špagety alla Aglio e olio se sušenými rajčaty", why: "💪 Bezmasé, ale dobré sacharidy. K večeři přidej maso!", borek: "★★★" },
    lunch3: { name: "Knedlíky s vejci, rajčatový salát", why: "💪 Vejce + cholin. Bořek to sní rád.", borek: "★★★★" },
    snack_afternoon: { name: "Cereální pečivo s pomazánkovým máslem a plísňovým sýrem, ovoce", why: "🦴 Vápník + ovoce. Plísňový sýr možná nesní — vezmi si jen pečivo." },
    recommendation: "lunch3",
    note: "⚠️ Hlídej! Lunch 1 obsahuje houby (Bořek nesnáší). Vyber Lunch 3."
  },
  "2026-05-07": {
    snack_morning: { name: "Celozrné pečivo s máslem a salámem, jablko", why: "✅ Klasika, kterou Bořek miluje. Jablko = vit C." },
    soup: { name: "Dršťková z hlívy ústřičné", why: "❌ Houby. Vynech." },
    lunch1: { name: "Kuřecí plátek s bramborovou kaší a máslovou zeleninou", why: "💪 Top volba! Kuře + kaše. Máslová zelenina vařená — možná nechá.", borek: "★★★★★" },
    lunch2: { name: "Krémové brokolicové rizoto", why: "❌ RIZOTO! Bořek nesnáší. Vynech.", borek: "❌" },
    lunch3: { name: "Salát Nicoise s tuňákem, brambory a fazolky", why: "🐟 Tuňák = omega-3, ale fazolky Bořek nemusí.", borek: "★★" },
    snack_afternoon: { name: "Loupák s jogurtem", why: "🦴 Jogurt = vápník. Loupák = sladké, OK." },
    recommendation: "lunch1",
    note: "✅ JEDNOZNAČNĚ Lunch 1 — kuřecí s kaší. Bořkova oblíbená kombinace."
  },
  "2026-05-08": {
    snack_morning: { name: "❌ Nevaří se — Den vítězství", why: "Státní svátek." },
    soup: { name: "—", why: "" },
    lunch1: { name: "❌ Nevaří se", why: "Snídaně doma." },
    lunch2: { name: "—", why: "" },
    lunch3: { name: "—", why: "" },
    snack_afternoon: { name: "—", why: "" },
    note: "🏖️ Státní svátek — vaříme doma!"
  },
  "2026-05-11": {
    snack_morning: { name: "Celozrnné pečivo s trvanlivým salámem a ledovým salátem", why: "💪 Bílkoviny pro svaly + listová zelenina = B-vitamíny (DNA priorita)." },
    soup: { name: "Rajčatová s bazalkou", why: "🛡️ Lykopen = silný antioxidant proti zánětu." },
    lunch1: { name: "Pečené kuřecí stehno s kaší, okurkový salát", why: "💪 TOP! Kuřecí + kaše = Bořkova kombinace.", borek: "★★★★★" },
    lunch2: { name: "Čočka na kyselo se sázeným vejcem", why: "❌ Luštěniny. Bořek nesnáší.", borek: "❌" },
    lunch3: { name: "Grilovaná zelenina s tarhoňou a balkánským sýrem", why: "❌ Vařená zelenina + sýr. Asi nesní.", borek: "★" },
    snack_afternoon: { name: "Chléb Šumava s taveným sýrem a ředkvičkami", why: "🦴 Tavený sýr = vápník. Ředkvičky = vit C." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 — kuřecí stehno s kaší."
  },
  "2026-05-12": {
    snack_morning: { name: "Mandlovka, přírodní jogurt", why: "🦴 Mandle = HOŘČÍK proti křečím! Jogurt = vápník." },
    soup: { name: "Kuřecí vývar se zeleninou a nudlemi", why: "💪 Lehká, výživná." },
    lunch1: { name: "Telecí na paprice se smetanou a těstovinami", why: "💪 Telecí = železo + B12 pro energii.", borek: "★★★★" },
    lunch2: { name: "Vepřové ledvinky na cibulce s vařenými bramborami", why: "❌ Ledvinky asi nesní.", borek: "★" },
    lunch3: { name: "Salát Caesar s kuřecími kousky a parmazánem", why: "💪 Kuřecí + parmazán (vápník). Lehká volba.", borek: "★★★★" },
    snack_afternoon: { name: "Houska s máslem a hermelínem, ovoce", why: "🦴 Hermelín = vápník (i když ho nemusí — krátký kontakt OK)." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 nebo 3 — obojí dobré."
  },
  "2026-05-13": {
    snack_morning: { name: "Celozrnné pečivo se šlehanou lučinou a šunkou", why: "💪 Lučina = bílkoviny + vápník skrytě." },
    soup: { name: "Boršč se zakysanou smetanou", why: "🛡️ Řepa = antioxidanty + železo." },
    lunch1: { name: "Vepřový plátek s rýží a máslovou karotkou", why: "💪 Top! Maso + rýže. Karotku možná nechá — OK.", borek: "★★★★" },
    lunch2: { name: "Zeleninové rizoto se sýrem", why: "❌ RIZOTO! Vynech.", borek: "❌" },
    lunch3: { name: "Široké nudle s mákem, cukrem a máslem, mléko", why: "🦴 MÁK = TOP zdroj vápníku! Bořek to miluje.", borek: "★★★★★", sweet: true },
    snack_afternoon: { name: "Rustikální pečivo s máslem a vařenými vejci, ředkvičky", why: "💪 Vejce = cholin." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 (maso) nebo Lunch 3 (mákový — VÁPNÍK!)."
  },
  "2026-05-14": {
    snack_morning: { name: "Chléb s trvanlivým salámem Herkules, ovoce", why: "💪 Salám + ovoce. Klasika." },
    soup: { name: "Dršťková z hlívy ústřičné", why: "❌ Houby." },
    lunch1: { name: "Kuřecí přírodní řízek s opečenými bramborami, tomatový salát", why: "💪 TOP! Bořkova oblíbená.", borek: "★★★★★" },
    lunch2: { name: "Špekové knedlíky s kysaným zelím a smaženou cibulkou", why: "✅ Tučnější, ale OK občas.", borek: "★★★" },
    lunch3: { name: "Zeleninový salát s quinoou, cherry rajčaty a rukolou", why: "❌ Asi nesní (samá zelenina).", borek: "★" },
    snack_afternoon: { name: "Tmavý chléb s máslem a šunkou, ovoce", why: "✅ Klasika." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 — kuřecí řízek s bramborami."
  },
  "2026-05-15": {
    snack_morning: { name: "Houska s mandlovou paštikou, okurka", why: "🌙 Mandle = hořčík proti křečím!" },
    soup: { name: "Zeleninová s krupicí", why: "✅ Lehká." },
    lunch1: { name: "Segedinský guláš s houskovými knedlíky", why: "💪 Maso = železo, knedlíky = energie.", borek: "★★★★" },
    lunch2: { name: "Plněný zelný list s petrželovými bramborami", why: "❌ Zelný list asi nesní.", borek: "★" },
    lunch3: { name: "🍕 Palačinky s jahodovou marmeládou a tvarohem, mléko", why: "⚡ Sladké jídlo — energie + skrytý tvaroh = vápník!", borek: "★★★★★", sweet: true },
    snack_afternoon: { name: "Záparový chléb s čerstvým tvarohem a pažitkou, ředkvičky", why: "🦴 Tvaroh = vápník (v pažitce nepozná)." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 nebo 3 (palačinky) — obojí super."
  },
  "2026-05-18": {
    snack_morning: { name: "Cereální pečivo s pomazánkovým máslem a šunkou, ovoce", why: "✅ Klasika + ovoce." },
    soup: { name: "Brokolicová", why: "🛡️ Brokolice = silné antioxidanty (i když asi nesní polévku)." },
    lunch1: { name: "Plněné bramborové knedlíky uzeným masem, kysané zelí", why: "💪 Sytá česká klasika.", borek: "★★★★" },
    lunch2: { name: "Koprová omáčka s vejci a bramborovými rösti", why: "💪 Vejce = cholin.", borek: "★★★" },
    lunch3: { name: "Salát se sušenými rajčaty a kuskusem, sýr Fetta", why: "❌ Salát + sýr — možná nesní.", borek: "★★" },
    snack_afternoon: { name: "Chléb s plátkovým eidamem, kedlubna", why: "🦴 Vápník." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 — bramborové knedlíky."
  },
  "2026-05-19": {
    snack_morning: { name: "Tvarohový závin, mléko", why: "🦴 Tvaroh + mléko = MEGA vápník (skrytě)." },
    soup: { name: "Čočková", why: "❌ Luštěniny." },
    lunch1: { name: "Vepřový plátek s rajčatovou omáčkou a rýží", why: "💪 TOP! Maso + rajče (lykopen) + rýže.", borek: "★★★★★" },
    lunch2: { name: "Špenátové lasagne s plísňovým sýrem", why: "❌ Plísňový sýr asi nemusí.", borek: "★★" },
    lunch3: { name: "Jáhlová kaše s cukrem a máslem, mléko", why: "🦴 Mléko = vápník. Sladká kaše OK občas.", borek: "★★★", sweet: true },
    snack_afternoon: { name: "Cereální pečivo s máslem a debrecínkou, ovoce", why: "✅ Klasika." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 — vepřový s rajčatovou."
  },
  "2026-05-20": {
    snack_morning: { name: "Chléb s mandlovou paštikou a ředkvičkami", why: "🌙 Mandle = hořčík." },
    soup: { name: "Slepičí vývar se zeleninou a těstovinami", why: "✅ Lehká, regenerační." },
    lunch1: { name: "Hovězí Svíčková s houskovými knedlíky", why: "💪 LEGENDA. Hovězí = železo + B12.", borek: "★★★★★" },
    lunch2: { name: "Smažený sýr s bramborami a tatarkou", why: "✅ Občas OK, ale tučné.", borek: "★★★★" },
    lunch3: { name: "Míchaný salát s uzeným lososem", why: "🐟 LOSOS! Omega-3. Pokud sní salát — TOP!", borek: "★★★" },
    snack_afternoon: { name: "Rustikální bageta s máslem a hermelínem", why: "🦴 Vápník." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 (svíčková) NEBO Lunch 3 (losos = +5 b za rybu!)."
  },
  "2026-05-21": {
    snack_morning: { name: "Chléb s trvanlivým salámem Poličan, ovoce", why: "✅ Klasika." },
    soup: { name: "Italská minestrone s bazalkou", why: "🛡️ Zelenina + lykopen." },
    lunch1: { name: "Penne s kuřecím masem a sušenými rajčaty se smetanovou omáčkou", why: "💪 TOP! Penne + kuře.", borek: "★★★★★" },
    lunch2: { name: "Jehněčí kýta na česneku s knedlíkem a smetanovým špenátem", why: "💪 Jehněčí = železo. Špenát = B-vitamíny.", borek: "★★★" },
    lunch3: { name: "Římská kapusta na másle s bramborami", why: "❌ Vařená zelenina.", borek: "★" },
    snack_afternoon: { name: "Houska s máslem a šunkou, ovoce", why: "✅ Klasika." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 — penne s kuřetem."
  },
  "2026-05-22": {
    snack_morning: { name: "Jablečná plundra, jogurt", why: "🦴 Jogurt + jablko." },
    soup: { name: "Pórková s vejci", why: "💪 Vejce = cholin." },
    lunch1: { name: "🐟 Smažená treska s bramborovou kaší, okurkový salát", why: "🐟 RYBA! Omega-3 (DNA priorita) + Bořkova oblíbená kaše. +5 b!", borek: "★★★★★" },
    lunch2: { name: "Jablková žemlovka s tvarohem a rozinkami", why: "🦴 Skrytý tvaroh + jablko.", borek: "★★★", sweet: true },
    lunch3: { name: "Těstovinový salát s pestem, olivami a parmazánem", why: "✅ Možná OK.", borek: "★★★" },
    snack_afternoon: { name: "Tmavý chléb s máslem a taveným sýrem, ředkvičky", why: "🦴 Vápník." },
    recommendation: "lunch1",
    note: "🐟 RYBÍ DEN! Lunch 1 = +5 bonusových bodů za rybu!"
  },
  "2026-05-25": {
    snack_morning: { name: "Sezamová houska se žervé a šunkou, ovoce", why: "🦴 Sezamová semínka = další zdroj vápníku!" },
    soup: { name: "Fazolová s klobáskou", why: "❌ Fazole. Bořek vynechá." },
    lunch1: { name: "Kuřecí stehno na divoko s rýží", why: "💪 TOP. Kuře + rýže.", borek: "★★★★★" },
    lunch2: { name: "Zapečené francouzské brambory, okurkový salát", why: "✅ Hutné, ale dobré.", borek: "★★★" },
    lunch3: { name: "Fazolový salát s kapustou", why: "❌ Fazole + kapusta. Vynech.", borek: "❌" },
    snack_afternoon: { name: "Chléb šumava a taveným sýrem, ředkev", why: "🦴 Vápník." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 — kuřecí stehno."
  },
  "2026-05-26": {
    snack_morning: { name: "Tvarohová buchta s mlíčkem", why: "🦴 SKRYTÝ TVAROH + mléko = MEGA vápník!" },
    soup: { name: "Špenátový krém", why: "💪 Špenát = B-vitamíny + železo." },
    lunch1: { name: "Bramborový guláš s uzeninou a pečivem", why: "💪 Hutný, ale OK.", borek: "★★★★" },
    lunch2: { name: "Smažený květák s bramborami a tatarkou", why: "❌ Květák. Vynech.", borek: "★" },
    lunch3: { name: "🍕 Tvarohové meruňkové knedlíky s máslem a cukrem, mléko", why: "🦴 SKRYTÝ TVAROH + mléko! Bořek to sní bez problému.", borek: "★★★★★", sweet: true },
    snack_afternoon: { name: "Ciabatta s kladenskou pečení, ovoce", why: "✅ Klasika." },
    recommendation: "lunch3",
    note: "✅ Lunch 3 (knedlíky) = chytré! Tvaroh skrytě = vápník."
  },
  "2026-05-27": {
    snack_morning: { name: "Pletýnka s máslem a trvanlivým salámem, ovoce", why: "✅ Klasika." },
    soup: { name: "Slepičí vývar se zeleninou a těstovinami", why: "✅ Lehká." },
    lunch1: { name: "Hovězí vařené s rajčatovou omáčkou a knedlíky", why: "💪 TOP. Hovězí + lykopen.", borek: "★★★★★" },
    lunch2: { name: "Máslová baby karotka s vejcem a bramborami", why: "💪 Vejce + karotka (vit A).", borek: "★★★" },
    lunch3: { name: "Zeleninový salát s mořským okounkem, koprový dip", why: "🐟 RYBA! Pokud sní salát — TOP.", borek: "★★★" },
    snack_afternoon: { name: "Rustikální pečivo s máslem a hermelínem, ovoce", why: "🦴 Vápník." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 (svíčkovická klasika)."
  },
  "2026-05-28": {
    snack_morning: { name: "Chléb s mandlovou paštikou, ovoce", why: "🌙 Mandle = hořčík." },
    soup: { name: "Gulášová", why: "💪 Maso + paprika = energie." },
    lunch1: { name: "Sekaná pečeně s bramborovou kaší, rajčatový salát", why: "💪 TOP. Klasika s kaší.", borek: "★★★★★" },
    lunch2: { name: "Zeleninové curry s cizrnou a rýží", why: "❌ Cizrna = luštěniny.", borek: "★" },
    lunch3: { name: "Krupicová kaše se skořicí, mléko", why: "🦴 Mléko = vápník. Sladké, ale OK občas.", borek: "★★★★", sweet: true },
    snack_afternoon: { name: "Sojová houska s máslem a šunkou, ovoce", why: "✅ Klasika." },
    recommendation: "lunch1",
    note: "✅ Lunch 1 — sekaná s kaší."
  },
  "2026-05-29": {
    snack_morning: { name: "Corny večka se šunkou a sýrem", why: "✅ Klasika + vápník." },
    soup: { name: "Hrášková", why: "❌ Hrášek = luštěniny." },
    lunch1: { name: "Boloňské špagety se sýrem", why: "💪 BOŘKOVA TOP! Hovězí mleté + sacharidy.", borek: "★★★★★" },
    lunch2: { name: "🐟 Fish and chips s avokádovou majonézou", why: "🐟 RYBA! Smažené ale OK občas.", borek: "★★★★", sweet: false },
    lunch3: { name: "Zapečená brokolice se smetanou a sýrem, brambory", why: "❌ Brokolice. Vynech.", borek: "★" },
    snack_afternoon: { name: "Tmavý chléb s rybí pomazánkou a jarní cibulkou", why: "🐟 OMEGA-3!" },
    recommendation: "lunch1",
    note: "✅ Lunch 1 (špagety) NEBO Lunch 2 (ryba +5 b)."
  },
  "2026-06-01": {
    snack_morning: { name: "Rohlík s máslem a šunkovým salámem, paprika", why: "✅ Klasika." },
    soup: { name: "Bramboračka", why: "💪 Sytá, lehká." },
    lunch1: { name: "🐟 Filet z mořského okouníka s batátovou kaší, rajčatový salát", why: "🐟 RYBA + lykopen + batáty (vit A). MEGA volba.", borek: "★★★★", sweet: false },
    lunch2: { name: "Zeleninové rizoto s uzeným tofu", why: "❌ RIZOTO! Vynech.", borek: "❌" },
    lunch3: { name: "Krupicová kaše s grankem a máslem", why: "🦴 Mléko = vápník.", borek: "★★★★", sweet: true },
    snack_afternoon: { name: "Slunečnicový chléb s máslem a ementálem, ředkvičky", why: "🦴 Vápník + slunečnicová semínka = hořčík!" },
    recommendation: "lunch1",
    note: "🐟 Lunch 1 — ryba (+5 b)!"
  },
};

// ============= JÍDLA HOME (snídaně, večeře, atd) =============
const MEAL_DB = {
  breakfast: [
    { id: "b1", name: "Vajíčka se šunkou + rohlík + jablko", borek: "★★★★", prep: "5 min", points: 3,
      why: "💪 RŮST SVALŮ — vejce mají perfektní bílkovinu. Cholin = rychlejší reakce na míč."
    },
    { id: "b2", name: "Smoothie banán + maliny + mléko + ovesné vločky", borek: "★★★★", prep: "3 min", points: 3,
      why: "💪 Když nestíhá kousat. VÁPNÍK PRO KOSTI, draslík proti křečím."
    },
    { id: "b3", name: "Rohlík s máslem, šunkou a okurkou + jablko", borek: "★★★★★", prep: "3 min", points: 3,
      why: "✅ Klasika. Jablko = vit C pro kolagen (PROTI ZRANĚNÍ)."
    },
    { id: "b4", name: "Kakao s mlékem + rohlík se šunkou", borek: "★★★★", prep: "5 min", points: 3,
      why: "🌙 PROTI KŘEČÍM — kakao = hořčík. Mléko = VÁPNÍK PRO KOSTI."
    },
    { id: "b5", name: "Termix + rohlík s máslem + jablko", borek: "★★★★", prep: "2 min", points: 3,
      why: "🦴 PRO KOSTI — Termix = skrytý tvaroh = vápník."
    },
    { id: "b6", name: "🎾 Ovesná kaše s borůvkami a medem (jako Alcaraz)", borek: "?", prep: "5 min", points: 4,
      why: "🎾 ALCARAZOVA SNÍDANĚ — pomalu uvolňovaná energie na 4 hod."
    },
  ],
  preworkout: [
    { id: "pw1", name: "Banán + sušenka + voda", borek: "★★★", prep: "0 min", points: 3,
      why: "⚡ RYCHLÁ ENERGIE. Banán = draslík (PROTI KŘEČÍM)."
    },
    { id: "pw2", name: "🍕 Pizzový toust", borek: "★★★★★", prep: "5 min", points: 3,
      why: "💪 SACHARIDY + BÍLKOVINY. Bořek miluje pizzu, my ji uděláme zdravě!"
    },
  ],
  postworkout: [
    { id: "po1", name: "Kakao s mlékem + rohlík se šunkou", borek: "★★★★★", prep: "5 min", points: 4,
      why: "🔧 OPRAVA SVALŮ — ideální poměr 1:3 bílkoviny:sacharidy. PRAVIDLO ALCARAZE."
    },
    { id: "po2", name: "Smoothie banán + mléko + med + maliny", borek: "★★★★", prep: "3 min", points: 4,
      why: "🔧 RYCHLÁ REGENERACE — vše v jedné sklenici."
    },
  ],
  dinner: [
    { id: "d1", name: "Kuřecí prsa s rýží + okurka/rajče", borek: "★★★★★", prep: "20 min", points: 3,
      why: "🌙 NOČNÍ REGENERACE SVALŮ. Rýže = energie na zítra."
    },
    { id: "d2", name: "🍕 Domácí pizza", borek: "★★★★★", prep: "30 min", points: 3,
      why: "🍕 BOŘKOVA OBLÍBENÁ + CHYTRÁ — domácí = méně tuku."
    },
    { id: "d3", name: "🐟 Domácí rybí prsty + bramborová kaše + okurka", borek: "★★★★★", prep: "25 min", points: 5,
      why: "🐟 OMEGA-3 PRO MOZEK — VYSOKÁ DNA priorita (APOE E4)."
    },
    { id: "d4", name: "🐟 Lososové filety + rýže + okurka", borek: "★★★★", prep: "20 min", points: 5,
      why: "🐟 ALCARAZ JÍ RYBU 2× TÝDNĚ — méně zánětu, lepší soustředění."
    },
    { id: "d5", name: "Tuňákové těstoviny", borek: "★★★★", prep: "15 min", points: 5,
      why: "🐟 OMEGA-3 + ENERGIE — rychlá večeře."
    },
    { id: "d6", name: "Špagety s rajčatovou omáčkou + sýr", borek: "★★★★★", prep: "20 min", points: 3,
      why: "⚡ DOPLNĚNÍ GLYKOGENU = energie na další trénink."
    },
    { id: "d7", name: "Hovězí guláš + těstoviny", borek: "★★★★", prep: "60 min", points: 3,
      why: "💪 ŽELEZO PRO ENERGII + B12 pro nervy."
    },
  ],
  evening_snack: [
    { id: "es1", name: "Banán + lžička mandlového másla + sklenice mléka", borek: "★★★", prep: "1 min", points: 2,
      why: "🌙 KLIDNÝ SPÁNEK BEZ KŘEČÍ — draslík + hořčík + vápník."
    },
    { id: "es2", name: "Sklenice mléka + makový koláč", borek: "★★★★★", prep: "0 min", points: 2,
      why: "🦴 PRO RŮST KOSTÍ — mák je nejlepší česká potravina na vápník."
    },
    { id: "es3", name: "Termix + sušenka", borek: "★★★★", prep: "0 min", points: 2,
      why: "🌙 PŘES NOC SVALY ROSTOU — Termix casein."
    },
  ],
};

// ============= STORAGE =============
const STORAGE_KEYS = {
  WEEK_PLAN: "borek:week_plan",
  CHAT_HISTORY: "borek:chat_history",
  EATEN: "borek:eaten_meals",
  EXTRA_MEALS: "borek:extra_meals",
  POINTS: "borek:points",
  PROFILE_DATA: "borek:profile_data",
  SHOPPING_LIST: "borek:shopping_list",
  REMINDERS: "borek:reminders",
  WATER_LOG: "borek:water_log",
  ICS_EVENTS: "borek:ics_events",
  ICS_LAST_UPDATE: "borek:ics_last_update",
};

// ============= ŠKOLNÍ ROZVRH (5.C, Bořek Kačena) =============
const SCHOOL_SCHEDULE = {
  // 0:7:40-8:25, 1:8:30-9:15, 2:9:20-10:05, 3:10:35-11:20, 4:11:25-12:10, 5:12:20-13:05, 6:13:10-13:55
  Po: { lessons: ["Dvoutýd.", "Eng", "Čj", "Tv", "Tv", "M"], end: "13:05" },
  Út: { lessons: [null, "Test/M", "Čj", "Čj", "Eng", "W_M"], end: "13:05" },
  St: { lessons: [null, "ICT", "Čj", "Eng", "M", "Čvs"], end: "13:05" },
  Čt: { lessons: [null, "M", "Eng", "Čj", "Čj", "Čvs"], end: "13:05" },
  Pá: { lessons: [null, "M", "Čvs", "W_D", "W_D", "VV", "Čj"], end: "13:55" },
};

// ============= REMINDER VÝCHOZÍ =============
const DEFAULT_REMINDERS = {
  breakfast: { time: "07:00", enabled: true, label: "Snídaně 🌅", message: "Bořku, čas na snídani! Bez ní = bez energie." },
  morning_snack: { time: "10:00", enabled: true, label: "Sváčina 🍎", message: "Sváčina! Sníš = +2 body. Body sčítáš pro Alcaraz Level!" },
  water_lunch: { time: "12:00", enabled: true, label: "Voda 💧", message: "Vypít sklenici vody (alespoň 250 ml)." },
  preworkout: { time: "15:30", enabled: true, label: "Před tréninkem ⚡", message: "60 min do tréninku — banán + sušenka + voda!" },
  water_afternoon: { time: "15:00", enabled: true, label: "Bořkova limonáda 🍋", message: "Cíl 2L vody! Citron + sůl + med — chutná, žádné křeče." },
  postworkout: { time: "17:30", enabled: true, label: "Po tréninku 💪", message: "Do 30 min: kakao + rohlík se šunkou. Pravidlo Alcaraze!" },
  dinner: { time: "19:00", enabled: true, label: "Večeře 🍽️", message: "Plnohodnotná večeře — regenerace svalů přes noc." },
  evening_snack: { time: "21:00", enabled: true, label: "Před spaním 🌙", message: "Banán + lžíce mandlového másla + mléko = ŽÁDNÉ KŘEČE v noci!" },
};

async function storageGet(key, defaultValue) {
  try {
    const v = localStorage.getItem(key);
    if (!v) return defaultValue;
    return JSON.parse(v);
  } catch (e) {
    return defaultValue;
  }
}

async function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error("Storage error:", e);
    return false;
  }
}

// ============= UTIL =============
const DAYS_CS = ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"];
const DAYS_LONG = ["Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota", "Neděle"];

function formatDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function getCurrentDayIndex() {
  const day = new Date().getDay();
  return day === 0 ? 6 : day - 1;
}

function getTomorrowDayIndex() {
  return (getCurrentDayIndex() + 1) % 7;
}

function getCurrentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function getDefaultWeekPlan() {
  // Prázdný plán — uživatel musí nahrát ICS export pro reálné aktivity
  return {
    0: { activities: [] },
    1: { activities: [] },
    2: { activities: [] },
    3: { activities: [] },
    4: { activities: [] },
    5: { activities: [] },
    6: { activities: [] },
  };
}

function getCurrentLevel(points) {
  return ATP_LEVELS.find(l => points >= l.min && points <= l.max) || ATP_LEVELS[0];
}

function getNextLevel(points) {
  const idx = ATP_LEVELS.findIndex(l => points >= l.min && points <= l.max);
  return ATP_LEVELS[idx + 1] || ATP_LEVELS[ATP_LEVELS.length - 1];
}

function getRandomQuote() {
  return ALCARAZ_QUOTES[Math.floor(Math.random() * ALCARAZ_QUOTES.length)];
}

function getRandomFact() {
  return ALCARAZ_FACTS[Math.floor(Math.random() * ALCARAZ_FACTS.length)];
}

function getSchoolMenu(date) {
  return SCHOOL_MENU[formatDateKey(date)] || null;
}

// ============= ICS PARSER =============
// Parsuje Google Calendar ICS export do struktury událostí
function parseICS(icsText) {
  const events = [];
  const blocks = icsText.split("BEGIN:VEVENT");
  
  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i].split("END:VEVENT")[0];
    
    const dtStartMatch = block.match(/DTSTART(?:;[^:]*)?:(\d{8}T?\d{0,6}Z?)/);
    const dtEndMatch = block.match(/DTEND(?:;[^:]*)?:(\d{8}T?\d{0,6}Z?)/);
    const summaryMatch = block.match(/SUMMARY:([^\r\n]+)/);
    const rruleMatch = block.match(/RRULE:([^\r\n]+)/);
    
    if (!dtStartMatch || !summaryMatch) continue;
    
    const dtStr = dtStartMatch[1];
    let dt;
    try {
      if (dtStr.length === 8) {
        // All-day
        dt = new Date(`${dtStr.slice(0,4)}-${dtStr.slice(4,6)}-${dtStr.slice(6,8)}T00:00:00`);
      } else {
        const isUTC = dtStr.endsWith("Z");
        const clean = dtStr.replace("Z", "");
        const y = clean.slice(0,4), m = clean.slice(4,6), d = clean.slice(6,8);
        const hh = clean.slice(9,11), mm = clean.slice(11,13), ss = clean.slice(13,15) || "00";
        const isoStr = `${y}-${m}-${d}T${hh}:${mm}:${ss}${isUTC ? "Z" : ""}`;
        dt = new Date(isoStr);
      }
    } catch (e) { continue; }
    
    if (isNaN(dt.getTime())) continue;
    
    const summary = summaryMatch[1].replace(/\\,/g, ",").replace(/\\n/g, " ").trim();
    
    events.push({
      date: dt.toISOString(),
      summary,
      rrule: rruleMatch ? rruleMatch[1] : null,
    });
  }
  
  return events;
}

// Rozšíření opakujících se událostí na konkrétní výskyty (do +30 dní)
function expandRecurringEvents(events, daysAhead = 30) {
  const now = new Date();
  const end = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);
  const expanded = [];
  
  // Pomocná funkce — parsuje UNTIL= datum z RRULE
  const parseUntil = (rrule) => {
    const match = rrule.match(/UNTIL=(\d{8}T?\d{0,6}Z?)/);
    if (!match) return null;
    const s = match[1];
    try {
      if (s.length === 8) {
        return new Date(`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}T23:59:59`);
      }
      const isUTC = s.endsWith("Z");
      const clean = s.replace("Z", "");
      const y = clean.slice(0,4), m = clean.slice(4,6), d = clean.slice(6,8);
      const hh = clean.slice(9,11), mm = clean.slice(11,13), ss = clean.slice(13,15) || "00";
      return new Date(`${y}-${m}-${d}T${hh}:${mm}:${ss}${isUTC ? "Z" : ""}`);
    } catch { return null; }
  };
  
  for (const ev of events) {
    const evDate = new Date(ev.date);
    
    if (!ev.rrule) {
      if (evDate >= now && evDate <= end) expanded.push(ev);
      continue;
    }
    
    // Pokud má RRULE UNTIL, ověř že už neskončil
    const untilDate = parseUntil(ev.rrule);
    if (untilDate && untilDate < now) {
      // Opakování už skončilo — ignoruj
      continue;
    }
    
    // Skutečný konec smyčky = min(daysAhead, UNTIL)
    const effectiveEnd = untilDate && untilDate < end ? untilDate : end;
    
    // Jednoduchá podpora WEEKLY
    if (ev.rrule.includes("FREQ=WEEKLY")) {
      const bydayMatch = ev.rrule.match(/BYDAY=([^;]+)/);
      const dayMap = { MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6, SU: 0 };
      const targetDays = bydayMatch 
        ? bydayMatch[1].split(",").map(d => dayMap[d]).filter(d => d !== undefined)
        : [evDate.getDay()];
      
      const startCheck = evDate > now ? evDate : now;
      for (let i = 0; i < daysAhead; i++) {
        const d = new Date(startCheck.getTime() + i * 24 * 60 * 60 * 1000);
        if (d > effectiveEnd) break;
        if (targetDays.includes(d.getDay())) {
          const occ = new Date(d);
          occ.setHours(evDate.getHours(), evDate.getMinutes(), 0, 0);
          if (occ >= now && occ <= effectiveEnd) {
            expanded.push({ ...ev, date: occ.toISOString(), recurring: true });
          }
        }
      }
    } else if (ev.rrule.includes("FREQ=DAILY")) {
      const startCheck = evDate > now ? evDate : now;
      for (let i = 0; i < daysAhead; i++) {
        const d = new Date(startCheck.getTime() + i * 24 * 60 * 60 * 1000);
        if (d > effectiveEnd) break;
        const occ = new Date(d);
        occ.setHours(evDate.getHours(), evDate.getMinutes(), 0, 0);
        if (occ >= now && occ <= effectiveEnd) {
          expanded.push({ ...ev, date: occ.toISOString(), recurring: true });
        }
      }
    }
  }
  
  return expanded.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Klasifikace události → typ aktivity
// Zjistí, jestli je událost zrušená (typicky "X ⚽" nebo "❌" prefix)
function isCancelled(summary) {
  const s = summary.trim();
  // X na začátku (jako ve "X ⚽ trénink") = zrušeno, jde místo toho jinam
  if (/^(x\s|❌|✖|✗)/i.test(s)) return true;
  // Otazník na začátku = nejistá, ale ne zrušená
  return false;
}

function classifyEvent(summary) {
  // Pokud je událost zrušená, nezahrnuje ji do plánu
  if (isCancelled(summary)) return "cancelled";
  
  const s = summary.toLowerCase();
  
  // TURNAJE / ZÁPASY — rozšířená detekce
  if (s.includes("mistrák") || s.includes("mistrak") || 
      s.includes("turnaj") || s.includes("zápas") || s.includes("zapas") ||
      s.includes("cup") || s.includes("pohár") || s.includes("pohar") ||
      s.includes("liga") || s.includes("finále") || s.includes("finale") ||
      s.includes("kvalifikace") || s.includes("oddílový") ||
      s.includes(" x ") || s.match(/\w+ x \w+/)) {
    return "match";
  }
  if (s.includes("tenis") || s.includes("🎾") || s.includes("ludka") || 
      s.includes("libor") || s.includes("magda") || s.includes("čltk") ||
      s.includes("sparing") || s.includes("sparring")) {
    return "tennis_training";
  }
  if (s.includes("fotbal") || s.includes("⚽") || s.includes("sparta") || 
      s.includes("tempo") || s.includes("trénink 16")) {
    return "football_training";
  }
  if (s.includes("škola") || s.includes("skola") || s.includes("doučování") || 
      s.includes("doucovani") || s.includes("aj ") || s.startsWith("aj") ||
      s.includes("čj") || s.includes("osp") || s.includes("mat ") ||
      s.includes("přípravka") || s.includes("angličtina") || s.includes("spelling")) {
    return "school";
  }
  if (s.includes("webinář") || s.includes("kurz") || s.includes("přednáška") ||
      s.includes("očkování") || s.includes("ockovani") || s.includes("prohlídka") ||
      s.includes("doktor") || s.includes("fyzio") || s.includes("oslava") ||
      s.includes("vložky") || s.includes("re-forma")) {
    return "rest";
  }
  return "light";
}

// Vrátí události pro konkrétní den
function getEventsForDate(events, date) {
  const dateStr = formatDateKey(date);
  return events.filter(ev => formatDateKey(new Date(ev.date)) === dateStr);
}

// Vypočítá týdenní plán z ICS událostí (sdílená logika pro upload + auto-load)
function computeWeekPlanFromICS(events) {
  const expanded = expandRecurringEvents(events, 7);
  const newPlan = {};
  for (let i = 0; i < 7; i++) {
    newPlan[i] = { activities: [] };
  }
  
  // Najdi pondělí tohoto týdne
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  monday.setHours(0, 0, 0, 0);
  
  // Sleduj duplicity (stejný typ + podobný čas)
  const seenKeys = new Set();
  
  expanded.forEach(ev => {
    const evDate = new Date(ev.date);
    const diffDays = Math.floor((evDate - monday) / (1000 * 60 * 60 * 24));
    if (diffDays < 0 || diffDays > 6) return;
    
    const type = classifyEvent(ev.summary);
    
    // Skip zrušené, schůzky, doučování
    if (type === "cancelled" || type === "rest" || type === "school") return;
    
    const time = `${String(evDate.getHours()).padStart(2,'0')}:${String(evDate.getMinutes()).padStart(2,'0')}`;
    const cleanSummary = ev.summary.replace(/[🎾⚽🏆🍕]/g, "").replace(/\?/g, "").trim();
    
    // Pondělní tenis "místo školy/TV"
    const isMondayTennis = diffDays === 0 && 
      (cleanSummary.toLowerCase().includes("škola do 10:05") || 
       cleanSummary.toLowerCase().includes("škola do 10") ||
       /\bškola\s+do\s+10/.test(cleanSummary.toLowerCase()));
    
    // Deduplikace
    const dedupKey = `${diffDays}_${type}_${Math.floor(evDate.getHours() * 2 + evDate.getMinutes() / 30)}`;
    if (seenKeys.has(dedupKey)) return;
    seenKeys.add(dedupKey);
    
    let label = cleanSummary;
    let timeRange = time;
    
    if (isMondayTennis) {
      timeRange = "10:00-12:00";
      label = "Tenis místo TV (2h, pak zpět do školy)";
    }
    
    newPlan[diffDays].activities.push({ 
      type, 
      time: timeRange, 
      label,
      cancelled: false 
    });
  });
  
  // Přidej "škola" v pracovních dnech (Po-Pá)
  for (let i = 0; i < 5; i++) {
    const hasSchool = newPlan[i].activities.some(a => a.type === "school");
    const hasMatch = newPlan[i].activities.some(a => a.type === "match");
    const hasMondayTennisInsteadOfSchool = i === 0 && newPlan[0].activities.some(a => 
      a.label && a.label.includes("místo TV"));
    
    // Pokud je den match (turnaj) — neprida se škola
    if (hasMatch) continue;
    
    if (!hasSchool) {
      if (hasMondayTennisInsteadOfSchool) {
        newPlan[i].activities.unshift({ type: "school", time: "12:00-13:05" });
        newPlan[i].activities.unshift({ type: "school", time: "8:00-10:00" });
      } else {
        newPlan[i].activities.unshift({ type: "school", time: "8:00-13:05" });
      }
    }
  }
  
  // Seřaď aktivity podle času
  Object.keys(newPlan).forEach(k => {
    newPlan[k].activities.sort((a, b) => {
      const ta = a.time?.split(/[\s-]/)[0] || "00:00";
      const tb = b.time?.split(/[\s-]/)[0] || "00:00";
      return ta.localeCompare(tb);
    });
  });
  
  return newPlan;
}

// ============= KOMPONENTY =============

function Header({ activeTab, setActiveTab, points }) {
  const tabs = [
    { id: "today", label: "Dnes", icon: Sun },
    { id: "tomorrow", label: "Zítra", icon: ArrowRight },
    { id: "points", label: "Body", icon: Trophy },
    { id: "alcaraz", label: "Alcaraz", icon: Crown },
    { id: "school", label: "Škola", icon: School },
    { id: "week", label: "Týden", icon: Calendar },
    { id: "calendar", label: "Kalendář", icon: Activity },
    { id: "reminders", label: "Připomenutí", icon: AlertCircle },
    { id: "profile", label: "Profil", icon: User },
    { id: "chat", label: "Chat", icon: MessageCircle },
    { id: "shopping", label: "Nákup", icon: Apple },
  ];
  
  const level = getCurrentLevel(points);

  return (
    <div className="bg-white border-b-2 border-amber-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              B
            </div>
            <div>
              <h1 className="text-xl font-bold text-stone-900" style={{fontFamily: 'Georgia, serif'}}>
                Bořkova síla 💪
              </h1>
              <p className="text-xs text-stone-500">{BOREK_PROFILE.age} let • {BOREK_PROFILE.sports.join(" + ")} • {BOREK_PROFILE.height}cm/{BOREK_PROFILE.weight}kg</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 px-3 py-1.5 rounded-full border border-amber-300">
            <span className="text-lg">{level.badge}</span>
            <div className="text-right">
              <p className="text-xs text-stone-600 leading-none">{level.player}</p>
              <p className="font-bold text-stone-900 text-sm leading-none mt-0.5">{points} b</p>
            </div>
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-stone-900 text-white shadow-md"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ActivityBadge({ type, time }) {
  const info = ACTIVITY_TYPES[type] || ACTIVITY_TYPES.rest;
  return (
    <div 
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
      style={{ backgroundColor: info.color + "20", color: info.color }}
    >
      <span className="text-base">{info.emoji}</span>
      <span>{info.label}</span>
      {time && <span className="text-xs opacity-70">{time}</span>}
    </div>
  );
}

function MealCard({ meal, category, onReplace, onAccept, alternativeIndex = 0, isEaten }) {
  const categoryLabels = {
    breakfast: { icon: Coffee, label: "Snídaně", time: "7:00", color: "amber" },
    morning_snack: { icon: Apple, label: "Dopolední svačina", time: "10:00", color: "green" },
    lunch_school: { icon: Soup, label: "Oběd ve škole", time: "12:00", color: "orange" },
    afternoon_snack: { icon: Cookie, label: "Odpolední svačina", time: "15:00", color: "pink" },
    preworkout: { icon: Zap, label: "Před tréninkem", time: "60 min předem", color: "yellow" },
    postworkout: { icon: Heart, label: "Po tréninku", time: "do 30 min", color: "rose" },
    dinner: { icon: Utensils, label: "Večeře", time: "19:00", color: "indigo" },
    evening_snack: { icon: Moon, label: "Před spaním", time: "21:00", color: "purple" },
  };
  
  const cat = categoryLabels[category];
  const Icon = cat.icon;
  
  if (!meal) return null;
  
  return (
    <div className={`bg-white rounded-2xl p-4 shadow-sm border-2 transition-all ${
      isEaten ? "border-emerald-300 bg-emerald-50/30" : "border-stone-200 hover:shadow-md"
    }`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg bg-${cat.color}-100 flex items-center justify-center`}>
            <Icon size={16} className={`text-${cat.color}-600`} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide font-semibold text-stone-500">{cat.label}</p>
            <p className="text-xs text-stone-400">{cat.time}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {alternativeIndex > 0 && (
            <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
              Alt #{alternativeIndex + 1}
            </span>
          )}
          {meal.points > 0 && (
            <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-bold flex items-center gap-1">
              <Star size={10} />
              {meal.points} b
            </span>
          )}
          {meal.borek && (
            <span className="text-xs text-amber-600 font-bold">{meal.borek}</span>
          )}
        </div>
      </div>
      
      <h3 className="font-bold text-stone-900 mb-1">{meal.name}</h3>
      {meal.desc && <p className="text-sm text-stone-600 mb-2">{meal.desc}</p>}
      
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mb-3">
        <p className="text-xs text-amber-900 leading-relaxed"><strong>Proč:</strong> {meal.why}</p>
      </div>
      
      {!isEaten ? (
        <div className="flex gap-2">
          {onReplace && (
            <button
              onClick={() => onReplace(category)}
              className="flex-1 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg text-xs font-medium text-stone-700 transition-colors flex items-center justify-center gap-1"
            >
              <RefreshCw size={12} />
              Tohle nechci
            </button>
          )}
          <button
            onClick={() => onAccept && onAccept(meal, category)}
            className="flex-1 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-xs font-medium text-white transition-colors flex items-center justify-center gap-1"
          >
            <Check size={12} />
            Splněno (+{meal.points} b)
          </button>
        </div>
      ) : (
        <div className="bg-emerald-100 border border-emerald-300 rounded-lg p-2 text-center">
          <p className="text-sm font-bold text-emerald-800">✅ SPLNĚNO! +{meal.points} bodů</p>
        </div>
      )}
      
      {meal.prep && <p className="text-xs text-stone-400 mt-2">⏱️ Příprava: {meal.prep}</p>}
    </div>
  );
}

function SchoolMealCard({ menu, dateKey, onAccept, isEaten }) {
  // Stav vybraného oběda (default = doporučený)
  const [selectedLunch, setSelectedLunch] = useState(menu?.recommendation || "lunch1");
  
  // Reset výběru když se změní den
  useEffect(() => {
    if (menu) setSelectedLunch(menu.recommendation || "lunch1");
  }, [dateKey, menu?.recommendation]);
  
  if (!menu) return null;
  
  // Které obědy existují (mají platný název, nejsou "—")
  const availableLunches = ["lunch1", "lunch2", "lunch3"]
    .filter(key => menu[key] && menu[key].name && menu[key].name !== "—" && !menu[key].name.includes("Nevaří"));
  
  const currentLunch = menu[selectedLunch] || menu.lunch1;
  const isLunchEaten = isEaten(`${dateKey}_lunch_main`);
  const recommended = menu.recommendation || "lunch1";
  
  return (
    <div className="space-y-3">
      {menu.note && (
        <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-3">
          <p className="text-sm font-medium text-amber-900">{menu.note}</p>
        </div>
      )}
      
      {/* Dopolední svačina */}
      {menu.snack_morning?.name && menu.snack_morning.name !== "—" && (() => {
        const eatenKey = `${dateKey}_snack_morning`;
        const eaten = isEaten(eatenKey);
        return (
          <div className={`bg-white rounded-2xl p-4 border-2 transition-all ${
            eaten ? "border-emerald-300 bg-emerald-50/30" : "border-stone-200"
          }`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                  <Apple size={16} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-stone-500">Dopolední sváčina</p>
                  <p className="text-xs text-stone-400">10:00</p>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-bold flex items-center gap-1">
                <Star size={10} /> 2 b
              </span>
            </div>
            <h3 className="font-bold text-stone-900 mb-1">{menu.snack_morning.name}</h3>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mb-3">
              <p className="text-xs text-amber-900 leading-relaxed"><strong>Proč:</strong> {menu.snack_morning.why}</p>
            </div>
            {!eaten ? (
              <button onClick={() => onAccept(menu.snack_morning, "snack_morning", 2)}
                className="w-full px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-1">
                <Check size={12} /> Splněno (+2 b)
              </button>
            ) : (
              <div className="bg-emerald-100 border border-emerald-300 rounded-lg p-2 text-center">
                <p className="text-sm font-bold text-emerald-800">✅ SPLNĚNO! +2 bodů</p>
              </div>
            )}
          </div>
        );
      })()}
      
      {/* OBĚD s výběrem 1/2/3 */}
      {availableLunches.length > 0 && (
        <div className={`bg-white rounded-2xl p-4 border-2 transition-all ${
          isLunchEaten ? "border-emerald-300 bg-emerald-50/30" : "border-stone-200"
        }`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
                <Soup size={16} className="text-orange-600" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide font-semibold text-stone-500">Oběd ve škole</p>
                <p className="text-xs text-stone-400">12:00</p>
              </div>
            </div>
            <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-bold flex items-center gap-1">
              <Star size={10} /> 2 b
            </span>
          </div>
          
          {/* Tlačítka pro výběr oběda */}
          {!isLunchEaten && (
            <div className="mb-3">
              <p className="text-xs text-stone-500 mb-2 font-bold">Co si Bořek vybral?</p>
              <div className="grid grid-cols-3 gap-1">
                {availableLunches.map(lunchKey => {
                  const num = lunchKey.replace("lunch", "");
                  const isRec = lunchKey === recommended;
                  const isSel = lunchKey === selectedLunch;
                  return (
                    <button
                      key={lunchKey}
                      onClick={() => setSelectedLunch(lunchKey)}
                      className={`px-2 py-2 rounded-lg text-xs font-medium transition-all border-2 ${
                        isSel 
                          ? "bg-orange-500 border-orange-600 text-white shadow-md" 
                          : "bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100"
                      }`}
                    >
                      <div className="font-bold">Oběd {num}</div>
                      {isRec && (
                        <div className={`text-[10px] mt-0.5 ${isSel ? "text-white/90" : "text-emerald-600"}`}>
                          ⭐ Doporučeno
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          
          {/* Detail vybraného/snědeného oběda */}
          <h3 className="font-bold text-stone-900 mb-1">
            {currentLunch.name}
            {currentLunch.borek && <span className="ml-2 text-xs text-amber-600">{currentLunch.borek}</span>}
          </h3>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mb-3">
            <p className="text-xs text-amber-900 leading-relaxed"><strong>Proč:</strong> {currentLunch.why}</p>
          </div>
          
          {!isLunchEaten ? (
            <button
              onClick={() => onAccept(currentLunch, "lunch_main", 2)}
              className="w-full px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-1"
            >
              <Check size={12} />
              Splněno (+2 b) — {selectedLunch === "lunch1" ? "Oběd 1" : selectedLunch === "lunch2" ? "Oběd 2" : "Oběd 3"}
            </button>
          ) : (
            <div className="bg-emerald-100 border border-emerald-300 rounded-lg p-2 text-center">
              <p className="text-sm font-bold text-emerald-800">✅ SNĚDENO! +2 bodů</p>
            </div>
          )}
        </div>
      )}
      
      {/* Odpolední svačina */}
      {menu.snack_afternoon?.name && menu.snack_afternoon.name !== "—" && (() => {
        const eatenKey = `${dateKey}_snack_afternoon`;
        const eaten = isEaten(eatenKey);
        return (
          <div className={`bg-white rounded-2xl p-4 border-2 transition-all ${
            eaten ? "border-emerald-300 bg-emerald-50/30" : "border-stone-200"
          }`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center">
                  <Cookie size={16} className="text-pink-600" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-stone-500">Odpolední sváčina</p>
                  <p className="text-xs text-stone-400">15:00</p>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-bold flex items-center gap-1">
                <Star size={10} /> 2 b
              </span>
            </div>
            <h3 className="font-bold text-stone-900 mb-1">{menu.snack_afternoon.name}</h3>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mb-3">
              <p className="text-xs text-amber-900 leading-relaxed"><strong>Proč:</strong> {menu.snack_afternoon.why}</p>
            </div>
            {!eaten ? (
              <button onClick={() => onAccept(menu.snack_afternoon, "snack_afternoon", 2)}
                className="w-full px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-1">
                <Check size={12} /> Splněno (+2 b)
              </button>
            ) : (
              <div className="bg-emerald-100 border border-emerald-300 rounded-lg p-2 text-center">
                <p className="text-sm font-bold text-emerald-800">✅ SPLNĚNO! +2 bodů</p>
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}

function DayView({ targetDate, weekPlan, eatenMeals, setEatenMeals, points, setPoints, isToday, icsEvents }) {
  const dayIdx = (targetDate.getDay() === 0 ? 6 : targetDate.getDay() - 1);
  const dayPlan = weekPlan[dayIdx] || { activities: [{ type: "rest" }] };
  const activities = dayPlan.activities || [];
  
  const hasTraining = activities.some(a => ACTIVITY_TYPES[a.type]?.intensity >= 3);
  const isMatch = activities.some(a => a.type === "match");
  
  const [mealIndices, setMealIndices] = useState({});
  const [quote] = useState(getRandomQuote());
  const [fact] = useState(getRandomFact());
  
  const dateKey = formatDateKey(targetDate);
  const schoolMenu = getSchoolMenu(targetDate);
  
  const replaceM = (category) => {
    const allMeals = MEAL_DB[category] || [];
    const currentIdx = mealIndices[category] || 0;
    const nextIdx = (currentIdx + 1) % allMeals.length;
    setMealIndices({ ...mealIndices, [category]: nextIdx });
  };
  
  const acceptM = async (meal, category, customPoints) => {
    const key = `${dateKey}_${category}`;
    if (eatenMeals[key]) return;
    
    const updated = { ...eatenMeals, [key]: meal.id || meal.name };
    setEatenMeals(updated);
    await storageSet(STORAGE_KEYS.EATEN, updated);
    
    const monthKey = getCurrentMonthKey();
    const pts = customPoints || meal.points || 0;
    const newPoints = { ...points, [monthKey]: (points[monthKey] || 0) + pts };
    setPoints(newPoints);
    await storageSet(STORAGE_KEYS.POINTS, newPoints);
  };
  
  const isEaten = (keyOrCategory) => {
    if (keyOrCategory.includes("_")) {
      return !!eatenMeals[keyOrCategory];
    }
    return !!eatenMeals[`${dateKey}_${keyOrCategory}`];
  };
  
  const getMeal = (category) => {
    const allMeals = MEAL_DB[category] || [];
    if (allMeals.length === 0) return { meal: null, idx: 0 };
    const idx = mealIndices[category] || 0;
    return { meal: allMeals[idx % allMeals.length], idx };
  };
  
  const dateStr = targetDate.toLocaleDateString("cs-CZ", { weekday: "long", day: "numeric", month: "long" });
  
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 rounded-3xl p-6 text-white shadow-xl">
        <p className="text-sm opacity-90 mb-1">{isToday ? "Dnes — " : "Zítra — "}{dateStr}</p>
        <h2 className="text-3xl font-bold mb-3" style={{fontFamily: 'Georgia, serif'}}>
          {isToday ? "Dnešní" : "Zítřejší"} plán
        </h2>
        <div className="flex flex-wrap gap-2 mb-3">
          {activities.length === 0 ? (
            <span className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full text-sm">
              🛋️ Žádné aktivity z kalendáře
            </span>
          ) : activities.map((act, i) => (
            <ActivityBadge key={i} type={act.type} time={act.time} />
          ))}
        </div>
      </div>
      
      {/* Výzva k nahrání ICS pokud nejsou žádné události */}
      {(!icsEvents || icsEvents.length === 0) && (
        <div className="bg-blue-50 border-2 border-blue-300 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <Calendar className="text-blue-600 flex-shrink-0 mt-0.5" size={24} />
            <div>
              <p className="font-bold text-blue-900 mb-1">📅 Nahrajte kalendář pro reálné aktivity</p>
              <p className="text-sm text-blue-800 mb-2">
                Aplikace ještě nezná Bořkův rozvrh tréninků a zápasů. Jděte do záložky <strong>Kalendář</strong> a nahrajte ICS export z Google Calendaru. Plán se automaticky přizpůsobí.
              </p>
              <p className="text-xs text-blue-700 italic">
                Bez kalendáře aplikace neví, kdy má Bořek trénink, zápas nebo volno.
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Reálné události z ICS pro tento den */}
      {icsEvents && icsEvents.length > 0 && (() => {
        const expanded = expandRecurringEvents(icsEvents, 14);
        const todayEvents = getEventsForDate(expanded, targetDate);
        if (todayEvents.length === 0) return null;
        return (
          <div className="bg-white rounded-2xl p-4 border-2 border-blue-200">
            <h3 className="font-bold text-stone-900 mb-2 flex items-center gap-2 text-sm">
              <Calendar size={16} className="text-blue-500" />
              Z kalendáře
              <span className="text-xs text-stone-500 font-normal">({todayEvents.length})</span>
            </h3>
            <div className="space-y-1">
              {todayEvents.map((ev, i) => {
                const evDate = new Date(ev.date);
                const timeStr = `${String(evDate.getHours()).padStart(2,'0')}:${String(evDate.getMinutes()).padStart(2,'0')}`;
                const cancelled = isCancelled(ev.summary);
                const type = classifyEvent(ev.summary);
                const realType = cancelled ? "rest" : type;
                const info = ACTIVITY_TYPES[realType] || ACTIVITY_TYPES.light;
                
                return (
                  <div 
                    key={i} 
                    className={`flex items-center gap-2 text-sm rounded-lg px-2 py-1 ${
                      cancelled ? "bg-stone-100 opacity-60" : "bg-stone-50"
                    }`}
                  >
                    <span className="text-base">{cancelled ? "🚫" : info.emoji}</span>
                    <span className={`text-xs font-bold w-12 ${cancelled ? "line-through text-stone-400" : "text-stone-600"}`}>
                      {timeStr}
                    </span>
                    <span className={`flex-1 ${cancelled ? "line-through text-stone-500" : "text-stone-800"}`}>
                      {ev.summary.replace(/^(x\s|❌\s|✖\s|✗\s)/i, "")}
                    </span>
                    {cancelled && (
                      <span className="text-xs px-1.5 py-0.5 bg-stone-300 text-stone-700 rounded font-bold">
                        ZRUŠENO
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-stone-400 mt-2 italic">
              💡 Události s "X" nebo "❌" prefixem znamenají zrušeno (Bořek tam nejde).
            </p>
          </div>
        );
      })()}
      
      <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 rounded-2xl p-4 border-2 border-purple-200">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-2xl shadow-md flex-shrink-0">
            🎾
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-wide font-bold text-purple-700 mb-1">Carlos Alcaraz říká</p>
            <p className="text-sm text-stone-800 italic mb-2">"{quote}"</p>
            <p className="text-xs text-stone-600">💡 <strong>Věděl jsi?</strong> {fact}</p>
          </div>
        </div>
      </div>
      
      {isMatch && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <Trophy className="text-amber-600 flex-shrink-0 mt-0.5" size={24} />
            <div>
              <p className="font-bold text-amber-900 mb-1">🏆 ZÁPASOVÝ DEN!</p>
              <p className="text-sm text-amber-800">Dodržuj plán = lepší výkon!</p>
            </div>
          </div>
        </div>
      )}
      
      {hasTraining && !isMatch && (
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <Dumbbell className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-bold text-blue-900 mb-1">Tréninkový den 💪</p>
              <p className="text-sm text-blue-800">Pre-workout 60 min předem, regenerace do 30 min!</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Droplet className="text-rose-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="flex-1">
            <p className="font-bold text-rose-900 mb-1">Pitný režim 💧</p>
            <p className="text-sm text-rose-800 mb-2">
              Cíl: <strong>1.8 - 2 L vody</strong> {hasTraining && "(+ 500 ml na trénink)"}
            </p>
            <div className="bg-white rounded-lg p-2 mt-2">
              <p className="text-xs text-rose-900"><strong>🍋 Bořkova limonáda:</strong> 500 ml vody + půlka citronu + špetka soli + lžička medu</p>
              <p className="text-xs text-rose-700 mt-1">→ chutná, doplní minerály, ŽÁDNÉ KŘEČE v noci</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Snídaně */}
      <div className="grid gap-3 md:grid-cols-2">
        {(() => {
          const { meal, idx } = getMeal("breakfast");
          return (
            <MealCard 
              meal={meal} 
              category="breakfast"
              alternativeIndex={idx}
              onReplace={replaceM}
              onAccept={acceptM}
              isEaten={isEaten("breakfast")}
            />
          );
        })()}
      </div>
      
      {/* Školní jídelníček */}
      {schoolMenu && (
        <div>
          <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center gap-2" style={{fontFamily: 'Georgia, serif'}}>
            <School size={20} />
            Školní jídelníček (PORG)
          </h3>
          <SchoolMealCard 
            menu={schoolMenu}
            dateKey={dateKey}
            onAccept={acceptM}
            isEaten={isEaten}
          />
        </div>
      )}
      
      {/* Pre/Post workout + Večeře */}
      <div className="grid gap-3 md:grid-cols-2">
        {hasTraining && (
          <>
            {(() => {
              const { meal, idx } = getMeal("preworkout");
              return (
                <MealCard 
                  meal={meal} 
                  category="preworkout"
                  alternativeIndex={idx}
                  onReplace={replaceM}
                  onAccept={acceptM}
                  isEaten={isEaten("preworkout")}
                />
              );
            })()}
            {(() => {
              const { meal, idx } = getMeal("postworkout");
              return (
                <MealCard 
                  meal={meal} 
                  category="postworkout"
                  alternativeIndex={idx}
                  onReplace={replaceM}
                  onAccept={acceptM}
                  isEaten={isEaten("postworkout")}
                />
              );
            })()}
          </>
        )}
        {(() => {
          const { meal, idx } = getMeal("dinner");
          return (
            <MealCard 
              meal={meal} 
              category="dinner"
              alternativeIndex={idx}
              onReplace={replaceM}
              onAccept={acceptM}
              isEaten={isEaten("dinner")}
            />
          );
        })()}
        {(() => {
          const { meal, idx } = getMeal("evening_snack");
          return (
            <MealCard 
              meal={meal} 
              category="evening_snack"
              alternativeIndex={idx}
              onReplace={replaceM}
              onAccept={acceptM}
              isEaten={isEaten("evening_snack")}
            />
          );
        })()}
      </div>
    </div>
  );
}

function PointsView({ points, eatenMeals }) {
  const monthKey = getCurrentMonthKey();
  const monthPoints = points[monthKey] || 0;
  const level = getCurrentLevel(monthPoints);
  const nextLevel = getNextLevel(monthPoints);
  const progress = nextLevel.min !== level.min 
    ? ((monthPoints - level.min) / (nextLevel.min - level.min)) * 100 
    : 100;
  
  const goalPercent = (monthPoints / POINTS_RULES.goalThreshold) * 100;
  const goalReached = monthPoints >= POINTS_RULES.goalThreshold;
  
  const monthName = new Date().toLocaleDateString("cs-CZ", { month: "long", year: "numeric" });
  
  const dateKeys = Object.keys(eatenMeals).filter(k => k.startsWith(monthKey));
  const stats = {
    mealsCount: dateKeys.length,
    daysActive: new Set(dateKeys.map(k => k.split('_')[0])).size,
  };
  
  const levelGradients = {
    "Začátečník": "linear-gradient(135deg, #a8a29e, #57534e)",
    "Junior": "linear-gradient(135deg, #78716c, #44403c)",
    "Profík": "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    "Talent": "linear-gradient(135deg, #6366f1, #4338ca)",
    "Šampion": "linear-gradient(135deg, #a855f7, #d946ef)",
    "Hvězda": "linear-gradient(135deg, #f59e0b, #ea580c)",
    "Alcaraz Level": "linear-gradient(135deg, #ec4899, #f59e0b, #ef4444)",
  };
  
  return (
    <div className="space-y-4">
      {/* Level card */}
      <div className="rounded-3xl p-6 text-white shadow-xl"
           style={{ background: levelGradients[level.name] }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm opacity-90 mb-1">{monthName}</p>
            <h2 className="text-2xl font-bold" style={{fontFamily: 'Georgia, serif'}}>
              Tvoje úroveň
            </h2>
          </div>
          <div className="text-6xl">{level.badge}</div>
        </div>
        
        <div className="bg-white/20 backdrop-blur rounded-2xl p-4 mb-3">
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-3xl font-bold">{monthPoints} b</p>
            <p className="text-sm opacity-90">/ {POINTS_RULES.monthlyMax} max</p>
          </div>
          <p className="text-xl font-bold">{level.name}</p>
          <p className="text-sm opacity-90 mb-2">Hraješ jako: {level.player}</p>
          <p className="text-xs opacity-80 italic mb-2">{level.desc}</p>
          
          <div className="h-3 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
          {nextLevel.min > level.min && (
            <p className="text-xs opacity-90 mt-2">
              Do {nextLevel.name} {nextLevel.badge}: <strong>{nextLevel.min - monthPoints} bodů</strong>
            </p>
          )}
        </div>
      </div>
      
      {/* 80% cíl */}
      <div className={`rounded-2xl p-4 border-2 ${
        goalReached ? "bg-emerald-50 border-emerald-400" : "bg-amber-50 border-amber-300"
      }`}>
        <div className="flex items-start gap-3">
          <Target className={goalReached ? "text-emerald-600" : "text-amber-600"} size={24} />
          <div className="flex-1">
            <p className="font-bold text-stone-900 mb-1">
              {goalReached ? "🎯 CÍL DOSAŽEN!" : `Cíl: ${POINTS_RULES.goalThreshold} bodů (80%)`}
            </p>
            <p className="text-sm text-stone-700 mb-2">
              {goalReached 
                ? "Bořku, jsi na úrovni TOP 5 hráčů světa! Skvělá práce 🏆"
                : `Chybí ti ${POINTS_RULES.goalThreshold - monthPoints} bodů do "Hvězdy" (TOP 5).`
              }
            </p>
            <div className="h-3 bg-white rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all ${
                  goalReached ? "bg-emerald-500" : "bg-amber-500"
                }`}
                style={{ width: `${Math.min(100, goalPercent)}%` }}
              />
            </div>
            <p className="text-xs text-stone-600 mt-1">{Math.round(goalPercent)}% z cíle 80 b</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-stone-200">
          <p className="text-xs text-stone-500 uppercase tracking-wide font-bold mb-1">Splněných úkolů</p>
          <p className="text-2xl font-bold text-stone-900">{stats.mealsCount}</p>
          <p className="text-xs text-stone-500">tento měsíc</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200">
          <p className="text-xs text-stone-500 uppercase tracking-wide font-bold mb-1">Aktivních dní</p>
          <p className="text-2xl font-bold text-stone-900">{stats.daysActive}</p>
          <p className="text-xs text-stone-500">tento měsíc</p>
        </div>
      </div>
      
      {/* ATP žebříček */}
      <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
        <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Crown size={18} className="text-amber-500" />
          Tenisový žebříček
        </h3>
        <p className="text-xs text-stone-500 mb-3">Každý level odpovídá úrovni profi tenisty.</p>
        <div className="space-y-2">
          {ATP_LEVELS.map((l, i) => {
            const isCurrent = level.name === l.name;
            const isPassed = monthPoints >= l.min;
            return (
              <div 
                key={i}
                className={`flex items-center gap-3 p-3 rounded-xl ${
                  isCurrent 
                    ? "bg-amber-50 border-2 border-amber-300" 
                    : l.isGoal
                    ? "bg-orange-50 border-2 border-orange-300"
                    : isPassed
                    ? "bg-emerald-50 border border-emerald-200"
                    : "bg-stone-50 border border-stone-200"
                }`}
              >
                <span className="text-3xl">{l.badge}</span>
                <div className="flex-1">
                  <p className="font-bold text-stone-900">{l.name}</p>
                  <p className="text-xs text-stone-500">
                    {l.min}{l.max < 999 ? `–${l.max}` : "+"} b • {l.player}
                  </p>
                  <p className="text-xs text-stone-400 italic">{l.desc}</p>
                </div>
                {isCurrent && (
                  <span className="text-xs px-2 py-1 bg-amber-500 text-white rounded-full font-bold">
                    TY!
                  </span>
                )}
                {l.isGoal && !isCurrent && (
                  <span className="text-xs px-2 py-1 bg-orange-500 text-white rounded-full font-bold">
                    CÍL
                  </span>
                )}
                {isPassed && !isCurrent && !l.isGoal && (
                  <Check size={20} className="text-emerald-600" />
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Aktuální TOP 10 */}
      <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
        <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Trophy size={18} className="text-amber-500" />
          Aktuální TOP 10 ATP (květen 2026)
        </h3>
        <div className="space-y-1">
          {ATP_TOP10_2026.map(p => (
            <div key={p.rank} className={`flex items-center gap-3 p-2 rounded-lg ${
              p.isHero ? "bg-amber-50 border border-amber-300" : "hover:bg-stone-50"
            }`}>
              <span className="font-bold text-stone-700 w-6">{p.rank}.</span>
              <span className="text-xl">{p.country}</span>
              <span className={`flex-1 ${p.isHero ? "font-bold text-amber-900" : "text-stone-700"}`}>
                {p.name}
              </span>
              {p.isHero && <span className="text-xs px-2 py-0.5 bg-amber-500 text-white rounded-full">Bořkův hrdina</span>}
            </div>
          ))}
        </div>
      </div>
      
      {/* Výzvy */}
      <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
        <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Target size={18} className="text-blue-500" />
          Týdenní výzvy
        </h3>
        <div className="space-y-2">
          {POINTS_RULES.challenges.map(ch => (
            <div key={ch.id} className="bg-stone-50 rounded-xl p-3 border border-stone-200">
              <div className="flex items-start justify-between mb-1">
                <div className="flex-1">
                  <p className="font-bold text-stone-900">{ch.name}</p>
                  <p className="text-xs text-stone-600">{ch.desc}</p>
                </div>
                <span className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-full font-bold flex items-center gap-1">
                  <Star size={10} />
                  {ch.points}
                </span>
              </div>
              <div className="h-2 bg-stone-200 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-amber-400" style={{ width: "0%" }} />
              </div>
              <p className="text-xs text-stone-500 mt-1">0 / {ch.target}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SchoolView() {
  const today = new Date();
  const days = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const menu = getSchoolMenu(d);
    if (menu) days.push({ date: d, menu });
  }
  
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-orange-400 to-rose-400 rounded-2xl p-5 text-white">
        <h2 className="text-2xl font-bold mb-2" style={{fontFamily: 'Georgia, serif'}}>
          📋 Škola — PORG (5.C)
        </h2>
        <p className="text-sm opacity-90">Rozvrh + jídelníček • 2 týdny dopředu</p>
      </div>
      
      <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
        <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          🕘 Rozvrh hodin (5.C)
        </h3>
        <div className="space-y-2">
          {Object.entries(SCHOOL_SCHEDULE).map(([day, info]) => {
            const lessonCount = info.lessons.filter(l => l).length;
            return (
              <div key={day} className="flex items-center gap-3 bg-stone-50 rounded-lg p-2">
                <div className="w-12 h-12 rounded-lg bg-amber-400 text-white font-bold flex items-center justify-center">
                  {day}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-stone-500">{lessonCount} hodin</p>
                  <p className="text-sm font-medium text-stone-800">
                    {info.lessons.filter(l => l).join(" • ")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-stone-500">Konec</p>
                  <p className="text-sm font-bold text-amber-600">{info.end}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-3 bg-blue-50 rounded-lg p-2">
          <p className="text-xs text-blue-800">
            💡 <strong>Po škole jde Bořek na oběd (12:30-13:30)</strong>. Doporučujeme po dohodě s rozvrhem aktivit (záložka Týden) si dát hlavní jídlo ve školní jídelně.
          </p>
        </div>
      </div>
      
      {days.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center border border-stone-200">
          <p className="text-stone-500">Žádný jídelníček v této době.</p>
        </div>
      ) : days.map((d, i) => {
        const dateStr = d.date.toLocaleDateString("cs-CZ", { weekday: "long", day: "numeric", month: "long" });
        const isToday = formatDateKey(d.date) === formatDateKey(today);
        
        return (
          <div key={i} className={`bg-white rounded-2xl p-4 border-2 ${
            isToday ? "border-amber-400" : "border-stone-200"
          }`}>
            <div className="flex items-center justify-between mb-3">
              <p className="font-bold text-stone-900 capitalize">{dateStr}</p>
              {isToday && <span className="text-xs px-2 py-1 bg-amber-500 text-white rounded-full font-bold">DNES</span>}
            </div>
            
            {d.menu.note && (
              <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-2 mb-3">
                <p className="text-sm font-medium text-amber-900">{d.menu.note}</p>
              </div>
            )}
            
            <div className="space-y-2">
              {d.menu.snack_morning?.name !== "—" && (
                <div className="text-sm">
                  <span className="text-xs text-stone-500 uppercase tracking-wide font-bold">🌅 Sváčina:</span>
                  <span className="ml-2 text-stone-700">{d.menu.snack_morning.name}</span>
                </div>
              )}
              {d.menu.soup?.name !== "—" && (
                <div className="text-sm">
                  <span className="text-xs text-stone-500 uppercase tracking-wide font-bold">🥣 Polévka:</span>
                  <span className="ml-2 text-stone-700">{d.menu.soup.name}</span>
                </div>
              )}
              {[1, 2, 3].map(n => {
                const lunch = d.menu[`lunch${n}`];
                if (!lunch || lunch.name === "—") return null;
                const isRecommended = d.menu.recommendation === `lunch${n}`;
                return (
                  <div key={n} className={`text-sm rounded-lg p-2 ${
                    isRecommended ? "bg-emerald-50 border border-emerald-200" : "bg-stone-50"
                  }`}>
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-bold text-stone-600">Oběd {n}:</span>
                      <span className="flex-1 text-stone-800">{lunch.name}</span>
                      {lunch.borek && <span className="text-xs text-amber-600 font-bold">{lunch.borek}</span>}
                      {isRecommended && <span className="text-xs px-1.5 py-0.5 bg-emerald-500 text-white rounded font-bold">DOPORUČENO</span>}
                    </div>
                    {lunch.why && (
                      <p className="text-xs text-stone-500 mt-1 italic">{lunch.why}</p>
                    )}
                  </div>
                );
              })}
              {d.menu.snack_afternoon?.name !== "—" && (
                <div className="text-sm">
                  <span className="text-xs text-stone-500 uppercase tracking-wide font-bold">🍪 Sváčina:</span>
                  <span className="ml-2 text-stone-700">{d.menu.snack_afternoon.name}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AlcarazView() {
  return (
    <div className="space-y-4">
      <div className="rounded-3xl p-6 text-white shadow-xl overflow-hidden relative"
           style={{ background: "linear-gradient(135deg, #ec4899, #f59e0b, #ef4444)" }}>
        <div className="relative z-10">
          <p className="text-sm opacity-90 mb-1">Tvůj hrdina</p>
          <h2 className="text-4xl font-bold mb-1" style={{fontFamily: 'Georgia, serif'}}>
            Carlos Alcaraz 🎾
          </h2>
          <p className="text-sm opacity-90 mb-3">{ALCARAZ_STATS.ranking}</p>
          
          <div className="bg-white/20 backdrop-blur rounded-2xl p-4">
            <p className="text-xs uppercase tracking-wide opacity-90 mb-1">Aktuální rekord 2026</p>
            <p className="font-bold text-xl">👑 NEJMLADŠÍ s Career Grand Slamem!</p>
            <p className="text-xs opacity-90 mt-1">Ve 22 letech vyhrál všechny 4 nejdůležitější turnaje světa.</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl p-4 border-2 border-amber-300">
        <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Trophy size={18} className="text-amber-500" />
          7 Grand Slamů 🏆
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {ALCARAZ_STATS.grandSlams.map((gs, i) => (
            <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-3 border border-amber-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-stone-500">{gs.year}</p>
                  <p className="font-bold text-stone-900 text-sm">{gs.tournament}</p>
                </div>
                <span className="text-2xl">{gs.emoji}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
        <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Award size={18} className="text-purple-500" />
          Rekordy
        </h3>
        <div className="space-y-2">
          {ALCARAZ_STATS.records.map((r, i) => (
            <div key={i} className="flex items-start gap-2 bg-stone-50 rounded-xl p-3">
              <Star size={14} className="text-amber-500 flex-shrink-0 mt-1" />
              <p className="text-sm text-stone-700">{r}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 border-2 border-emerald-200">
        <h3 className="font-bold text-emerald-900 mb-3 flex items-center gap-2">
          🎾 Jak Alcaraz jí?
        </h3>
        <div className="space-y-3">
          {[
            { title: "Snídaně před zápasem", food: "Ovesná kaše s ovocem a medem", note: "→ pomalá energie na 4 hod tenisu" },
            { title: "Oběd", food: "Těstoviny s rajčaty a kuřecím", note: "→ sacharidy + bílkoviny" },
            { title: "Po tréninku (do 30 min!)", food: "Bílkoviny + sacharidy", note: "→ Bořkova verze: kakao + rohlík se šunkou" },
            { title: "Voda denně", food: "3-4 LITRY", note: "→ Bořkův cíl: 1.8-2L" },
            { title: "Sladké", food: "JEN PO ZÁPASE nebo o víkendu", note: "→ disciplína = výsledky" },
            { title: "Ryba", food: "2× týdně minimum", note: "→ omega-3 pro mozek a svaly" },
          ].map((tip, i) => (
            <div key={i} className="bg-white rounded-xl p-3">
              <p className="text-xs uppercase tracking-wide font-bold text-emerald-700 mb-1">{tip.title}</p>
              <p className="text-sm font-bold text-stone-900">{tip.food}</p>
              <p className="text-xs text-stone-600 mt-1">{tip.note}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-200">
        <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
          <MessageCircle size={18} />
          Alcarazovy citáty
        </h3>
        <div className="space-y-2">
          {ALCARAZ_QUOTES.slice(0, 6).map((q, i) => (
            <div key={i} className="bg-white rounded-xl p-3 border border-purple-100">
              <p className="text-sm italic text-stone-800">"{q}"</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-4 border-2 border-amber-300">
        <div className="flex items-start gap-3">
          <Sparkles className="text-amber-600 flex-shrink-0 mt-0.5" size={24} />
          <div>
            <p className="font-bold text-amber-900 mb-1">Bořku, věděl jsi?</p>
            <p className="text-sm text-amber-800">
              Když Alcarazovi bylo {BOREK_PROFILE.age} let (tobě teď), trénoval už 7 let v akademii Juana Carlose Ferrera v Murcii. Dnes je <strong>nejmladší hráč v historii s Career Grand Slamem</strong>. Disciplína v jídle, vodě a tréninku se vyplácí. 💪
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WeekView({ weekPlan, setWeekPlan, icsEvents }) {
  const [editingDay, setEditingDay] = useState(null);
  const [syncing, setSyncing] = useState(false);
  
  const updateActivity = async (dayIdx, activities) => {
    const newPlan = { ...weekPlan, [dayIdx]: { activities } };
    setWeekPlan(newPlan);
    await storageSet(STORAGE_KEYS.WEEK_PLAN, newPlan);
  };
  
  const syncFromCalendar = async () => {
    if (!icsEvents || icsEvents.length === 0) return;
    setSyncing(true);
    const newPlan = computeWeekPlanFromICS(icsEvents);
    setWeekPlan(newPlan);
    await storageSet(STORAGE_KEYS.WEEK_PLAN, newPlan);
    setTimeout(() => setSyncing(false), 800);
  };
  
  return (
    <div className="space-y-3">
      <div className="bg-stone-50 rounded-2xl p-4">
        <h2 className="text-lg font-bold mb-1" style={{fontFamily: 'Georgia, serif'}}>Týdenní plán aktivit</h2>
        <p className="text-sm text-stone-600">Klikni na den pro úpravu. Změny se ukládají automaticky.</p>
      </div>
      
      {icsEvents && icsEvents.length > 0 && (
        <button
          onClick={syncFromCalendar}
          disabled={syncing}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:opacity-60 text-white rounded-2xl p-4 shadow-md transition-all"
        >
          <div className="flex items-center justify-center gap-3">
            <RefreshCw size={20} className={syncing ? "animate-spin" : ""} />
            <div className="text-left">
              <p className="font-bold">{syncing ? "Synchronizuji..." : "🔄 Synchronizovat z kalendáře"}</p>
              <p className="text-xs opacity-90">Přepíše plán podle nahraného ICS</p>
            </div>
          </div>
        </button>
      )}
      
      {(!icsEvents || icsEvents.length === 0) && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <Calendar className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-bold text-amber-900 mb-1">📅 Není nahraný kalendář</p>
              <p className="text-sm text-amber-800">
                Nahrajte ICS export v záložce <strong>Kalendář</strong>, nebo přidejte aktivity ručně níže (klikněte "Upravit").
              </p>
            </div>
          </div>
        </div>
      )}
      
      {DAYS_LONG.map((dayName, idx) => {
        const day = weekPlan[idx] || { activities: [] };
        const isEditing = editingDay === idx;
        const isToday = getCurrentDayIndex() === idx;
        
        return (
          <div 
            key={idx}
            className={`bg-white rounded-2xl p-4 border-2 transition-all ${
              isToday ? "border-amber-400 shadow-md" : "border-stone-200"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                  isToday ? "bg-amber-400 text-white" : "bg-stone-100 text-stone-700"
                }`}>
                  {DAYS_CS[idx]}
                </div>
                <div>
                  <p className="font-bold text-stone-900">{dayName}</p>
                  {isToday && <p className="text-xs text-amber-600 font-medium">Dnes</p>}
                </div>
              </div>
              <button
                onClick={() => setEditingDay(isEditing ? null : idx)}
                className="px-3 py-1.5 text-sm bg-stone-100 hover:bg-stone-200 rounded-lg flex items-center gap-1"
              >
                {isEditing ? <Save size={14} /> : <Edit3 size={14} />}
                {isEditing ? "Hotovo" : "Upravit"}
              </button>
            </div>
            
            {!isEditing ? (
              <div className="flex flex-wrap gap-2">
                {day.activities.length === 0 ? (
                  <span className="text-sm text-stone-400">Žádné aktivity</span>
                ) : day.activities.map((act, i) => (
                  <ActivityBadge key={i} type={act.type} time={act.time} />
                ))}
              </div>
            ) : (
              <DayEditor 
                activities={day.activities}
                onChange={(acts) => updateActivity(idx, acts)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function DayEditor({ activities, onChange }) {
  const addActivity = (type) => onChange([...activities, { type, time: "" }]);
  const removeActivity = (i) => onChange(activities.filter((_, idx) => idx !== i));
  const updateTime = (i, time) => {
    const newActs = [...activities];
    newActs[i] = { ...newActs[i], time };
    onChange(newActs);
  };
  
  return (
    <div className="space-y-3">
      <div className="space-y-2">
        {activities.map((act, i) => (
          <div key={i} className="flex items-center gap-2 bg-stone-50 rounded-lg p-2">
            <ActivityBadge type={act.type} />
            <input
              type="text"
              placeholder="čas (např. 16:00-17:30)"
              value={act.time || ""}
              onChange={(e) => updateTime(i, e.target.value)}
              className="flex-1 px-2 py-1 text-sm border border-stone-200 rounded"
            />
            <button onClick={() => removeActivity(i)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
      <div>
        <p className="text-xs text-stone-500 mb-2">Přidat aktivitu:</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(ACTIVITY_TYPES).map(([key, info]) => (
            <button
              key={key}
              onClick={() => addActivity(key)}
              className="px-3 py-1.5 text-xs rounded-full border border-stone-200 hover:bg-stone-100 flex items-center gap-1"
            >
              <span>{info.emoji}</span>
              <span>{info.label}</span>
              <Plus size={12} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CalendarView({ icsEvents, setIcsEvents, weekPlan, setWeekPlan, lastUpdate, setLastUpdate }) {
  const calendarUrl = "https://calendar.google.com/calendar/embed?src=2da20edbc70c37cdfaa222e8cdba96503d785a8fefbe87c9eee096bdd79dfd24%40group.calendar.google.com&ctz=Europe%2FPrague";
  const [uploading, setUploading] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const [error, setError] = useState(null);
  
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploading(true);
    setError(null);
    try {
      const text = await file.text();
      if (!text.includes("BEGIN:VCALENDAR")) {
        setError("Soubor neobsahuje platný iCalendar formát.");
        setUploading(false);
        return;
      }
      const parsed = parseICS(text);
      
      setIcsEvents(parsed);
      await storageSet(STORAGE_KEYS.ICS_EVENTS, parsed);
      const now = new Date().toISOString();
      setLastUpdate(now);
      await storageSet(STORAGE_KEYS.ICS_LAST_UPDATE, now);
      
      // Automaticky aktualizuj týdenní plán
      autoSyncWeekPlan(parsed);
    } catch (err) {
      setError("Chyba při čtení souboru: " + err.message);
    }
    setUploading(false);
  };
  
  const autoSyncWeekPlan = async (events) => {
    const newPlan = computeWeekPlanFromICS(events);
    setWeekPlan(newPlan);
    await storageSet(STORAGE_KEYS.WEEK_PLAN, newPlan);
  };
  
  const expanded = icsEvents ? expandRecurringEvents(icsEvents, 14) : [];
  const upcoming = expanded.filter(ev => new Date(ev.date) >= new Date()).slice(0, 30);
  
  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-2" style={{fontFamily: 'Georgia, serif'}}>
          📅 Bořkův kalendář
        </h2>
        <p className="text-sm opacity-90 mb-3">
          Automatická synchronizace s týdenním plánem.
        </p>
        
        <label className="block bg-white/20 hover:bg-white/30 backdrop-blur rounded-xl p-3 cursor-pointer transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center">
              <RefreshCw size={18} className={uploading ? "animate-spin" : ""} />
            </div>
            <div className="flex-1">
              <p className="font-bold">{uploading ? "Načítám..." : "Aktualizovat z Google Calendar"}</p>
              <p className="text-xs opacity-90">Nahrát ICS soubor (export z kalendáře)</p>
            </div>
          </div>
          <input 
            type="file" 
            accept=".ics,text/calendar" 
            className="hidden"
            onChange={handleFileUpload}
            disabled={uploading}
          />
        </label>
        
        {lastUpdate && (
          <p className="text-xs opacity-80 mt-2">
            Poslední aktualizace: {new Date(lastUpdate).toLocaleString("cs-CZ")}
          </p>
        )}
        
        {error && (
          <div className="mt-2 bg-rose-500/30 rounded-lg p-2">
            <p className="text-sm">⚠️ {error}</p>
          </div>
        )}
      </div>
      
      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Info className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-amber-900 space-y-2">
            <p className="font-bold">📋 Jak aktualizovat kalendář:</p>
            <ol className="list-decimal list-inside space-y-1 text-xs">
              <li>Otevři <strong>Google Calendar</strong> v prohlížeči</li>
              <li>V pravém horním rohu: ⚙️ → <strong>Nastavení</strong></li>
              <li>Vlevo vyber kalendář <strong>"Bořík"</strong></li>
              <li>Sjeď dolů → <strong>"Exportovat kalendář"</strong> → stáhne ICS</li>
              <li>Sem nahraj ICS soubor (tlačítko nahoře)</li>
            </ol>
            <p className="text-xs italic mt-2">
              Aplikace automaticky rozezná: 🎾 tenis, ⚽ fotbal, 🏆 mistráky/zápasy. Doučování ignoruje.
            </p>
          </div>
        </div>
      </div>
      
      <div className="bg-purple-50 border border-purple-300 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="text-purple-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-purple-900 space-y-2">
            <p className="font-bold">🧠 Co aplikace ví:</p>
            <ul className="space-y-1 text-xs">
              <li>🚫 <strong>"X" nebo "❌" prefix</strong> = událost je zrušená (Bořek tam nejde). Typicky pátek odpoledne — místo fotbalu jde na tenis.</li>
              <li>🎾 <strong>Pondělí: tenis místo TV</strong> — Bořek je ve škole 8:00-10:00, pak odchází na 2h tenisového tréninku (10:00-12:00) a vrací se zpět do školy.</li>
              <li>🏆 <strong>Mistráky a zápasy</strong> = 2× body za snídani + speciální plán</li>
              <li>📚 <strong>Doučování (AJ, ČJ, MAT)</strong> = ignorováno (není sport)</li>
            </ul>
          </div>
        </div>
      </div>
      
      {icsEvents && icsEvents.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
          <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
            <Calendar size={18} className="text-blue-500" />
            Nadcházející události ({upcoming.length})
          </h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {upcoming.length === 0 ? (
              <p className="text-sm text-stone-400 italic">Žádné nadcházející události.</p>
            ) : upcoming.map((ev, i) => {
              const evDate = new Date(ev.date);
              const cancelled = isCancelled(ev.summary);
              const type = classifyEvent(ev.summary);
              const realType = cancelled ? "rest" : type;
              const info = ACTIVITY_TYPES[realType] || ACTIVITY_TYPES.light;
              const dateStr = evDate.toLocaleDateString("cs-CZ", { weekday: "short", day: "numeric", month: "numeric" });
              const timeStr = `${String(evDate.getHours()).padStart(2,'0')}:${String(evDate.getMinutes()).padStart(2,'0')}`;
              
              return (
                <div 
                  key={i} 
                  className={`flex items-center gap-3 p-2 rounded-lg ${
                    cancelled ? "bg-stone-100 opacity-60" : "bg-stone-50"
                  }`}
                >
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: cancelled ? "#e7e5e4" : info.color + "20" }}
                  >
                    <span className="text-lg">{cancelled ? "🚫" : info.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${cancelled ? "line-through text-stone-500" : "text-stone-900"}`}>
                      {ev.summary.replace(/^(x\s|❌\s|✖\s|✗\s)/i, "")}
                    </p>
                    <p className="text-xs text-stone-500">
                      {dateStr} • {timeStr}
                      {cancelled && <span className="ml-2 px-1.5 py-0.5 bg-stone-300 text-stone-700 rounded font-bold">ZRUŠENO</span>}
                      {!cancelled && type === "match" && <span className="ml-2 px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded font-bold">ZÁPAS</span>}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <p className="text-sm font-bold text-blue-900 mb-1">💡 Proč ne automatická synchronizace?</p>
        <p className="text-xs text-blue-800">
          Tato aplikace běží v sandboxu Claude.ai a Google Calendar API vyžaduje OAuth přihlášení, které z artefaktu nelze provést. Ruční ICS upload (1× týdně) je nejspolehlivější řešení. Až bude MCP konektor v desktop appce stabilní, půjde to plně automaticky.
        </p>
      </div>
      
      <div className="bg-white rounded-2xl overflow-hidden border-2 border-stone-200" style={{height: "500px"}}>
        <iframe src={calendarUrl} className="w-full h-full border-0" title="Bořkův kalendář" />
      </div>
    </div>
  );
}

function ProfileView({ profileData, setProfileData }) {
  const [editing, setEditing] = useState(false);
  const [tempHeight, setTempHeight] = useState(profileData.height || BOREK_PROFILE.height);
  const [tempWeight, setTempWeight] = useState(profileData.weight || BOREK_PROFILE.weight);
  
  const saveProfile = async () => {
    const updated = { ...profileData, height: parseInt(tempHeight), weight: parseFloat(tempWeight) };
    setProfileData(updated);
    await storageSet(STORAGE_KEYS.PROFILE_DATA, updated);
    setEditing(false);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-stone-900 to-stone-700 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm opacity-70 mb-1">Profil</p>
            <h2 className="text-3xl font-bold" style={{fontFamily: 'Georgia, serif'}}>
              {BOREK_PROFILE.name}
            </h2>
            <p className="text-stone-300 mt-1">{BOREK_PROFILE.age} let • {BOREK_PROFILE.sports.join(" + ")}</p>
            <p className="text-purple-300 text-sm mt-1">Hrdina: 🎾 {BOREK_PROFILE.hero}</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-amber-400 flex items-center justify-center text-3xl font-bold text-stone-900">
            B
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mt-4">
          {!editing ? (
            <>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-xs opacity-70">Výška</p>
                <p className="text-lg font-bold">{profileData.height || BOREK_PROFILE.height} cm</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-xs opacity-70">Váha</p>
                <p className="text-lg font-bold">{profileData.weight || BOREK_PROFILE.weight} kg</p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-white/10 rounded-xl p-3">
                <label className="text-xs opacity-70 block mb-1">Výška (cm)</label>
                <input type="number" value={tempHeight} onChange={e => setTempHeight(e.target.value)}
                  className="w-full bg-white/20 px-2 py-1 rounded text-white" />
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <label className="text-xs opacity-70 block mb-1">Váha (kg)</label>
                <input type="number" step="0.5" value={tempWeight} onChange={e => setTempWeight(e.target.value)}
                  className="w-full bg-white/20 px-2 py-1 rounded text-white" />
              </div>
            </>
          )}
        </div>
        
        <div className="mt-3 text-right">
          {!editing ? (
            <button onClick={() => setEditing(true)} className="text-xs px-3 py-1 bg-white/20 rounded-lg hover:bg-white/30">
              Upravit
            </button>
          ) : (
            <div className="flex gap-2 justify-end">
              <button onClick={() => setEditing(false)} className="text-xs px-3 py-1 bg-white/10 rounded-lg">Zrušit</button>
              <button onClick={saveProfile} className="text-xs px-3 py-1 bg-amber-400 text-stone-900 font-bold rounded-lg">Uložit</button>
            </div>
          )}
        </div>
      </div>
      
      <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
        <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Sparkles size={18} className="text-amber-500" />
          DNA insighty
        </h3>
        <div className="grid gap-2 md:grid-cols-2">
          {[
            { icon: Trophy, title: "Sportovní typ", value: "smíšený (jako Alcaraz!)", color: "amber",
              detail: "Rychlá regenerace. Večerní typ — nejlepší trénink odpoledne." },
            { icon: AlertCircle, title: "Riziko zranění", value: "vyšší (měkké tkáně)", color: "orange",
              detail: "Vit C, bílkoviny, železo pro kolagen." },
            { icon: Bone, title: "Zdraví kostí", value: "VYSOKÁ priorita", color: "stone",
              detail: "Vápník (mléko, mák, Termix), vit D." },
            { icon: Brain, title: "Methylace (B-vit)", value: "VYSOKÁ priorita", color: "purple",
              detail: "Listová zelenina, vejce (cholin!)." },
            { icon: Heart, title: "Lipidy / APOE E4", value: "VYSOKÁ priorita", color: "rose",
              detail: "Omega-3 (ryby) 2-3× týdně." },
            { icon: Zap, title: "Chuť na sladké", value: "Vyšší (DNA)", color: "yellow",
              detail: "Vyhýbat se rafinovanému cukru." },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="bg-stone-50 rounded-xl p-3">
                <div className="flex items-start gap-2 mb-1">
                  <Icon size={16} className={`text-${card.color}-600 flex-shrink-0 mt-0.5`} />
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-wide font-semibold text-stone-500">{card.title}</p>
                    <p className="font-bold text-stone-900 text-sm">{card.value}</p>
                  </div>
                </div>
                <p className="text-xs text-stone-600 ml-6">{card.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
      
      <PreferenceList 
        title="MILUJE"
        icon={Heart}
        color="emerald"
        items={profileData.loves || BOREK_PROFILE.preferences.loves}
        onChange={async (newItems) => {
          const updated = { ...profileData, loves: newItems };
          setProfileData(updated);
          await storageSet(STORAGE_KEYS.PROFILE_DATA, updated);
        }}
        placeholder="Co máš ještě rád? (např. 'palačinky')"
      />
      
      <PreferenceList 
        title="NESNÁŠÍ"
        icon={X}
        color="rose"
        items={profileData.dislikes || BOREK_PROFILE.preferences.dislikes}
        onChange={async (newItems) => {
          const updated = { ...profileData, dislikes: newItems };
          setProfileData(updated);
          await storageSet(STORAGE_KEYS.PROFILE_DATA, updated);
        }}
        placeholder="Co nesnášíš? (např. 'cibule')"
      />
    </div>
  );
}

function PreferenceList({ title, icon: Icon, color, items, onChange, placeholder }) {
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState("");
  
  const colorMap = {
    emerald: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-900", 
               itemBg: "bg-white", itemText: "text-emerald-700", itemBorder: "border-emerald-200",
               btnBg: "bg-emerald-500 hover:bg-emerald-600" },
    rose: { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-900",
            itemBg: "bg-white", itemText: "text-rose-700", itemBorder: "border-rose-200",
            btnBg: "bg-rose-500 hover:bg-rose-600" },
  };
  const c = colorMap[color];
  
  const addItem = () => {
    const trimmed = newItem.trim();
    if (!trimmed) return;
    if (items.includes(trimmed)) {
      setNewItem("");
      return;
    }
    onChange([...items, trimmed]);
    setNewItem("");
    setAdding(false);
  };
  
  const removeItem = (item) => {
    onChange(items.filter(i => i !== item));
  };
  
  return (
    <div className={`${c.bg} rounded-2xl p-4 border-2 ${c.border}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className={`font-bold ${c.text} flex items-center gap-2`}>
          <Icon size={18} />
          {title}
          <span className="text-xs opacity-60 font-normal">({items.length})</span>
        </h3>
        <button
          onClick={() => setAdding(!adding)}
          className={`${c.btnBg} text-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm transition-colors`}
        >
          {adding ? <X size={16} /> : <Plus size={16} />}
        </button>
      </div>
      
      {adding && (
        <div className="flex gap-2 mb-3 bg-white rounded-lg p-2 border border-stone-200">
          <input 
            type="text" 
            value={newItem} 
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addItem()}
            placeholder={placeholder}
            autoFocus
            className="flex-1 px-2 py-1 text-sm border-0 focus:outline-none"
          />
          <button
            onClick={addItem}
            disabled={!newItem.trim()}
            className={`${c.btnBg} disabled:bg-stone-300 text-white px-3 py-1 rounded text-sm font-medium`}
          >
            Přidat
          </button>
        </div>
      )}
      
      <div className="flex flex-wrap gap-2">
        {items.length === 0 ? (
          <p className="text-sm text-stone-400 italic">Zatím nic nepřidáno. Klikni na +</p>
        ) : items.map(item => (
          <div 
            key={item} 
            className={`group ${c.itemBg} ${c.itemText} rounded-full text-sm border ${c.itemBorder} flex items-center gap-1 pl-3 pr-1 py-1 transition-all hover:shadow-sm`}
          >
            <span>{item}</span>
            <button
              onClick={() => removeItem(item)}
              className="w-5 h-5 rounded-full hover:bg-stone-200 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity"
              title="Smazat"
            >
              <X size={10} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatView({ messages, setMessages }) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  const send = async () => {
    if (!input.trim()) return;
    const newMsg = { role: "user", text: input, time: new Date().toISOString() };
    const newMessages = [...messages, newMsg];
    setMessages(newMessages);
    setInput("");
    
    setTimeout(async () => {
      const response = generateResponse(input);
      const botMsg = { role: "bot", text: response, time: new Date().toISOString() };
      const updated = [...newMessages, botMsg];
      setMessages(updated);
      await storageSet(STORAGE_KEYS.CHAT_HISTORY, updated);
    }, 500);
  };
  
  const quickQuestions = [
    "Co k snídani na zápas?",
    "Bořek nechce vajíčka",
    "Co po fotbale?",
    "Pomoc na noční křeče",
    "Jak mu dát víc zeleniny?",
    "Kolik by měl pít?",
  ];
  
  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl border-2 border-stone-200 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-400 to-orange-400 p-4 text-white">
        <h2 className="font-bold flex items-center gap-2">
          <MessageCircle size={18} />
          Chat poradce
        </h2>
        <p className="text-sm opacity-90">Aplikace zná Bořkovo DNA i preference.</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <Sparkles className="mx-auto text-amber-400 mb-2" size={32} />
            <p className="text-stone-500 text-sm mb-4">Zeptej se na cokoliv:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {quickQuestions.map(q => (
                <button key={q} onClick={() => setInput(q)}
                  className="px-3 py-1.5 bg-white border border-stone-200 rounded-full text-sm hover:bg-stone-100">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
              msg.role === "user" ? "bg-stone-900 text-white" : "bg-white border border-stone-200 text-stone-900"
            }`}>
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-3 border-t border-stone-200 flex gap-2">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Napiš svůj dotaz..."
          className="flex-1 px-4 py-2 border border-stone-200 rounded-xl focus:outline-none focus:border-amber-400" />
        <button onClick={send} className="px-4 py-2 bg-stone-900 text-white rounded-xl font-medium hover:bg-stone-800">
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

function generateResponse(input) {
  const q = input.toLowerCase();
  
  if (q.includes("křeč") || q.includes("noc")) {
    return "🌙 Na noční křeče doporučuji:\n\n1) **Před spaním:** banán + lžička mandlového másla + sklenice mléka.\n\n2) **Bořkova limonáda přes den:** 500 ml vody + půlka citronu + špetka soli + lžička medu.\n\n3) **Mák denně:** Makový koláč, mák do Termixu.\n\nDNA test ukazuje VYSOKOU prioritu zdraví kostí — minerály jsou klíčové.";
  }
  
  if (q.includes("zápas") || q.includes("turnaj")) {
    return "🏆 Pro zápas — jako Alcaraz:\n\n**3h předem:** Ovesná kaše s borůvkami a medem.\n**60 min předem:** Pizzový toust nebo banán+sušenka.\n**Během zápasu:** Bořkova limonáda, banán o pauze.\n**Hned po (do 30 min):** Kakao s mlékem + rohlík se šunkou.";
  }
  
  if (q.includes("vajíč") || q.includes("nechce")) {
    return "Klikni v Dnešním plánu na 'Tohle nechci' a aplikace nabídne další variantu.\n\nAlternativy:\n• Smoothie banán + maliny + mléko + ovesné vločky\n• Rohlík s máslem, šunkou a okurkou + jablko\n• Kakao s mlékem + rohlík se šunkou\n• Termix + rohlík + jablko";
  }
  
  if (q.includes("fotbal") || q.includes("po trénin")) {
    return "⚽ Po fotbalovém tréninku (do 30 min):\n\n**Top:** Kakao s mlékem + rohlík se šunkou.\n**Když nemá hlad:** Smoothie.\n**Po 1-2 hod:** Plnohodnotná večeře.\n\nAlcaraz: 'Po tréninku doplnit energii do 30 minut.' 🎾";
  }
  
  if (q.includes("zelenin")) {
    return "🥬 Tipy:\n\n1) **Skrytě v omáčkách** — boloňská s mrkví, pizza-protlak\n2) **Co miluje** — rajče, okurka, paprika\n3) **Smoothie trik** — hrst špenátu do borůvkového smoothie\n4) **Body** — +3 b za zeleninu, výzva 'Zelený týden' = +10 b!";
  }
  
  if (q.includes("pít") || q.includes("vody")) {
    return "💧 Bořek by měl vypít:\n\n• **Bez tréninku:** 1.5 - 1.8 L\n• **Trénink:** 2 - 2.3 L\n• **Zápas:** 2.5+ L\n\n**Tipy:**\n1) Bořkova limonáda (osvědčené!)\n2) Speciální láhev\n3) Body! +2 b za 1.5L+ za den\n\nSLAZENÉ NÁPOJE NE — DNA = vyšší 'chuť na sladké'.";
  }
  
  return "Mezitím zkus:\n• 'Dnes' pro plán\n• 'Body' pro motivaci\n• 'Škola' pro jídelníček\n• 'Tohle nechci' u jídla\n\nZeptej se na: zápas, křeče, vajíčka, fotbal, zelenina, voda, ryby.";
}

// ============= NÁKUPNÍ SEZNAM HELPER =============
// Generuje nákupní seznam podle týdenního plánu — kombinace ingredientů
// Smartů: počítá tréninkové dny → víc bílkovin, víc bananů, víc post-workout snacků
function generateShoppingList(weekPlan, scope = "week") {
  const items = {};
  const addItem = (category, name, qty, unit = "") => {
    const key = `${category}:${name}`;
    if (!items[key]) items[key] = { category, name, qty: 0, unit };
    items[key].qty += qty;
  };
  
  // Spočti tréninkové a zápasové dny
  let trainingDays = 0, matchDays = 0, restDays = 0;
  Object.values(weekPlan).forEach(day => {
    const acts = day.activities || [];
    const maxIntensity = Math.max(...acts.map(a => ACTIVITY_TYPES[a.type]?.intensity || 0), 0);
    if (maxIntensity >= 5) matchDays++;
    else if (maxIntensity >= 3) trainingDays++;
    else restDays++;
  });
  
  const totalDays = trainingDays + matchDays + restDays || 7;
  const intenseDays = trainingDays + matchDays;
  
  // ============ PEČIVO ============
  // Snídaně 7×, sváčina 7×, večeře občas
  addItem("Pečivo", "Rohlíky", Math.ceil(totalDays * 2.5), "ks"); // ~2-3 denně
  addItem("Pečivo", "Houska celozrnná", 5, "ks");
  addItem("Pečivo", "Chléb (bochník)", 2, "ks");
  
  // ============ MLÉČNÉ ============
  // Mléko: kakao po tréninku + smoothie + cereálie
  addItem("Mléčné", "Mléko (1L)", Math.max(4, intenseDays + 2), "L");
  addItem("Mléčné", "Termix", 7, "ks"); // svačiny
  addItem("Mléčné", "Bílý jogurt 200g", 4, "ks");
  addItem("Mléčné", "Máslo (250g)", 1, "ks");
  addItem("Mléčné", "Sýr Eidam plátky", 1, "balení");
  
  // ============ MASO ============
  // Kuřecí na hlavní jídla + post-workout
  addItem("Maso", "Kuřecí prsa", Math.max(2, Math.ceil(intenseDays * 0.7)), "ks"); // 1 ks ~ 200g
  addItem("Maso", "Šunka kvalitní (200g)", 3, "balení"); // do snídaní/svačin
  addItem("Maso", "Mleté hovězí (500g)", 1, "balení"); // boloňské, sekaná
  
  // ============ RYBY ============
  // ALCARAZ: 2-3x týdně ryba (DNA priorita APOE E4)
  addItem("Ryby", "Lososové filety (300g)", 2, "balení"); // 2 jídla po 150g
  addItem("Ryby", "Tuňák ve vlastní šťávě", 3, "konzerva"); // svačiny + těstoviny
  addItem("Ryby", "Filé z tresky (mražené)", 1, "balení"); // domácí rybí prsty
  
  // ============ VEJCE ============
  // Snídaně + cholin (DNA priorita)
  addItem("Vejce", "Vejce M", Math.max(10, intenseDays * 2), "ks"); // 2 vejce/snídani na trénink. dni
  
  // ============ OVOCE / ZELENINA ============
  addItem("Ovoce/zelenina", "Jablka (kg)", 1, "kg"); // ke každému jídlu
  addItem("Ovoce/zelenina", "Banány", Math.max(7, intenseDays * 2), "ks"); // pre/post trénink
  addItem("Ovoce/zelenina", "Borůvky (250g)", 2, "balení");
  addItem("Ovoce/zelenina", "Maliny (250g)", 2, "balení");
  addItem("Ovoce/zelenina", "Rajčata (kg)", 1, "kg");
  addItem("Ovoce/zelenina", "Okurky", 4, "ks");
  addItem("Ovoce/zelenina", "Paprika", 3, "ks");
  addItem("Ovoce/zelenina", "Citrony", 5, "ks"); // Bořkova limonáda 7×
  
  // ============ SUCHÉ ============
  addItem("Suché", "Těstoviny (500g)", 2, "balení");
  addItem("Suché", "Rýže basmati (1kg)", 1, "balení");
  addItem("Suché", "Ovesné vločky (500g)", 1, "balení"); // Alcaraz snídaně
  addItem("Suché", "BeBe sušenky", 2, "balení"); // svačiny
  addItem("Suché", "Mandle (200g)", 1, "balení"); // hořčík proti křečím
  addItem("Suché", "Mandlové máslo", 1, "sklenice");
  addItem("Suché", "Pravé kakao (Van Houten)", 1, "balení"); // post-workout
  addItem("Suché", "Med", 1, "sklenice");
  addItem("Suché", "Mák mletý", 1, "balení"); // top vápník, makový koláč
  addItem("Suché", "Bramborová kaše instantní", 2, "balení"); // Bořkova oblíbená
  
  // ============ SPECIÁLNÍ ============
  addItem("Speciální", "Mořská sůl (drobná, na limonádu)", 1, "ks");
  addItem("Speciální", "Olivový olej", 1, "lahev");
  
  // ============ ZÁPASOVÝ DEN — extra ============
  if (matchDays > 0) {
    addItem("Speciální", "Müsli tyčinky (na turnaj)", matchDays * 2, "ks");
  }
  
  // ============ ZÚŽENÍ PODLE SCOPE ============
  if (scope === "today" || scope === "tomorrow") {
    return Object.values(items).filter(i => 
      ["Pečivo", "Mléčné", "Ovoce/zelenina"].includes(i.category) ||
      ["Šunka kvalitní (200g)", "Vejce M", "Termix", "Banány"].includes(i.name)
    );
  }
  
  return Object.values(items);
}

function ShoppingView({ weekPlan, shoppingList, setShoppingList }) {
  const [scope, setScope] = useState("week");
  const [customItem, setCustomItem] = useState("");
  
  const items = generateShoppingList(weekPlan, scope);
  
  const toggleItem = async (key) => {
    const updated = { ...shoppingList, [key]: !shoppingList[key] };
    setShoppingList(updated);
    await storageSet(STORAGE_KEYS.SHOPPING_LIST, updated);
  };
  
  const addCustom = async () => {
    if (!customItem.trim()) return;
    const updated = { ...shoppingList, [`custom:${customItem}`]: false };
    setShoppingList(updated);
    await storageSet(STORAGE_KEYS.SHOPPING_LIST, updated);
    setCustomItem("");
  };
  
  // Group by category
  const grouped = {};
  items.forEach(i => {
    if (!grouped[i.category]) grouped[i.category] = [];
    grouped[i.category].push(i);
  });
  
  // Custom items
  const customItems = Object.keys(shoppingList)
    .filter(k => k.startsWith("custom:"))
    .map(k => ({ key: k, name: k.replace("custom:", ""), qty: 1, category: "Vlastní" }));
  
  if (customItems.length > 0) grouped["Vlastní"] = customItems;
  
  const total = items.length + customItems.length;
  const checked = Object.entries(shoppingList).filter(([_, v]) => v).length;
  
  const categoryEmojis = {
    "Pečivo": "🍞", "Mléčné": "🥛", "Maso": "🥩", "Ryby": "🐟",
    "Vejce": "🥚", "Ovoce/zelenina": "🥕", "Suché": "📦", "Speciální": "✨", "Vlastní": "✏️"
  };
  
  // Spočti tréninkové dny pro UI
  let trainCount = 0, matchCount = 0;
  Object.values(weekPlan).forEach(day => {
    const acts = day.activities || [];
    const maxIntensity = Math.max(...acts.map(a => ACTIVITY_TYPES[a.type]?.intensity || 0), 0);
    if (maxIntensity >= 5) matchCount++;
    else if (maxIntensity >= 3) trainCount++;
  });
  
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-6 text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2" style={{fontFamily: 'Georgia, serif'}}>
          🛒 Nákupní seznam
        </h2>
        <p className="text-sm opacity-90 mb-3">Automaticky podle plánu jídel + DNA Bořka</p>
        
        <div className="bg-white/20 backdrop-blur rounded-xl p-3">
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-2xl font-bold">{checked} / {total}</p>
            <p className="text-sm opacity-90">položek</p>
          </div>
          <div className="h-2 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${total > 0 ? (checked/total)*100 : 0}%` }}
            />
          </div>
        </div>
      </div>
      
      {scope === "week" && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3">
          <p className="text-xs text-blue-900 font-bold mb-1">📊 Tento týden:</p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-white px-2 py-1 rounded-full border border-blue-200">
              💪 {trainCount} tréninkových dní
            </span>
            <span className="bg-white px-2 py-1 rounded-full border border-blue-200">
              🏆 {matchCount} zápasů
            </span>
            <span className="bg-white px-2 py-1 rounded-full border border-blue-200">
              🐟 2× ryba (Alcaraz pravidlo)
            </span>
          </div>
          <p className="text-xs text-blue-700 mt-2 italic">
            Množství kuřete, banánů a vajec je upraveno podle počtu tréninků. Více tréninků = více bílkovin a draslíku.
          </p>
        </div>
      )}
      
      <div className="bg-white rounded-2xl p-3 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2 font-bold">Rozsah:</p>
        <div className="flex gap-2">
          {[
            { id: "today", label: "Dnes" },
            { id: "tomorrow", label: "Zítra" },
            { id: "week", label: "Celý týden" },
          ].map(s => (
            <button 
              key={s.id} 
              onClick={() => setScope(s.id)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                scope === s.id ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="bg-white rounded-2xl p-4 border-2 border-stone-200">
        <p className="text-xs text-stone-500 mb-2 font-bold">Přidat vlastní položku:</p>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={customItem} 
            onChange={(e) => setCustomItem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCustom()}
            placeholder="např. Multivitamin, kuřecí stehna..."
            className="flex-1 px-3 py-2 border border-stone-200 rounded-lg text-sm"
          />
          <button 
            onClick={addCustom}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-sm font-medium"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
      
      {Object.entries(grouped).map(([category, catItems]) => (
        <div key={category} className="bg-white rounded-2xl p-4 border-2 border-stone-200">
          <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
            <span className="text-xl">{categoryEmojis[category] || "•"}</span>
            {category}
            <span className="text-xs text-stone-500 font-normal">({catItems.length})</span>
          </h3>
          <div className="space-y-1">
            {catItems.map((item, i) => {
              const key = item.key || `${item.category}:${item.name}`;
              const isChecked = shoppingList[key];
              return (
                <button
                  key={key}
                  onClick={() => toggleItem(key)}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                    isChecked ? "bg-emerald-50 line-through opacity-60" : "hover:bg-stone-50"
                  }`}
                >
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                    isChecked ? "bg-emerald-500 border-emerald-500" : "border-stone-300"
                  }`}>
                    {isChecked && <Check size={12} className="text-white" />}
                  </div>
                  <span className="text-sm text-stone-800 text-left flex-1">{item.name}</span>
                  {item.qty > 0 && (
                    <span className="text-sm bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold whitespace-nowrap">
                      {item.qty}{item.unit ? " " + item.unit : "×"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Info className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-bold text-amber-900 mb-1">💡 Tip</p>
            <p className="text-sm text-amber-800">
              Seznam zohledňuje Bořkovy preference (žádné houby, luštěniny, tvrdé sýry) a DNA priority (omega-3, vápník, vit. C). Přidávat můžete i vlastní položky.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExtraMealForm({ extraMeals, setExtraMeals, points, setPoints }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("snack");
  const [score, setScore] = useState(2);
  
  const categories = [
    { id: "breakfast", label: "🌅 Snídaně", points: 3 },
    { id: "snack", label: "🍎 Sváčina", points: 2 },
    { id: "lunch", label: "🥣 Oběd", points: 2 },
    { id: "dinner", label: "🍽️ Večeře", points: 3 },
    { id: "drink", label: "💧 Pití", points: 1 },
    { id: "sweet", label: "🍰 Sladké", points: 0 },
    { id: "fish", label: "🐟 Ryba (BONUS)", points: 5 },
    { id: "vegetable", label: "🥬 Zelenina", points: 3 },
    { id: "fruit", label: "🍓 Ovoce", points: 2 },
  ];
  
  const handleAdd = async () => {
    if (!name.trim()) return;
    const today = formatDateKey(new Date());
    const id = `extra_${Date.now()}`;
    const meal = { id, name, category, points: score, date: today, time: new Date().toISOString() };
    
    const updated = { ...extraMeals, [id]: meal };
    setExtraMeals(updated);
    await storageSet(STORAGE_KEYS.EXTRA_MEALS, updated);
    
    // Přidat body
    const monthKey = getCurrentMonthKey();
    const newPoints = { ...points, [monthKey]: (points[monthKey] || 0) + score };
    setPoints(newPoints);
    await storageSet(STORAGE_KEYS.POINTS, newPoints);
    
    setName("");
    setScore(2);
  };
  
  return (
    <div className="bg-white rounded-2xl p-4 border-2 border-amber-300">
      <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
        <Plus size={18} className="text-amber-500" />
        ➕ Jedl jsem navíc (mimo plán)
      </h3>
      <p className="text-xs text-stone-500 mb-3">Přidej cokoliv, co Bořek snědl mimo plán. Aplikace připočte body.</p>
      
      <div className="space-y-2">
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          placeholder="Co snědl? (např. 'banán', 'kus pizzy', 'jablko')"
          className="w-full px-3 py-2 border border-stone-200 rounded-lg text-sm"
        />
        
        <div>
          <p className="text-xs text-stone-500 mb-1 font-bold">Typ jídla:</p>
          <div className="grid grid-cols-3 gap-1">
            {categories.map(c => (
              <button 
                key={c.id}
                onClick={() => { setCategory(c.id); setScore(c.points); }}
                className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors ${
                  category === c.id 
                    ? "bg-amber-500 text-white" 
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                <div>{c.label}</div>
                <div className="text-[10px] opacity-80">+{c.points} b</div>
              </button>
            ))}
          </div>
        </div>
        
        <button 
          onClick={handleAdd}
          disabled={!name.trim()}
          className="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-stone-300 text-white rounded-lg font-medium text-sm"
        >
          Přidat (+{score} b)
        </button>
      </div>
    </div>
  );
}

function ExtraMealsList({ extraMeals, setExtraMeals, points, setPoints }) {
  const today = formatDateKey(new Date());
  const todayMeals = Object.values(extraMeals).filter(m => m.date === today);
  
  if (todayMeals.length === 0) return null;
  
  const removeM = async (id) => {
    const meal = extraMeals[id];
    if (!meal) return;
    
    const updated = { ...extraMeals };
    delete updated[id];
    setExtraMeals(updated);
    await storageSet(STORAGE_KEYS.EXTRA_MEALS, updated);
    
    // Odečíst body
    const monthKey = getCurrentMonthKey();
    const newPoints = { ...points, [monthKey]: Math.max(0, (points[monthKey] || 0) - (meal.points || 0)) };
    setPoints(newPoints);
    await storageSet(STORAGE_KEYS.POINTS, newPoints);
  };
  
  const todayPoints = todayMeals.reduce((sum, m) => sum + (m.points || 0), 0);
  
  return (
    <div className="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200">
      <h3 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
        <Check size={18} />
        Dnes snědl navíc ({todayMeals.length})
        <span className="ml-auto text-sm bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">+{todayPoints} b</span>
      </h3>
      <div className="space-y-1">
        {todayMeals.map(m => (
          <div key={m.id} className="flex items-center gap-2 bg-white rounded-lg p-2">
            <span className="text-sm flex-1 text-stone-800">{m.name}</span>
            <span className="text-xs text-amber-600 font-bold">+{m.points} b</span>
            <button onClick={() => removeM(m.id)} className="p-1 text-rose-500 hover:bg-rose-50 rounded">
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function RemindersView({ reminders, setReminders }) {
  const [permission, setPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "default"
  );
  
  const requestPermission = async () => {
    if (typeof Notification === "undefined") {
      alert("Prohlížeč nepodporuje notifikace.");
      return;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
  };
  
  const testNotification = () => {
    if (permission !== "granted") {
      alert("Nejprve povol notifikace!");
      return;
    }
    new Notification("Bořkova síla 💪", {
      body: "Test! Notifikace fungují. 🎾",
      icon: "https://api.iconify.design/twemoji/tennis.svg",
    });
  };
  
  const toggleReminder = async (key) => {
    const updated = { 
      ...reminders, 
      [key]: { ...reminders[key], enabled: !reminders[key].enabled } 
    };
    setReminders(updated);
    await storageSet(STORAGE_KEYS.REMINDERS, updated);
  };
  
  const updateTime = async (key, time) => {
    const updated = { ...reminders, [key]: { ...reminders[key], time } };
    setReminders(updated);
    await storageSet(STORAGE_KEYS.REMINDERS, updated);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-3xl p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-2" style={{fontFamily: 'Georgia, serif'}}>
          🔔 Připomenutí
        </h2>
        <p className="text-sm opacity-90">Ať Bořek nezapomene na jídlo, vodu a regeneraci.</p>
      </div>
      
      <div className={`rounded-2xl p-4 border-2 ${
        permission === "granted" 
          ? "bg-emerald-50 border-emerald-300" 
          : "bg-amber-50 border-amber-300"
      }`}>
        <div className="flex items-start gap-3">
          {permission === "granted" ? (
            <Check className="text-emerald-600 flex-shrink-0 mt-0.5" size={24} />
          ) : (
            <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={24} />
          )}
          <div className="flex-1">
            <p className="font-bold text-stone-900 mb-1">
              {permission === "granted" ? "✅ Notifikace povoleny" : "⚠️ Povolit notifikace"}
            </p>
            <p className="text-sm text-stone-700 mb-3">
              {permission === "granted" 
                ? "Aplikace ti bude posílat upozornění podle nastavení níže."
                : "Pro připomenutí potřebuješ povolit notifikace v prohlížeči."
              }
            </p>
            <div className="flex gap-2">
              {permission !== "granted" && (
                <button 
                  onClick={requestPermission}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-sm font-medium"
                >
                  Povolit notifikace
                </button>
              )}
              {permission === "granted" && (
                <button 
                  onClick={testNotification}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium"
                >
                  Test notifikace
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Info className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-bold text-blue-900 mb-1">💡 Jak to funguje?</p>
            <p className="text-xs text-blue-800">
              Notifikace fungují, dokud máš aplikaci otevřenou v prohlížeči (i v záložce na pozadí). Pro nejlepší zážitek na telefonu: <strong>otevři aplikaci v Chrome / Safari → Menu → "Přidat na plochu"</strong>. Pak se chová jako app.
            </p>
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        {Object.entries(reminders).map(([key, r]) => (
          <div key={key} className={`bg-white rounded-2xl p-4 border-2 transition-all ${
            r.enabled ? "border-blue-300" : "border-stone-200"
          }`}>
            <div className="flex items-center gap-3 mb-2">
              <button 
                onClick={() => toggleReminder(key)}
                className={`w-12 h-7 rounded-full p-1 transition-colors ${
                  r.enabled ? "bg-blue-500" : "bg-stone-300"
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  r.enabled ? "translate-x-5" : ""
                }`} />
              </button>
              <div className="flex-1">
                <p className="font-bold text-stone-900">{r.label}</p>
              </div>
              <input 
                type="time" 
                value={r.time}
                onChange={(e) => updateTime(key, e.target.value)}
                disabled={!r.enabled}
                className="px-2 py-1 border border-stone-200 rounded text-sm disabled:opacity-50"
              />
            </div>
            <p className="text-xs text-stone-500 ml-15 italic">"{r.message}"</p>
          </div>
        ))}
      </div>
      
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="text-purple-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-bold text-purple-900 mb-1">📱 Instalace na telefon</p>
            <p className="text-xs text-purple-800 mb-2">
              <strong>Android (Chrome):</strong> Menu (3 tečky) → "Přidat na plochu" / "Nainstalovat aplikaci"
            </p>
            <p className="text-xs text-purple-800">
              <strong>iPhone (Safari):</strong> Tlačítko Sdílet → "Přidat na plochu"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============= REMINDER HOOK =============
function useReminderScheduler(reminders) {
  useEffect(() => {
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
    
    const intervals = [];
    const lastFired = {}; // klíč: `${reminderId}_${dateKey}`
    
    const check = () => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const dateKey = formatDateKey(now);
      
      Object.entries(reminders).forEach(([key, r]) => {
        if (!r.enabled) return;
        if (r.time !== currentTime) return;
        
        const firedKey = `${key}_${dateKey}_${currentTime}`;
        if (lastFired[firedKey]) return;
        lastFired[firedKey] = true;
        
        try {
          new Notification(`Bořkova síla 💪 — ${r.label}`, {
            body: r.message,
            icon: "https://api.iconify.design/twemoji/tennis.svg",
            tag: key,
          });
        } catch (e) { console.error(e); }
      });
    };
    
    const interval = setInterval(check, 30000); // kontroluj každých 30s
    return () => clearInterval(interval);
  }, [reminders]);
}


// ============= APP =============
export default function App() {
  const [activeTab, setActiveTab] = useState("today");
  const [weekPlan, setWeekPlan] = useState(getDefaultWeekPlan());
  const [chatMessages, setChatMessages] = useState([]);
  const [eatenMeals, setEatenMeals] = useState({});
  const [extraMeals, setExtraMeals] = useState({});
  const [points, setPoints] = useState({});
  const [profileData, setProfileData] = useState({ height: BOREK_PROFILE.height, weight: BOREK_PROFILE.weight });
  const [shoppingList, setShoppingList] = useState({});
  const [reminders, setReminders] = useState(DEFAULT_REMINDERS);
  const [icsEvents, setIcsEvents] = useState(null);
  const [icsLastUpdate, setIcsLastUpdate] = useState(null);
  const [loaded, setLoaded] = useState(false);
  
  useReminderScheduler(reminders);
  
  useEffect(() => {
    const load = async () => {
      const wp = await storageGet(STORAGE_KEYS.WEEK_PLAN, getDefaultWeekPlan());
      const ch = await storageGet(STORAGE_KEYS.CHAT_HISTORY, []);
      const em = await storageGet(STORAGE_KEYS.EATEN, {});
      const ex = await storageGet(STORAGE_KEYS.EXTRA_MEALS, {});
      const pts = await storageGet(STORAGE_KEYS.POINTS, {});
      const pd = await storageGet(STORAGE_KEYS.PROFILE_DATA, { height: BOREK_PROFILE.height, weight: BOREK_PROFILE.weight });
      const sl = await storageGet(STORAGE_KEYS.SHOPPING_LIST, {});
      const rem = await storageGet(STORAGE_KEYS.REMINDERS, DEFAULT_REMINDERS);
      const ics = await storageGet(STORAGE_KEYS.ICS_EVENTS, null);
      const icsLU = await storageGet(STORAGE_KEYS.ICS_LAST_UPDATE, null);
      setWeekPlan(wp);
      setChatMessages(ch);
      setEatenMeals(em);
      setExtraMeals(ex);
      setPoints(pts);
      setProfileData(pd);
      setShoppingList(sl);
      setReminders(rem);
      setIcsEvents(ics);
      setIcsLastUpdate(icsLU);
      setLoaded(true);
      
      // Auto-sync týdenního plánu z ICS, pokud je ICS přítomné
      // (vždy, aby se přepočítaly aktivity pro aktuální týden)
      if (ics && ics.length > 0) {
        const computedPlan = computeWeekPlanFromICS(ics);
        setWeekPlan(computedPlan);
        await storageSet(STORAGE_KEYS.WEEK_PLAN, computedPlan);
      }
    };
    load();
  }, []);
  
  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <p className="text-stone-400">Načítám...</p>
      </div>
    );
  }
  
  const monthPoints = points[getCurrentMonthKey()] || 0;
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  
  return (
    <div className="min-h-screen bg-stone-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} points={monthPoints} />
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === "today" && (
          <div className="space-y-4">
            <DayView 
              targetDate={today}
              isToday={true}
              weekPlan={weekPlan} 
              eatenMeals={eatenMeals} 
              setEatenMeals={setEatenMeals}
              points={points}
              setPoints={setPoints}
              icsEvents={icsEvents}
            />
            <ExtraMealForm 
              extraMeals={extraMeals} 
              setExtraMeals={setExtraMeals}
              points={points}
              setPoints={setPoints}
            />
            <ExtraMealsList 
              extraMeals={extraMeals} 
              setExtraMeals={setExtraMeals}
              points={points}
              setPoints={setPoints}
            />
          </div>
        )}
        {activeTab === "tomorrow" && (
          <DayView 
            targetDate={tomorrow}
            isToday={false}
            weekPlan={weekPlan} 
            eatenMeals={eatenMeals} 
            setEatenMeals={setEatenMeals}
            points={points}
            setPoints={setPoints}
            icsEvents={icsEvents}
          />
        )}
        {activeTab === "shopping" && (
          <ShoppingView 
            weekPlan={weekPlan} 
            shoppingList={shoppingList} 
            setShoppingList={setShoppingList} 
          />
        )}
        {activeTab === "points" && <PointsView points={points} eatenMeals={eatenMeals} />}
        {activeTab === "alcaraz" && <AlcarazView />}
        {activeTab === "school" && <SchoolView />}
        {activeTab === "week" && <WeekView weekPlan={weekPlan} setWeekPlan={setWeekPlan} icsEvents={icsEvents} />}
        {activeTab === "calendar" && (
          <CalendarView 
            icsEvents={icsEvents}
            setIcsEvents={setIcsEvents}
            weekPlan={weekPlan}
            setWeekPlan={setWeekPlan}
            lastUpdate={icsLastUpdate}
            setLastUpdate={setIcsLastUpdate}
          />
        )}
        {activeTab === "reminders" && <RemindersView reminders={reminders} setReminders={setReminders} />}
        {activeTab === "profile" && <ProfileView profileData={profileData} setProfileData={setProfileData} />}
        {activeTab === "chat" && <ChatView messages={chatMessages} setMessages={setChatMessages} />}
      </main>
      
      <footer className="text-center py-6 text-xs text-stone-400">
        Personalizováno podle DNA testů • Není náhradou pediatra či nutričního terapeuta
      </footer>
    </div>
  );
}
