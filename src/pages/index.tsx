import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Link from "next/link";
import Logo from "../core/ui/client/components/Logo";
import DoubleArrowDownIcon from "../core/ui/client/components/icons/DoubleArrowDownIcon";
import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';

const companyLogos = [
  { src: "logos2027/alerte-logo1b_extra.jpg", name: "Alerte-logo1B extra" },
  { src: "logos2027/alfen-elkamo-gradientrood-horizontaal.png", name: "Alfen-Elkamo-GradientRood-Horizontaal" },
  { src: "logos2027/amada_80th_logo_r_positive_gradation_mono2x.png", name: "AMADA 80Th Logo R Positive Gradation Mono2X" },
  { src: "logos2027/autocirc-erikssons-logo-1.jpg", name: "Autocirc Erikssons logo (1)" },
  { src: "logos2027/botniamarin_targa-4x4_blue_transparent-background_2025.png", name: "BotniaMarin Targa 4x4 blue transparent background 2025" },
  { src: "logos2027/bsmetall.jpg", name: "BSMetall" },
  { src: "logos2027/ekeri_logo_secondary_rgb_blue.png", name: "Ekeri logo secondary RGB blue" },
  { src: "logos2027/ekororsk-logo-vari-pms-vaaka-medium.png", name: "Ekororsk-logo-vari-PMS-vaaka-MEDIUM" },
  { src: "logos2027/eurmark-kaiser_nordic_rgb.jpg", name: "Eurmark KAISER NORDIC rgb" },
  { src: "logos2027/fluidbag-2026_squeeze__wordmark_short-addon_offblack_tradmark.png", name: "FluidBag-2026 Squeeze wordmark short addon offblack tradmark" },
  { src: "logos2027/fresh_logo_sposti-002.jpg", name: "Fresh logo sposti (002)" },
  { src: "logos2027/hilltipbaslogocmyk.png", name: "HilltipBaslogoCmyk" },
  { src: "logos2027/keymet-logo.png", name: "Keymet logo" },
  { src: "logos2027/kongsbergmaritime-horizontal-logo-ocean-depth-dark.svg", name: "KongsbergMaritime horizontal logo - Ocean Depth Dark" },
  { src: "logos2027/koto-jakobstad-logo.png", name: "KOTO Jakobstad logo" },
  { src: "logos2027/kpedu_logo.png", name: "Kpedu logo" },
  { src: "logos2027/kpedu-osuvakoulutus-logo-sininen.png", name: "Kpedu-osuvakoulutus logo sininen" },
  { src: "logos2027/kronoby-kommun-logo.jpg", name: "Kronoby kommun logo" },
  { src: "logos2027/mirka_logo_standard-2.jpg", name: "Mirka logo standard (2)" },
  { src: "logos2027/mkm-logo-pdf.png", name: "MKM LOGO PDF" },
  { src: "logos2027/norcar_port_neg.png", name: "Norcar port neg" },
  { src: "logos2027/op_botnia_vasen_cmyk_harmaa.png", name: "OP Botnia vasen CMYK harmaa" },
  { src: "logos2027/optimaplus-logo_-farg_transparent.png", name: "OptimaPlus logo färg Transparent" },
  { src: "logos2027/pple-logo.jpg", name: "PPLE-logo" },
  { src: "logos2027/prevex-logo-blue_lightblue_allaboutwatertraps_2000px-1.png", name: "Prevex-logo-blue lightblue AllAboutWaterTraps 2000px 1" },
  { src: "logos2027/prewel-logo-2-rgb-medium.jpg", name: "Prewel logo 2 RGB MEDIUM" },
  { src: "logos2027/ps-lyfttjanst-v2.png", name: "PS Lyfttjänst v2" },
  { src: "logos2027/rani-logo.png", name: "Rani-logo" },
  { src: "logos2027/snellman-logo.svg", name: "Snellman Logo" },
  { src: "logos2027/solving_38mm.jpg", name: "Solving 38mm" },
  { src: "logos2027/sth-steel-cmyk.png", name: "STH-steel-cmyk" },
  { src: "logos2027/stod_botnia_tuki_logo-utan_bakgrund.png", name: "Stöd Botnia Tuki Logo-Utan Bakgrund" },
  { src: "logos2027/sundstrom-logo.jpg", name: "Sundström-logo" },
  { src: "logos2027/varax-logo.jpg", name: "Varax logo" },
  { src: "logos2027/x-centria-logo-eng-1.jpg", name: "X.centria logo ENG (1)" },
  { src: "logos2027/x-concordia_logo.png", name: "X.Concordia logo" },
  { src: "logos2027/x-novia-logo-sv-horizontal-rgb.png", name: "X.Novia-logo-sv-horizontal-rgb" },
  { src: "logos2027/x-optimalogo.png", name: "X.OptimaLogo" },
  { src: "logos2027/x-step-utbildning_logo_rgb.png", name: "X.step-utbildning logo rgb" },
  { src: "logos2027/x-sysselsattningstjanster.png", name: "X.Sysselsättningstjänster" },
  { src: "logos2027/x-ya_logotyp_turkos_cmyk.png", name: "X.YA logotyp turkos cmyk" },
  { src: "logos2027/xx-bakgrundsbildplantany.png", name: "XX.BakgrundsbildPlantaNy" },
];

/*
const companyLogos = [
  { src: "logos/alholmen-industrial-park.png", name: "Alholmen Industrial Park" },
  { src: "logos/amada-automation-europe.png", name: "AMADA Automation Europe" },
  { src: "logos/autocirc-erikssons-ab.jpg", name: "Autocirc Erikssons Ab" },
  { src: "logos/baltic-yachts.png", name: "Baltic Yachts" },
  { src: "logos/beamex.png", name: "Beamex" },
  { src: "logos/bs-metall-ab-oy.png", name: "BS-Metall Ab Oy" },
  { src: "logos/ekorosk-ab-oy.png", name: "Ekorosk Ab Oy" },
  { src: "logos/eur-mark-oy-ab.jpg", name: "Eur-Mark Oy Ab" },
  { src: "logos/fresh-servant-oy-ab.jpg", name: "Fresh Servant Oy Ab" },
  { src: "logos/herrfors-oy-ab.jpg", name: "Herrfors Oy Ab" },
  { src: "logos/herrmans-bike-components.png", name: "Herrmans Bike Components" },
  { src: "logos/hotel-kaarle-karleby-restaurang-och-hotel.jpg", name: "Hotel Kaarle (Karleby) Restaurang och hotel" },
  { src: "logos/ingves--svanback-ab-oy.png", name: "Ingves & Svanbäck Ab Oy" },
  { src: "logos/keski-pohjanmaan-koulutusyhtyma.png", name: "Keski-Pohjanmaan koulutusyhtymä" },
  { src: "logos/korv-gorans.webp", name: "Korv-Görans" },
  { src: "logos/kronoby-kommun.jpg", name: "Kronoby kommun" },
  { src: "logos/mirka.jpg", name: "Mirka" },
  { src: "logos/mkm-solutions-ab.png", name: "MKM Solutions Ab" },
  { src: "logos/nautor-oy-ab.png", name: "Nautor Oy Ab" },
  { src: "logos/navigatorn-staden-jakobstad.png", name: "Navigatorn/ Staden Jakobstad" },
  { src: "logos/nordic-lights-ltd.png", name: "Nordic Lights Ltd." },
  { src: "logos/nordic-rakennus-oy.jpg", name: "Nordic Rakennus Oy" },
  { src: "logos/nordpipe-composite-engineering-oy.png", name: "Nordpipe Composite Engineering Oy" },
  { src: "logos/ostp-finland-oy-ab.png", name: "OSTP Finland Oy Ab" },
  { src: "logos/pedersorenejdens-kommunalanstallda-jhl-rf.png", name: "Pedersörenejdens kommunalanställda JHL rf" },
  { src: "logos/pple-the-people-company-ab--oy.jpg", name: "PPLE The People Company Ab  Oy" },
  { src: "logos/rani-plast--ab-oy.png", name: "Rani Plast  Ab Oy" },
  { src: "logos/saxdor-yachts-oy.jpg", name: "Saxdor Yachts Oy" },
  { src: "logos/snellmans-kottforadling-ab.svg", name: "Snellmans Köttförädling Ab" },
  { src: "logos/solving-ab-oy.jpg", name: "Solving Ab Oy" },
  { src: "logos/staden-jakobstadintegrations-worksintegrationsenheten.png", name: "Staden Jakobstad/Integrations Works/Integrationsenheten" },
  { src: "logos/sundstrom-infra-ab.jpg", name: "Sundström Infra Ab" },
  { src: "logos/tetrix-ab-oy.jpg", name: "TETRIX Ab Oy" },
  { src: "logos/upm-kymmene-oyj-pietarsaari-pulp-mill.png", name: "UPM-Kymmene Oyj, Pietarsaari Pulp Mill" },
  { src: "logos/varax-products-oy-ab.png", name: "Varax-Products Oy Ab" },
  { src: "logos/yrkeshogskolan-novia.jpg", name: "Yrkeshögskolan Novia" },
  { src: "logos/osterbottens-valfardsomrade.png", name: "Österbottens välfärdsområde" }
];
*/

const IndexPage = () => {
  const {t, i18n} = useTranslation();

  const changeLangLocale = {
    sv: 'fi',
    fi: 'sv'
  }

  return (
    <div className="flex h-full flex-col items-center p-4">
     <div className="flex min-h-[70vh] flex-col items-center justify-center">
        <Logo />
        <Link 
          className="hover:text-primary text-primary-dark mt-4 font-medium hover:opacity-90" href="/"
          locale={changeLangLocale[i18n.language as 'sv'|'fi']}
        >{t("change-lang")}</Link>

        <h1 className="mb-10 mt-10 text-2xl font-light sm:mt-20 md:text-3xl">{t("welcome-heading")}</h1>

        <p className="w-full max-w-[700px] text-center text-lg">{t("welcome-message")}</p>

        <Link href="/quiz" className="bg-primary text-on-primary hover:bg-primary-light relative mt-12 flex select-none items-center justify-center rounded-full px-14 py-5 font-medium outline-0 disabled:bg-gray-300">{t("open-quiz")}</Link>
     </div>

     <div className="flex w-full max-w-[1280px] flex-col items-center md:mt-6">
        <h3 className="w-full py-4 text-center font-medium">{t("participating-companies")}</h3>
        <div className="fill-typography-black mb-8">
          <DoubleArrowDownIcon size={40} />
        </div>
        <div className="flex w-full max-w-[1000px] flex-wrap justify-center gap-20">
          {companyLogos.map(logo => (
            <div key={logo.src} className="flex w-[250px] items-center justify-center">
              <img src={logo.src} alt={logo.name} className="object-contain" />
            </div>
          ))}
        </div>
     </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async ({locale}) => {
  return {
    props: {
      ...(await serverSideTranslations(locale!, ['common']))
    }
  }
}

export default IndexPage;
