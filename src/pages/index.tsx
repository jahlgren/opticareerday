import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Link from "next/link";
import Logo from "../core/ui/client/components/Logo";
import DoubleArrowDownIcon from "../core/ui/client/components/icons/DoubleArrowDownIcon";
import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';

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
