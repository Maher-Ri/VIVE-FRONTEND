import Image from 'next/image';

export default function PricingSection({ section }) {
  if (!section?.isVisible) return null;

  return (
    <section
      className="elementor-section elementor-top-section elementor-element elementor-element-0a29367 elementor-section-stretched elementor-section-boxed elementor-section-height-default elementor-section-height-default"
      data-element_type="section"
      data-id="0a29367"
      data-settings='{"stretch_section":"section-stretched","background_background":"classic","shape_divider_top":"tilt","shape_divider_bottom":"tilt","vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'
    >
      <div className="elementor-shape elementor-shape-top" data-negative="false">
        <svg preserveAspectRatio="none" viewBox="0 0 1000 100" xmlns="http://www.w3.org/2000/svg">
          <path className="elementor-shape-fill" d="M0,6V0h1000v100L0,6z"></path>
        </svg>
      </div>
      <div className="elementor-shape elementor-shape-bottom" data-negative="false">
        <svg preserveAspectRatio="none" viewBox="0 0 1000 100" xmlns="http://www.w3.org/2000/svg">
          <path className="elementor-shape-fill" d="M0,6V0h1000v100L0,6z"></path>
        </svg>
      </div>
      <div className="elementor-container elementor-column-gap-default">
        <div
          className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-da0436e"
          data-element_type="column"
          data-id="da0436e"
          data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
        >
          <div className="elementor-widget-wrap elementor-element-populated">
            <div
              className="elementor-element elementor-element-d59d060 elementor-widget__width-auto elementor-widget elementor-widget-image"
              data-element_type="widget"
              data-id="d59d060"
              data-settings='{"vive_ext_is_smoove":"true","vive_ext_smoove_disable":"769","vive_ext_smoove_duration":1200,"vive_ext_smoove_scalex":{"unit":"px","size":0.6999999999999999555910790149937383830547332763671875,"sizes":[]},"vive_ext_smoove_scaley":{"unit":"px","size":0.6999999999999999555910790149937383830547332763671875,"sizes":[]},"vive_ext_smoove_translatey":{"unit":"px","size":50,"sizes":[]},"vive_image_is_animation":"false","vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_smoove_rotatex":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_rotatey":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_rotatez":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_translatex":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_translatez":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_skewx":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_skewy":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_transform_originx":{"unit":"px","size":50,"sizes":[]},"vive_ext_smoove_transform_originy":{"unit":"px","size":50,"sizes":[]},"vive_ext_smoove_perspective":{"unit":"px","size":1000,"sizes":[]},"vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="image.default"
            >
              <div className="elementor-widget-container">
                <Image
                  alt={section.sectionIconAlt || ''}
                  className="attachment-large size-large wp-image-211"
                  height={48}
                  src={section.sectionIconUrl}
                  width={76}
                />
              </div>
            </div>
            <div
              className="elementor-element elementor-element-3b0f986 elementor-widget elementor-widget-heading"
              data-element_type="widget"
              data-id="3b0f986"
              data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="heading.default"
            >
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default">{section.headingLine1}</h2>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-a3b6129 elementor-widget elementor-widget-heading"
              data-element_type="widget"
              data-id="a3b6129"
              data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="heading.default"
            >
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default">{section.headingLine2}</h2>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-7df471c elementor-widget elementor-widget-text-editor"
              data-element_type="widget"
              data-id="7df471c"
              data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="text-editor.default"
            >
              <div className="elementor-widget-container">
                <div dangerouslySetInnerHTML={{ __html: section.description }} />
              </div>
            </div>
            <div
              className="elementor-element elementor-element-59a8150 elementor-widget__width-auto elementor-widget elementor-widget-button"
              data-element_type="widget"
              data-id="59a8150"
              data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="button.default"
            >
              <div className="elementor-widget-container">
                <div className="elementor-button-wrapper">
                  <a
                    className="elementor-button elementor-button-link elementor-size-sm elementor-animation-rotate"
                    href={section.buttonUrl}
                  >
                    <span className="elementor-button-content-wrapper">
                      <span className="elementor-button-text">{section.buttonText}</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <section
              className="elementor-section elementor-inner-section elementor-element elementor-element-bfaca53 elementor-section-boxed elementor-section-height-default elementor-section-height-default"
              data-element_type="section"
              data-id="bfaca53"
              data-settings='{"vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'
            >
              <div className="elementor-container elementor-column-gap-default">
                <link href="/css/widget-icon-list.min.css" rel="stylesheet" />
                {section.cards?.map((card) => (
                  <div
                    key={card.title}
                    className="elementor-column elementor-col-33 elementor-inner-column elementor-element"
                    data-element_type="column"
                    data-settings='{"background_background":"classic","vive_ext_is_smoove":"true","vive_ext_smoove_disable":"769","vive_ext_smoove_duration":1200,"vive_ext_smoove_rotatex":{"unit":"px","size":-90,"sizes":[]},"vive_ext_smoove_translatey":{"unit":"px","size":120,"sizes":[]},"vive_ext_smoove_translatez":{"unit":"px","size":-190,"sizes":[]},"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_smoove_scalex":{"unit":"px","size":1,"sizes":[]},"vive_ext_smoove_scaley":{"unit":"px","size":1,"sizes":[]},"vive_ext_smoove_rotatey":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_rotatez":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_translatex":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_skewx":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_skewy":{"unit":"px","size":0,"sizes":[]},"vive_ext_smoove_transform_originx":{"unit":"px","size":50,"sizes":[]},"vive_ext_smoove_transform_originy":{"unit":"px","size":50,"sizes":[]},"vive_ext_smoove_perspective":{"unit":"px","size":1000,"sizes":[]},"vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-element elementor-widget elementor-widget-heading" data-element_type="widget" data-widget_type="heading.default">
                        <div className="elementor-widget-container">
                          <h2 className="elementor-heading-title elementor-size-default">{card.title}</h2>
                        </div>
                      </div>
                      <div className="elementor-element elementor-widget-divider--view-line elementor-widget elementor-widget-divider" data-element_type="widget" data-widget_type="divider.default">
                        <div className="elementor-widget-container">
                          <div className="elementor-divider">
                            <span className="elementor-divider-separator"></span>
                          </div>
                        </div>
                      </div>
                      <div className="elementor-element elementor-widget elementor-widget-heading" data-element_type="widget" data-widget_type="heading.default">
                        <div className="elementor-widget-container">
                          <div className="elementor-heading-title elementor-size-default">{card.price}</div>
                        </div>
                      </div>
                      <div className="elementor-element elementor-widget elementor-widget-heading" data-element_type="widget" data-widget_type="heading.default">
                        <div className="elementor-widget-container">
                          <div className="elementor-heading-title elementor-size-default">{card.validity}</div>
                        </div>
                      </div>
                      <div className="elementor-element elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" data-element_type="widget" data-widget_type="icon-list.default">
                        <div className="elementor-widget-container">
                          <ul className="elementor-icon-list-items">
                            {card.features?.map((feature) => (
                              <li key={feature} className="elementor-icon-list-item">
                                <span className="elementor-icon-list-icon"><i aria-hidden="true" className="fas fa-check"></i> </span>
                                <span className="elementor-icon-list-text">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
