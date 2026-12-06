// Beranda tersusun dari komponen section di components/home.
import HeroSlider from '@/components/home/HeroSlider';
import InfoBar from '@/components/home/InfoBar';
import Sambutan from '@/components/home/Sambutan';
import Aparatur from '@/components/home/Aparatur';
import AparaturModal from '@/components/home/AparaturModal';
import Agenda from '@/components/home/Agenda';
import WilayahLapak from '@/components/home/WilayahLapak';
import BeritaTerkini from '@/components/home/BeritaTerkini';
import KomentarPembaca from '@/components/home/KomentarPembaca';
import LaporanKegiatan from '@/components/home/LaporanKegiatan';
import GaleriVideo from '@/components/home/GaleriVideo';
import GaleriVideoPopup from '@/components/home/GaleriVideoPopup';
import Layanan from '@/components/home/Layanan';
import LapakDesa from '@/components/home/LapakDesa';
import JadwalShalat from '@/components/home/JadwalShalat';
import StatistikPenduduk from '@/components/home/StatistikPenduduk';
import SmartInsight from '@/components/home/SmartInsight';
import Apbdes from '@/components/home/Apbdes';
import SinergiProgram from '@/components/home/SinergiProgram';
import JamKerja from '@/components/home/JamKerja';

export default function View() {
  return (
    <main>
      <HeroSlider />
      <InfoBar />
      <div className="container my-4">
        <Sambutan />
        <Aparatur />
        <AparaturModal />
        <Agenda />
        <WilayahLapak />
        <BeritaTerkini />
        <KomentarPembaca />
        <LaporanKegiatan />
        <GaleriVideo />
        <GaleriVideoPopup />
        <Layanan />
        <LapakDesa />
        <JadwalShalat />
        <StatistikPenduduk />
        <SmartInsight />
        <Apbdes />
        <SinergiProgram />
        <JamKerja />
      </div>

    </main>
  );
}
