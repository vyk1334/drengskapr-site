(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  root.HeathenEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
function julianDay(year,month,day){if(month<=2){year-=1;month+=12}const A=Math.floor(year/100);const B=2-A+Math.floor(A/4);return Math.floor(365.25*(year+4716))+Math.floor(30.6001*(month+1))+day+B-1524.5}
function jdToDate(jd){const jd1=jd+0.5;const Z=Math.floor(jd1);const F=jd1-Z;let A;if(Z<2299161){A=Z}else{const alpha=Math.floor((Z-1867216.25)/36524.25);A=Z+1+alpha-Math.floor(alpha/4)}const B=A+1524;const C=Math.floor((B-122.1)/365.25);const D=Math.floor(365.25*C);const E=Math.floor((B-D)/30.6001);const day=B-D-Math.floor(30.6001*E);const month=E<14?E-1:E-13;const year=month>2?C-4716:C-4715;return{year,month,day,hours:(F*24)}}
function deg2rad(d){return d*Math.PI/180}
function newMoonJD(k){const T=k/1236.85;const T2=T*T;const T3=T2*T;const T4=T3*T;let JDE=2451550.09766+29.530588861*k+0.00015437*T2-0.000000150*T3+0.00000000073*T4;const M=deg2rad(2.5534+29.10535670*k-0.0000014*T2-0.00000011*T3);const Mp=deg2rad(201.5643+385.81693528*k+0.0107582*T2+0.00001238*T3-0.000000058*T4);const F=deg2rad(160.7108+390.67050284*k-0.0016118*T2-0.00000227*T3+0.000000011*T4);const Om=deg2rad(124.7746-1.56375588*k+0.0020672*T2+0.00000215*T3);JDE+=-0.40720*Math.sin(Mp)+0.17241*Math.sin(M)+0.01608*Math.sin(2*Mp)+0.01039*Math.sin(2*F)+0.00739*Math.sin(Mp-M)-0.00514*Math.sin(Mp+M)+0.00208*Math.sin(2*M)-0.00111*Math.sin(Mp-2*F)-0.00057*Math.sin(Mp+2*F)+0.00056*Math.sin(2*Mp+M)-0.00042*Math.sin(3*Mp)+0.00042*Math.sin(M+2*F)+0.00038*Math.sin(M-2*F)-0.00024*Math.sin(2*Mp-M)-0.00017*Math.sin(Om)-0.00007*Math.sin(Mp+2*M)+0.00004*Math.sin(2*Mp-2*F)+0.00004*Math.sin(3*M)+0.00003*Math.sin(Mp+M-2*F)+0.00003*Math.sin(2*Mp+2*F)-0.00003*Math.sin(Mp+M+2*F)+0.00003*Math.sin(Mp-M+2*F)-0.00002*Math.sin(Mp-M-2*F)-0.00002*Math.sin(3*Mp+M)+0.00002*Math.sin(4*Mp);return JDE}
function fullMoonJD(k){const kf=k+0.5;const T=kf/1236.85;const T2=T*T;let JDE=2451550.09766+29.530588861*kf+0.00015437*T2;const M=deg2rad(2.5534+29.10535670*kf-0.0000014*T2);const Mp=deg2rad(201.5643+385.81693528*kf+0.0107582*T2);const F=deg2rad(160.7108+390.67050284*kf-0.0016118*T2);const Om=deg2rad(124.7746-1.56375588*kf+0.0020672*T2);JDE+=-0.40614*Math.sin(Mp)+0.17302*Math.sin(M)+0.01614*Math.sin(2*Mp)+0.01043*Math.sin(2*F)+0.00734*Math.sin(Mp-M)-0.00515*Math.sin(Mp+M)+0.00209*Math.sin(2*M)-0.00111*Math.sin(Mp-2*F)-0.00057*Math.sin(Mp+2*F)+0.00056*Math.sin(2*Mp+M)-0.00042*Math.sin(3*Mp)+0.00042*Math.sin(M+2*F)+0.00038*Math.sin(M-2*F)-0.00024*Math.sin(2*Mp-M)-0.00017*Math.sin(Om)-0.00007*Math.sin(Mp+2*M);return JDE}
function getSolarEvent(year,eventType){const Y=(year-2000)/1000;const Y2=Y*Y;const Y3=Y2*Y;const Y4=Y3*Y;const bases=[2451623.80984+365242.37404*Y+0.05169*Y2-0.00411*Y3-0.00057*Y4,2451716.56767+365241.62603*Y+0.00325*Y2+0.00888*Y3-0.00030*Y4,2451810.21715+365242.01767*Y-0.11575*Y2+0.00337*Y3+0.00078*Y4,2451900.05952+365242.74049*Y-0.06223*Y2-0.00823*Y3+0.00032*Y4];let JDE0=bases[eventType];const T=(JDE0-2451545.0)/36525;const W=deg2rad(35999.373*T-2.47);const delta=1+0.0334*Math.cos(W)+0.0007*Math.cos(2*W);const S=485*Math.cos(deg2rad(324.96+1934.136*T))+203*Math.cos(deg2rad(337.23+32964.467*T))+199*Math.cos(deg2rad(342.08+20.186*T))+182*Math.cos(deg2rad(27.85+445267.112*T))+156*Math.cos(deg2rad(73.14+45036.886*T))+136*Math.cos(deg2rad(171.52+22518.443*T))+77*Math.cos(deg2rad(222.54+65928.934*T))+74*Math.cos(deg2rad(296.72+3034.906*T))+70*Math.cos(deg2rad(243.58+9037.513*T))+58*Math.cos(deg2rad(119.81+33718.147*T))+52*Math.cos(deg2rad(297.17+150.678*T))+50*Math.cos(deg2rad(21.02+2281.226*T));return JDE0+(0.00001*S)/delta}
function getNextNewMoonAfter(afterJD){const refJD=2451550.09766;let k=Math.floor((afterJD-refJD)/29.530588861);for(let i=0;i<5;i++){const jd=newMoonJD(k+i);if(jd>afterJD)return jd}return afterJD+29.5}
function getFullMoonAfter(afterJD){const refJD=2451550.09766;let k=Math.floor((afterJD-refJD)/29.530588861);for(let i=0;i<5;i++){const jd=fullMoonJD(k+i);if(jd>afterJD)return jd}return afterJD+14.75}

function defaultTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch (err) {
    return "UTC";
  }
}

const _tzFormatters = {};
function tzFormatter(tz) {
  const key = tz || "UTC";
  if (!_tzFormatters[key]) {
    _tzFormatters[key] = new Intl.DateTimeFormat("en-US", {
      timeZone: key,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
  }
  return _tzFormatters[key];
}

function jdToUtcMillis(jd) {
  return Math.round((jd - 2440587.5) * 86400000);
}

function localParts(jd, tz) {
  const zone = tz || defaultTimeZone();
  const parts = {};
  for (const part of tzFormatter(zone).formatToParts(new Date(jdToUtcMillis(jd)))) {
    parts[part.type] = part.value;
  }
  return parts;
}

// Convert an astronomical instant to the Julian day of its local calendar date.
function localCalendarJD(jd, tz) {
  const p = localParts(jd, tz);
  return julianDay(+p.year, +p.month, +p.day);
}

function localTimeString(jd, tz) {
  const p = localParts(jd, tz);
  return p.hour + ":" + p.minute;
}

function civilMidnight(jd, tz) {
  return localCalendarJD(jd, tz);
}

function monthStart(newMoon, tz) {
  return localCalendarJD(newMoon, tz) + 2;
}

function todayJD(tz) {
  const zone = tz || defaultTimeZone();
  const parts = {};
  for (const part of tzFormatter(zone).formatToParts(new Date())) {
    parts[part.type] = part.value;
  }
  return julianDay(+parts.year, +parts.month, +parts.day);
}

function isoDateFromJD(jd) {
  const d = jdToDate(jd);
  return d.year + "-" + String(d.month).padStart(2, "0") + "-" + String(d.day).padStart(2, "0");
}

function ruleAFullMoon(solarEventJD) {
  return getFullMoonAfter(getNextNewMoonAfter(solarEventJD));
}

const MONTH_NAMES = [
  {name:"HaustManuðr",season:"winter",meaning:"Harvest Month"},
  {name:"GorManuðr",season:"winter",meaning:"Slaughter Month"},
  {name:"Yulir Tungl",season:"winter",meaning:"Yule Moon"},
  {name:"JolManuðr",season:"winter",meaning:"Yule Month"},
  {name:"Mörsugur",season:"winter",meaning:"Fat-Sucking Month"},
  {name:"GoaManuðr",season:"winter",meaning:"Gói's Month"},
  {name:"EinMánuður",season:"summer",meaning:"First Month"},
  {name:"HarpaMánuður",season:"summer",meaning:"Harpa's Month"},
  {name:"SkerplaMánuður",season:"summer",meaning:"Skerpla's Month"},
  {name:"SolMánuður",season:"summer",meaning:"Sun Month"},
  {name:"Heyannir",season:"summer",meaning:"Hay Month"},
  {name:"Tvímánuður",season:"summer",meaning:"Second Month"},
];
const SUMARAUKI = {name:"Sumarauki",season:"summer",meaning:"Summer's Extension",intercalary:true};
const VETRAUKI = {name:"Vetrauki",season:"winter",meaning:"Winter's Extension",intercalary:true};
const BLOT_NAMES_NH = {autumnal:"Winter Nights",winter:"Yule / Midwinter",spring:"Sigurblót",summer:"Midsummer"};
const BLOT_NAMES_SH = {autumnal:"Winter Nights",winter:"Yule / Midwinter",spring:"Sigurblót",summer:"Midsummer"};

const _cache = {};

function computeHeathenYear(gregYear, hemisphere, timeZone) {
  const tz = timeZone || defaultTimeZone();
  const key = `${gregYear}-${hemisphere}-${tz}`;
  if (_cache[key]) return _cache[key];
  const isNH = hemisphere === "north";
  const triggerType = isNH ? 2 : 0;
  const equinoxJD = getSolarEvent(gregYear, triggerType);
  const firstNewMoon = getNextNewMoonAfter(equinoxJD);
  const yearStartJD = monthStart(firstNewMoon, tz);
  const months = [];
  let curNM = firstNewMoon;
  for (let i = 0; i < 14; i++) {
    const startJD = monthStart(curNM, tz);
    const nextNM = getNextNewMoonAfter(curNM + 20);
    const fm = getFullMoonAfter(curNM);
    const endJD = monthStart(nextNM, tz);
    months.push({
      newMoonJD: curNM,
      startJD,
      endJD,
      fullMoonJD: fm,
      fullMoonLocalJD: localCalendarJD(fm, tz),
      length: endJD - startJD,
    });
    curNM = nextNM;
    if (startJD > yearStartJD + 400) break;
  }
  const nextEqJD = getSolarEvent(gregYear + 1, triggerType);
  const nextFirstNM = getNextNewMoonAfter(nextEqJD);
  const nextYearStartJD = monthStart(nextFirstNM, tz);
  const yearMonths = months.filter((m) => m.startJD < nextYearStartJD);
  const is13Month = yearMonths.length >= 13;
  const SE = {};
  if (isNH) {
    SE.autumnal = getSolarEvent(gregYear, 2);
    SE.winter = getSolarEvent(gregYear, 3);
    SE.spring = getSolarEvent(gregYear + 1, 0);
    SE.summer = getSolarEvent(gregYear + 1, 1);
  } else {
    SE.autumnal = getSolarEvent(gregYear, 0);
    SE.winter = getSolarEvent(gregYear, 1);
    SE.spring = getSolarEvent(gregYear, 2);
    SE.summer = getSolarEvent(gregYear, 3);
    if (SE.spring < yearStartJD) SE.spring = getSolarEvent(gregYear + 1, 2);
    if (SE.summer < yearStartJD) SE.summer = getSolarEvent(gregYear + 1, 3);
  }
  const BN = isNH ? BLOT_NAMES_NH : BLOT_NAMES_SH;
  function blotFromSolar(solarEventJD, name) {
    const instantJD = ruleAFullMoon(solarEventJD);
    const localJD = localCalendarJD(instantJD, tz);
    return {
      jd: localJD,
      instantJD,
      localJD,
      name,
      solarInstantJD: solarEventJD,
      solarLocalJD: localCalendarJD(solarEventJD, tz),
    };
  }
  const blots = [
    blotFromSolar(SE.autumnal, BN.autumnal),
    blotFromSolar(SE.winter, BN.winter),
    blotFromSolar(SE.spring, BN.spring),
    blotFromSolar(SE.summer, BN.summer),
  ];
  const solarEvents = [
    {jd: SE.autumnal, instantJD: SE.autumnal, localJD: localCalendarJD(SE.autumnal, tz), name: "Autumnal Equinox"},
    {jd: SE.winter, instantJD: SE.winter, localJD: localCalendarJD(SE.winter, tz), name: "Winter Solstice"},
    {jd: SE.spring, instantJD: SE.spring, localJD: localCalendarJD(SE.spring, tz), name: "Spring Equinox"},
    {jd: SE.summer, instantJD: SE.summer, localJD: localCalendarJD(SE.summer, tz), name: "Summer Solstice"},
  ];
  const nextTriggerJD = getSolarEvent(gregYear + 1, triggerType);
  const nextTrigger = {
    jd: nextTriggerJD,
    instantJD: nextTriggerJD,
    localJD: localCalendarJD(nextTriggerJD, tz),
    name: "Autumnal Equinox",
  };
  const baseNames = [...MONTH_NAMES];
  let namedMonths;
  if (is13Month) {
    const ic = isNH ? SUMARAUKI : VETRAUKI;
    namedMonths = [...baseNames.slice(0, 10), ic, ...baseNames.slice(10)];
  } else {
    namedMonths = baseNames;
  }
  const result = yearMonths.slice(0, namedMonths.length).map((m, i) => ({...m, ...namedMonths[i], index: i}));
  const allDays = {};
  function addEvent(localJD, evt) {
    const key2 = Math.floor(localJD + 0.5);
    if (!allDays[key2]) allDays[key2] = [];
    allDays[key2].push(evt);
  }
  function inYear(localJD) {
    return localJD >= yearStartJD && localJD < nextYearStartJD;
  }
  for (const b of blots) {
    addEvent(b.localJD - 1, {type: "blot", name: b.name, isMain: false});
    addEvent(b.localJD, {type: "blot", name: b.name, isMain: true});
    addEvent(b.localJD + 1, {type: "blot", name: b.name, isMain: false});
  }
  for (const m of result) {
    if (m.fullMoonLocalJD) addEvent(m.fullMoonLocalJD, {type: "full-moon", name: "Full Moon"});
  }
  for (const se of solarEvents) {
    if (inYear(se.localJD)) {
      addEvent(se.localJD, {type: se.name.includes("Equinox") ? "equinox" : "solstice", name: se.name});
    }
  }
  if (inYear(nextTrigger.localJD)) {
    addEvent(nextTrigger.localJD, {
      type: nextTrigger.name.includes("Equinox") ? "equinox" : "solstice",
      name: nextTrigger.name,
    });
  }
  const data = {
    yearMonths: result,
    blots,
    solarEvents,
    is13Month,
    yearStartJD,
    nextYearStartJD,
    equinoxJD,
    hemisphere,
    gregorianYear: gregYear,
    timeZone: tz,
    allDays,
  };
  _cache[key] = data;
  return data;
}

function findMonthForJD(jd, data) {
  return data.yearMonths.find((m) => jd >= m.startJD && jd < m.endJD) || null;
}

function getEventsForJD(jd, data) {
  return data.allDays[Math.floor(jd + 0.5)] || [];
}

function getCurrentHYForDate(jd, hem, timeZone) {
  const tz = timeZone || defaultTimeZone();
  const yr = jdToDate(jd).year;
  for (const y of [yr, yr - 1, yr + 1]) {
    const d = computeHeathenYear(y, hem, tz);
    if (jd >= d.yearStartJD && jd < d.nextYearStartJD) return y;
  }
  return yr;
}

function findHeathenDate(jd, hem, timeZone) {
  const tz = timeZone || defaultTimeZone();
  const hy = getCurrentHYForDate(jd, hem, tz);
  const data = computeHeathenYear(hy, hem, tz);
  const month = findMonthForJD(jd, data);
  if (!month) return null;
  return {
    heathenYear: hy,
    month: month.name,
    day: Math.round(jd - month.startJD) + 1,
    data,
    monthData: month,
  };
}

return {
  julianDay,
  jdToDate,
  deg2rad,
  newMoonJD,
  fullMoonJD,
  getSolarEvent,
  getNextNewMoonAfter,
  getFullMoonAfter,
  defaultTimeZone,
  localParts,
  localCalendarJD,
  localTimeString,
  civilMidnight,
  monthStart,
  todayJD,
  isoDateFromJD,
  ruleAFullMoon,
  MONTH_NAMES,
  SUMARAUKI,
  VETRAUKI,
  BLOT_NAMES_NH,
  BLOT_NAMES_SH,
  computeHeathenYear,
  findMonthForJD,
  getEventsForJD,
  getCurrentHYForDate,
  findHeathenDate,
};
});
