import HeroSection from "../components/about/HeroSection";
import CheckoutSection from "../components/about/CheckoutSection";
import ProcessSection from "../components/about/ProcessSection";
import ScheduleSection from "../components/about/ScheduleSection";
import ViveTrainerSection from "../components/about/ViveTrainerSection";

export default function AboutContent({ headerSection, checkoutSection, processSection, scheduleSection, viveTrainerSection }) {
  return (
    <>
      <div className="no-title" id="page-content-wrapper">
        <div className="inner">
          <div className="inner-wrapper">
            <div className="sidebar-content fullwidth">
              <div className="elementor elementor-3202" data-elementor-id="3202" data-elementor-type="wp-page">
                {/* section 1 : HEADER SECTION */}
                <HeroSection section={headerSection} />
                {/* section 2 : CHECKOUT SECTION */}
                <CheckoutSection section={checkoutSection} />
                {/* section 3 : PROCESS SECTION */}
                <ProcessSection section={processSection} />
                {/* section 4 : SCHEDULE SECTION */}
                <ScheduleSection section={scheduleSection} />
                {/* section 5 : VIVETRAINER SECTION */}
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
