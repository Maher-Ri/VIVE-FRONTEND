import Image from 'next/image';

export default function ViveTrainerSection({ section }) {
  if (!section?.isVisible) return null;

  return (
    <section
      className="elementor-section elementor-top-section elementor-element elementor-element-75aa256 elementor-section-full_width elementor-section-stretched elementor-section-height-default elementor-section-height-default"
      data-element_type="section"
      data-id="75aa256"
      data-settings='{"stretch_section":"section-stretched","background_background":"classic","vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'
    >
      <div className="elementor-container elementor-column-gap-default">
        <div
          className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-a464a88"
          data-element_type="column"
          data-id="a464a88"
          data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
        >
          <div className="elementor-widget-wrap elementor-element-populated">
            <div
              className="elementor-element elementor-element-1558818 elementor-widget elementor-widget-vive-gallery-grid"
              data-element_type="widget"
              data-id="1558818"
              data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="vive-gallery-grid.default"
            >
              <div className="elementor-widget-container">
                <div className="vive-gallery-grid-content-wrapper layout-vive-five-cols has-no-space">
                  {section.galleryItems?.map((item, index) => (
                    <div
                      key={item.imageUrl}
                      className={`gallery-grid-item disable_all vive-five-cols smoove fade-in${index === section.galleryItems.length - 1 ? ' last' : ''}`}
                      data-delay={String((index + 1) * 150)}
                      data-minwidth="5000"
                      data-opacity="0"
                    >
                      <a
                        className="vive_gallery_lightbox"
                        data-rel="tg_gallery1558818"
                        data-thumb={item.thumbnailUrl}
                        href={item.imageUrl}
                      >
                        <Image
                          alt={item.imageAlt || ''}
                          className=""
                          height={610}
                          src={item.imageUrl}
                          width={610}
                        />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-bce9c01 elementor-widget__width-auto elementor-widget elementor-widget-heading"
              data-element_type="widget"
              data-id="bce9c01"
              data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="heading.default"
            >
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default">{section.heading}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
