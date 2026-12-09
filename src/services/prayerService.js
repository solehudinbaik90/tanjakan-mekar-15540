import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
import { site } from '@/data/site';

/**
 * Jadwal shalat bulanan dihitung di browser dengan library `adhan` (tanpa server/pihak ketiga).
 * Metode mengikuti Kemenag RI: Subuh 20°, Isya 18°, ihtiyat +2 menit, Imsak = Subuh − 10 menit.
 */
const IHTIYAT = 2;
const IMSAK_MENIT = 10;

function params() {
  const p = CalculationMethod.Singapore(); // sudut Subuh 20° / Isya 18° (sama dengan Kemenag)
  p.adjustments = { fajr: IHTIYAT, sunrise: -IHTIYAT, dhuhr: IHTIYAT, asr: IHTIYAT, maghrib: IHTIYAT, isha: IHTIYAT };
  return p;
}

const pad = (n) => String(n).padStart(2, '0');

function hhmm(date, timeZone) {
  const parts = new Intl.DateTimeFormat('id-ID', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
  const get = (t) => parts.find((x) => x.type === t)?.value ?? '00';
  return `${get('hour')}:${get('minute')}`;
}

/** @param {number} bulan 1-12  @param {number} tahun */
export function jadwalBulanan(bulan, tahun) {
  const { lat, lng, timeZone } = site.jadwalShalat;
  const coords = new Coordinates(lat, lng);
  const prm = params();
  const hariDalamBulan = new Date(tahun, bulan, 0).getDate();
  const data = [];
  for (let tgl = 1; tgl <= hariDalamBulan; tgl += 1) {
    const t = new PrayerTimes(coords, new Date(tahun, bulan - 1, tgl), prm);
    data.push({
      tanggal: `${pad(tgl)}/${pad(bulan)}/${tahun}`,
      imsak: hhmm(new Date(t.fajr.getTime() - IMSAK_MENIT * 60000), timeZone),
      subuh: hhmm(t.fajr, timeZone),
      terbit: hhmm(t.sunrise, timeZone),
      dzuhur: hhmm(t.dhuhr, timeZone),
      ashar: hhmm(t.asr, timeZone),
      maghrib: hhmm(t.maghrib, timeZone),
      isya: hhmm(t.isha, timeZone),
    });
  }
  return { sukses: true, data };
}
