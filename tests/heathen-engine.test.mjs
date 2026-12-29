import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, test } from "node:test";

const require = createRequire(import.meta.url);
const E = require("../assets/heathen-engine.js");

const MINNEAPOLIS = "America/Chicago";
const AUCKLAND = "Pacific/Auckland";

function iso(jd) {
  return E.isoDateFromJD(jd);
}

function tide(localJD) {
  return `${iso(localJD - 1)} to ${iso(localJD + 1)}`;
}

function blotByName(data, name) {
  const blot = data.blots.find((b) => b.name === name);
  assert.ok(blot, `missing blot ${name}`);
  return blot;
}

function lunarDate(jd, hem, tz) {
  const found = E.findHeathenDate(jd, hem, tz);
  assert.ok(found, `no lunar date for ${iso(jd)}`);
  return found;
}

const EDGE_CASES = [
  { hem: "north", y: 2014, name: "Sigurblót", utc: "2015-05-04", main: "2015-05-03", tide: "2015-05-02 to 2015-05-04" },
  { hem: "north", y: 2033, name: "Sigurblót", utc: "2034-05-03", main: "2034-05-03", tide: "2034-05-02 to 2034-05-04" },
  { hem: "north", y: 2052, name: "Yule / Midwinter", utc: "2053-02-03", main: "2053-02-02", tide: "2053-02-01 to 2053-02-03" },
  { hem: "north", y: 2057, name: "Midsummer", utc: "2058-08-04", main: "2058-08-04", tide: "2058-08-03 to 2058-08-05" },
  { hem: "north", y: 2071, name: "Yule / Midwinter", utc: "2072-02-04", main: "2072-02-03", tide: "2072-02-02 to 2072-02-04" },
  { hem: "north", y: 2076, name: "Midsummer", utc: "2077-08-04", main: "2077-08-04", tide: "2077-08-03 to 2077-08-05" },
  { hem: "north", y: 2090, name: "Yule / Midwinter", utc: "2091-02-04", main: "2091-02-03", tide: "2091-02-02 to 2091-02-04" },
  { hem: "north", y: 2090, name: "Sigurblót", utc: "2091-05-03", main: "2091-05-03", tide: "2091-05-02 to 2091-05-04" },
  { hem: "south", y: 2006, name: "Sigurblót", utc: "2006-11-05", main: "2006-11-05", tide: "2006-11-04 to 2006-11-06" },
  { hem: "south", y: 2025, name: "Sigurblót", utc: "2025-11-05", main: "2025-11-05", tide: "2025-11-04 to 2025-11-06" },
  { hem: "south", y: 2044, name: "Sigurblót", utc: "2044-11-05", main: "2044-11-05", tide: "2044-11-04 to 2044-11-06" },
  { hem: "south", y: 2052, name: "Midsummer", utc: "2053-02-03", main: "2053-02-02", tide: "2053-02-01 to 2053-02-03" },
  { hem: "south", y: 2058, name: "Yule / Midwinter", utc: "2058-08-04", main: "2058-08-04", tide: "2058-08-03 to 2058-08-05" },
  { hem: "south", y: 2063, name: "Sigurblót", utc: "2063-11-06", main: "2063-11-05", tide: "2063-11-04 to 2063-11-06" },
  { hem: "south", y: 2071, name: "Midsummer", utc: "2072-02-04", main: "2072-02-03", tide: "2072-02-02 to 2072-02-04" },
  { hem: "south", y: 2077, name: "Yule / Midwinter", utc: "2077-08-04", main: "2077-08-04", tide: "2077-08-03 to 2077-08-05" },
  { hem: "south", y: 2082, name: "Sigurblót", utc: "2082-11-05", main: "2082-11-05", tide: "2082-11-04 to 2082-11-06" },
  { hem: "south", y: 2090, name: "Midsummer", utc: "2091-02-04", main: "2091-02-03", tide: "2091-02-02 to 2091-02-04" },
];

const MINNEAPOLIS_BLOTS = [
  { hy: 2026, name: "Winter Nights", main: "2026-10-25", time: "23:12", tide: "2026-10-24 to 2026-10-26", lunar: "14 HaustManuðr" },
  { hy: 2026, name: "Yule / Midwinter", main: "2027-01-22", time: "06:18", tide: "2027-01-21 to 2027-01-23", lunar: "14 JolManuðr" },
  { hy: 2026, name: "Sigurblót", main: "2027-04-20", time: "17:28", tide: "2027-04-19 to 2027-04-21", lunar: "13 EinMánuður" },
  { hy: 2026, name: "Midsummer", main: "2027-07-18", time: "10:46", tide: "2027-07-17 to 2027-07-19", lunar: "14 SolMánuður" },
  { hy: 2027, name: "Winter Nights", main: "2027-10-15", time: "08:48", tide: "2027-10-14 to 2027-10-16", lunar: "15 HaustManuðr" },
  { hy: 2027, name: "Yule / Midwinter", main: "2028-01-11", time: "22:04", tide: "2028-01-10 to 2028-01-12", lunar: "14 JolManuðr" },
  { hy: 2027, name: "Sigurblót", main: "2028-04-09", time: "05:28", tide: "2028-04-08 to 2028-04-10", lunar: "14 EinMánuður" },
  { hy: 2027, name: "Midsummer", main: "2028-07-06", time: "13:13", tide: "2028-07-05 to 2028-07-07", lunar: "13 SolMánuður" },
];

const MINNEAPOLIS_MONTHS = [
  { hy: 2026, name: "HaustManuðr", start: "2026-10-12", end: "2026-11-10", len: 30 },
  { hy: 2026, name: "GorManuðr", start: "2026-11-11", end: "2026-12-09", len: 29 },
  { hy: 2026, name: "Yulir Tungl", start: "2026-12-10", end: "2027-01-08", len: 30 },
  { hy: 2026, name: "JolManuðr", start: "2027-01-09", end: "2027-02-07", len: 30 },
  { hy: 2026, name: "Mörsugur", start: "2027-02-08", end: "2027-03-09", len: 30 },
  { hy: 2026, name: "GoaManuðr", start: "2027-03-10", end: "2027-04-07", len: 29 },
  { hy: 2026, name: "EinMánuður", start: "2027-04-08", end: "2027-05-07", len: 30 },
  { hy: 2026, name: "HarpaMánuður", start: "2027-05-08", end: "2027-06-05", len: 29 },
  { hy: 2026, name: "SkerplaMánuður", start: "2027-06-06", end: "2027-07-04", len: 29 },
  { hy: 2026, name: "SolMánuður", start: "2027-07-05", end: "2027-08-03", len: 30 },
  { hy: 2026, name: "Heyannir", start: "2027-08-04", end: "2027-09-01", len: 29 },
  { hy: 2026, name: "Tvímánuður", start: "2027-09-02", end: "2027-09-30", len: 29 },
  { hy: 2027, name: "HaustManuðr", start: "2027-10-01", end: "2027-10-30", len: 30 },
  { hy: 2027, name: "GorManuðr", start: "2027-10-31", end: "2027-11-28", len: 29 },
  { hy: 2027, name: "Yulir Tungl", start: "2027-11-29", end: "2027-12-28", len: 30 },
  { hy: 2027, name: "JolManuðr", start: "2027-12-29", end: "2028-01-27", len: 30 },
  { hy: 2027, name: "Mörsugur", start: "2028-01-28", end: "2028-02-26", len: 30 },
  { hy: 2027, name: "GoaManuðr", start: "2028-02-27", end: "2028-03-26", len: 29 },
  { hy: 2027, name: "EinMánuður", start: "2028-03-27", end: "2028-04-25", len: 30 },
  { hy: 2027, name: "HarpaMánuður", start: "2028-04-26", end: "2028-05-25", len: 30 },
  { hy: 2027, name: "SkerplaMánuður", start: "2028-05-26", end: "2028-06-23", len: 29 },
  { hy: 2027, name: "SolMánuður", start: "2028-06-24", end: "2028-07-22", len: 29 },
  { hy: 2027, name: "Sumarauki", start: "2028-07-23", end: "2028-08-21", len: 30 },
  { hy: 2027, name: "Heyannir", start: "2028-08-22", end: "2028-09-19", len: 29 },
  { hy: 2027, name: "Tvímánuður", start: "2028-09-20", end: "2028-10-18", len: 29 },
];

const AUCKLAND_BLOTS = [
  { hy: 2026, name: "Winter Nights", main: "2026-05-02", time: "05:25", tide: "2026-05-01 to 2026-05-03", lunar: "14 HaustManuðr" },
  { hy: 2026, name: "Yule / Midwinter", main: "2026-07-30", time: "02:37", tide: "2026-07-29 to 2026-07-31", lunar: "15 JolManuðr" },
  { hy: 2026, name: "Sigurblót", main: "2026-10-26", time: "17:12", tide: "2026-10-25 to 2026-10-27", lunar: "14 EinMánuður" },
  { hy: 2026, name: "Midsummer", main: "2027-01-23", time: "01:18", tide: "2027-01-22 to 2027-01-24", lunar: "14 SolMánuður" },
  { hy: 2027, name: "Winter Nights", main: "2027-04-21", time: "10:28", tide: "2027-04-20 to 2027-04-22", lunar: "13 HaustManuðr" },
  { hy: 2027, name: "Yule / Midwinter", main: "2027-07-19", time: "03:46", tide: "2027-07-18 to 2027-07-20", lunar: "14 JolManuðr" },
  { hy: 2027, name: "Sigurblót", main: "2027-10-16", time: "02:48", tide: "2027-10-15 to 2027-10-17", lunar: "15 EinMánuður" },
  { hy: 2027, name: "Midsummer", main: "2028-01-12", time: "17:04", tide: "2028-01-11 to 2028-01-13", lunar: "14 SolMánuður" },
];

describe("shared engine module", () => {
  test("loads in Node and exposes Rule A helpers", () => {
    assert.equal(typeof E.computeHeathenYear, "function");
    assert.equal(typeof E.ruleAFullMoon, "function");
    assert.deepEqual(E.BLOT_NAMES_SH, E.BLOT_NAMES_NH);
  });
});

describe("18 Rule A edge cases", () => {
  for (const row of EDGE_CASES) {
    test(`${row.hem} ${row.y} ${row.name}`, () => {
      const utc = E.computeHeathenYear(row.y, row.hem, "UTC");
      const local = E.computeHeathenYear(row.y, row.hem, MINNEAPOLIS);
      const utcBlot = blotByName(utc, row.name);
      const localBlot = blotByName(local, row.name);
      assert.equal(iso(E.localCalendarJD(utcBlot.instantJD, "UTC")), row.utc);
      assert.equal(iso(localBlot.localJD), row.main);
      assert.equal(tide(localBlot.localJD), row.tide);
      assert.equal(utcBlot.instantJD, E.ruleAFullMoon(utcBlot.solarInstantJD));
    });
  }
});

describe("Rule A for every blot 2000-2100", () => {
  test("both hemispheres match getFullMoonAfter(getNextNewMoonAfter(solarEventJD))", () => {
    let checked = 0;
    for (const hem of ["north", "south"]) {
      for (let year = 2000; year <= 2100; year++) {
        const data = E.computeHeathenYear(year, hem, "UTC");
        assert.equal(data.blots.length, 4);
        for (const blot of data.blots) {
          const expected = E.getFullMoonAfter(E.getNextNewMoonAfter(blot.solarInstantJD));
          assert.equal(blot.instantJD, expected, `${hem} ${year} ${blot.name}`);
          checked += 1;
        }
      }
    }
    assert.equal(checked, 808);
  });
});

describe("Minneapolis northern reference tables", () => {
  test("blot main days, tides, and lunar dates", () => {
    for (const row of MINNEAPOLIS_BLOTS) {
      const data = E.computeHeathenYear(row.hy, "north", MINNEAPOLIS);
      const blot = blotByName(data, row.name);
      const found = lunarDate(blot.localJD, "north", MINNEAPOLIS);
      assert.equal(iso(blot.localJD), row.main, row.name);
      assert.equal(E.localTimeString(blot.instantJD, MINNEAPOLIS), row.time, row.name);
      assert.equal(tide(blot.localJD), row.tide, row.name);
      assert.equal(`${found.day} ${found.month}`, row.lunar, row.name);
    }
  });

  test("month start, end, and lengths", () => {
    for (const row of MINNEAPOLIS_MONTHS) {
      const data = E.computeHeathenYear(row.hy, "north", MINNEAPOLIS);
      const month = data.yearMonths.find((m) => m.name === row.name);
      assert.ok(month, row.name);
      assert.equal(iso(month.startJD), row.start, row.name);
      assert.equal(iso(month.endJD - 1), row.end, row.name);
      assert.equal(month.length, row.len, row.name);
    }
  });

  test("Dec 29 2026 is 20 Yulir Tungl", () => {
    const found = lunarDate(E.julianDay(2026, 12, 29), "north", MINNEAPOLIS);
    assert.equal(found.month, "Yulir Tungl");
    assert.equal(found.day, 20);
  });
});

describe("Auckland southern reference tables", () => {
  test("blot main days, tides, and lunar dates", () => {
    for (const row of AUCKLAND_BLOTS) {
      const data = E.computeHeathenYear(row.hy, "south", AUCKLAND);
      const blot = blotByName(data, row.name);
      const found = lunarDate(blot.localJD, "south", AUCKLAND);
      assert.equal(iso(blot.localJD), row.main, row.name);
      assert.equal(E.localTimeString(blot.instantJD, AUCKLAND), row.time, row.name);
      assert.equal(tide(blot.localJD), row.tide, row.name);
      assert.equal(`${found.day} ${found.month}`, row.lunar, row.name);
    }
  });

  test("southern solar labels match the northern names", () => {
    const data = E.computeHeathenYear(2026, "south", AUCKLAND);
    assert.deepEqual(
      data.solarEvents.map((s) => s.name),
      ["Autumnal Equinox", "Winter Solstice", "Spring Equinox", "Summer Solstice"]
    );
    assert.equal(iso(data.solarEvents[0].localJD), "2026-03-21");
    assert.equal(data.blots[0].name, "Winter Nights");
  });

  test("Auckland 2028 southern year has 13 months with Vetrauki", () => {
    const data = E.computeHeathenYear(2028, "south", AUCKLAND);
    assert.equal(data.yearMonths.length, 13);
    assert.equal(data.is13Month, true);
    const sol = data.yearMonths.find((m) => m.name === "SolMánuður");
    const vet = data.yearMonths.find((m) => m.name === "Vetrauki");
    assert.equal(iso(sol.startJD), "2028-12-18");
    assert.equal(iso(sol.endJD - 1), "2029-01-16");
    assert.equal(iso(vet.startJD), "2029-01-17");
    assert.equal(iso(vet.endJD - 1), "2029-02-14");
    assert.equal(data.yearMonths[10].name, "Vetrauki");
  });
});

describe("consecutive-day continuity", () => {
  for (const tz of [MINNEAPOLIS, AUCKLAND, "UTC"]) {
    for (const hem of ["north", "south"]) {
      test(`${tz} ${hem} stays continuous across two Heathen years`, () => {
        const first = E.computeHeathenYear(2026, hem, tz);
        const second = E.computeHeathenYear(2027, hem, tz);
        assert.equal(first.nextYearStartJD, second.yearStartJD);
        let prev = null;
        for (let jd = first.yearStartJD; jd < second.nextYearStartJD; jd++) {
          const found = lunarDate(jd, hem, tz);
          if (prev) {
            const sameMonth = found.month === prev.month && found.heathenYear === prev.heathenYear;
            if (sameMonth) {
              assert.equal(found.day, prev.day + 1, `${tz} ${hem} ${iso(jd)}`);
            } else {
              assert.equal(found.day, 1, `${tz} ${hem} ${iso(jd)} starts a month`);
            }
          } else {
            assert.equal(found.day, 1);
          }
          prev = found;
        }
      });
    }
  }
});

describe("calendar edge dates", () => {
  test("weekday alignment: Dec 10 2026 is a Thursday", () => {
    const jd = E.julianDay(2026, 12, 10);
    assert.equal(Math.floor(jd + 1.5) % 7, 4);
    const data = E.computeHeathenYear(2026, "north", MINNEAPOLIS);
    const month = data.yearMonths.find((m) => m.name === "Yulir Tungl");
    assert.equal(iso(month.startJD), "2026-12-10");
    assert.equal(Math.floor(month.startJD + 1.5) % 7, 4);
  });

  test("Feb 29 2028 maps to a lunar day in Minneapolis", () => {
    const found = lunarDate(E.julianDay(2028, 2, 29), "north", MINNEAPOLIS);
    assert.equal(found.month, "GoaManuðr");
    const next = lunarDate(E.julianDay(2028, 3, 1), "north", MINNEAPOLIS);
    assert.equal(next.day, found.day + 1);
  });

  test("Dec 31 stays continuous into Jan 1", () => {
    for (const tz of [MINNEAPOLIS, AUCKLAND, "UTC"]) {
      const a = lunarDate(E.julianDay(2026, 12, 31), "north", tz);
      const b = lunarDate(E.julianDay(2027, 1, 1), "north", tz);
      if (a.month === b.month) assert.equal(b.day, a.day + 1);
      else assert.equal(b.day, 1);
    }
  });

  test("Heathen year boundaries are consecutive days", () => {
    for (const tz of [MINNEAPOLIS, AUCKLAND, "UTC"]) {
      for (const hem of ["north", "south"]) {
        const data = E.computeHeathenYear(2026, hem, tz);
        const last = lunarDate(data.nextYearStartJD - 1, hem, tz);
        const next = lunarDate(data.nextYearStartJD, hem, tz);
        assert.equal(last.heathenYear, 2026);
        assert.equal(next.heathenYear, 2027);
        assert.equal(next.day, 1);
        assert.equal(next.month, "HaustManuðr");
      }
    }
  });

  test("local midnight and UTC midnight use the local calendar date", () => {
    const data = E.computeHeathenYear(2026, "north", MINNEAPOLIS);
    const winterNights = blotByName(data, "Winter Nights");
    assert.equal(iso(winterNights.localJD), "2026-10-25");
    assert.equal(iso(E.localCalendarJD(winterNights.instantJD, "UTC")), "2026-10-26");
    const utcData = E.computeHeathenYear(2026, "north", "UTC");
    assert.equal(iso(blotByName(utcData, "Winter Nights").localJD), "2026-10-26");
  });

  test("daylight saving changes do not shift month starts by elapsed hours", () => {
    const chicagoSpring = E.julianDay(2026, 3, 8);
    const chicagoFall = E.julianDay(2026, 11, 1);
    const aucklandFall = E.julianDay(2026, 4, 5);
    const aucklandSpring = E.julianDay(2026, 9, 27);
    for (const [jd, tz, hem] of [
      [chicagoSpring, MINNEAPOLIS, "north"],
      [chicagoFall, MINNEAPOLIS, "north"],
      [aucklandFall, AUCKLAND, "south"],
      [aucklandSpring, AUCKLAND, "south"],
    ]) {
      const before = lunarDate(jd - 1, hem, tz);
      const on = lunarDate(jd, hem, tz);
      const after = lunarDate(jd + 1, hem, tz);
      if (before.month === on.month) assert.equal(on.day, before.day + 1);
      else assert.equal(on.day, 1);
      if (on.month === after.month) assert.equal(after.day, on.day + 1);
      else assert.equal(after.day, 1);
    }
  });

  test("the equinox that starts a year appears on the previous displayed year", () => {
    const tz = MINNEAPOLIS;
    const prev = E.computeHeathenYear(2025, "north", tz);
    const curr = E.computeHeathenYear(2026, "north", tz);
    const eq = E.localCalendarJD(E.getSolarEvent(2026, 2), tz);
    assert.ok(eq < curr.yearStartJD);
    assert.deepEqual(
      E.getEventsForJD(eq, prev).filter((e) => e.type === "equinox").map((e) => e.name),
      ["Autumnal Equinox"]
    );
  });

  test("month day 1 is two local calendar days after the new moon date", () => {
    const data = E.computeHeathenYear(2026, "north", MINNEAPOLIS);
    for (const month of data.yearMonths) {
      assert.equal(month.startJD, E.localCalendarJD(month.newMoonJD, MINNEAPOLIS) + 2);
    }
  });
});
