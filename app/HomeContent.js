import HeadingSection from "./components/home/HeadingSection";
import OurClassesSection from "./components/home/OurClassesSection";
import ServicesSection from "./components/home/ServicesSection";
import PoweredBySection from "./components/home/PoweredBySection";
import GallerySection from "./components/home/GallerySection";
import CustomersSection from "./components/home/CustomersSection";
import PricingSection from "./components/home/PricingSection";
import ScheduleSection from "./components/home/ScheduleSection";
import ViveTrainerSection from "./components/home/ViveTrainerSection";

export default function HomeContent({
  headingSection,
  ourClassesSection,
  servicesSection,
  ourCustomersSection,
  pricingSection,
  scheduleSection,
  viveTrainerSection,
}) {
  return (
    <>
      <div className="no-title" id="page-content-wrapper">
        <div className="inner">
          <div className="inner-wrapper">
            <div className="sidebar-content fullwidth">
              <div
                className="elementor elementor-1682"
                data-elementor-id="1682"
                data-elementor-type="wp-page"
              >
                <HeadingSection section={headingSection} />
                <OurClassesSection section={ourClassesSection} />
                <ServicesSection section={servicesSection} />
                <PoweredBySection />
                <GallerySection />
                <CustomersSection section={ourCustomersSection} />
                <PricingSection section={pricingSection} />
                <ScheduleSection section={scheduleSection} />
                <ViveTrainerSection section={viveTrainerSection} />
              </div>
              <div className="comment_disable_clearer"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
