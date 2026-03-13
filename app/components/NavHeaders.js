import Image from 'next/image';

// Renders the mega-menu preview image grid for items with hasMegaMenu: true.
// Previews are shown in rows of 5 (elementor-col-20 = 20% width each).
function MegaMenuGrid({ previews }) {
  const rows = [];
  for (let i = 0; i < previews.length; i += 5) {
    rows.push(previews.slice(i, i + 5));
  }

  return (
    <div className="elementor-megamenu-wrapper">
      <div className="elementor elementor-4307" data-elementor-id="4307" data-elementor-type="wp-post">
        <section
          className="elementor-section elementor-top-section elementor-element elementor-element-b40bdd5 elementor-section-boxed elementor-section-height-default elementor-section-height-default"
          data-element_type="section"
          data-id="b40bdd5"
          data-settings='{"background_background":"classic","vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'
        >
          <div className="elementor-container elementor-column-gap-default">
            <div
              className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-0168e65"
              data-element_type="column"
              data-id="0168e65"
              data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
            >
              <div className="elementor-widget-wrap elementor-element-populated">
                {rows.map((row, rowIdx) => (
                  <section
                    key={rowIdx}
                    className="elementor-section elementor-inner-section elementor-element elementor-section-boxed elementor-section-height-default elementor-section-height-default"
                    data-element_type="section"
                    data-settings='{"vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'
                  >
                    <div className="elementor-container elementor-column-gap-default">
                      {row.map((preview, colIdx) => (
                        <div
                          key={colIdx}
                          className="elementor-column elementor-col-20 elementor-inner-column elementor-element"
                          data-element_type="column"
                          data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
                        >
                          <div className="elementor-widget-wrap elementor-element-populated">
                            <div
                              className="elementor-element elementor-widget elementor-widget-image"
                              data-element_type="widget"
                              data-settings='{"vive_image_is_animation":"false","vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
                              data-widget_type="image.default"
                            >
                              <div className="elementor-widget-container">
                                <a href={preview.url}>
                                  <Image
                                    alt={preview.previewImageAlt}
                                    height={350}
                                    width={350}
                                    src={preview.previewImageUrl}
                                    priority={rowIdx === 0 && colIdx === 0}
                                  />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// Renders the desktop navigation <ul> with support for:
//   - Mega menu (hasMegaMenu: true + megaMenuPreviews[])
//   - 2-level dropdowns (subItems[] → subSubItems[])
function NavMenu({ items, menuId }) {
  return (
    <ul className="nav" id={menuId}>
      {items.map((item, i) => {
        const hasSubItems = item.subItems?.length > 0;
        const hasChildren = hasSubItems || item.hasMegaMenu;
        const liClass = [
          'menu-item menu-item-type-post_type menu-item-object-page',
          hasChildren ? 'menu-item-has-children arrow' : '',
          item.hasMegaMenu ? 'elementor-megamenu megamenu' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <li key={i} className={liClass}>
            <a href={item.url}>
              <span className="vive-menu-title">{item.label}</span>
            </a>

            {item.hasMegaMenu && item.megaMenuPreviews?.length > 0 && (
              <MegaMenuGrid previews={item.megaMenuPreviews} />
            )}

            {hasSubItems && (
              <ul className="sub-menu">
                {item.subItems.map((sub, j) => {
                  const hasSubSubItems = sub.subSubItems?.length > 0;
                  return (
                    <li
                      key={j}
                      className={`menu-item menu-item-type-post_type menu-item-object-page${hasSubSubItems ? ' menu-item-has-children arrow' : ''}`}
                    >
                      <a href={sub.url}>
                        <span className="vive-menu-title">{sub.label}</span>
                      </a>
                      {hasSubSubItems && (
                        <ul className="sub-menu">
                          {sub.subSubItems.map((subsub, k) => (
                            <li key={k} className="menu-item menu-item-type-post_type menu-item-object-page">
                              <a href={subsub.url}>
                                <span className="vive-menu-title">{subsub.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const COLUMN_SETTINGS =
  '{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}';

// Shared inner structure rendered in both the regular and sticky header wrappers.
function NavInner({ navbar, menuId }) {
  return (
    <section
      className="elementor-section elementor-top-section elementor-element elementor-element-bfcb090 elementor-section-boxed elementor-section-height-default elementor-section-height-default"
      data-element_type="section"
      data-id="bfcb090"
      data-settings='{"background_background":"classic","vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'
    >
      <div className="elementor-container elementor-column-gap-default">
        {/* Logo */}
        <div
          className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-9d8be23"
          data-element_type="column"
          data-id="9d8be23"
          data-settings={COLUMN_SETTINGS}
        >
          <div className="elementor-widget-wrap elementor-element-populated">
            <div
              className="elementor-element elementor-element-2cdf4c1 elementor-widget__width-auto elementor-widget elementor-widget-image"
              data-element_type="widget"
              data-id="2cdf4c1"
              data-settings='{"vive_image_is_animation":"false","vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="image.default"
            >
              <div className="elementor-widget-container">
                <style>{`/*! elementor - v3.21.0 - 08-05-2024 */
                   .elementor-widget-image{text-align:center}.elementor-widget-image a{display:inline-block}.elementor-widget-image a img[src$=".svg"]{width:48px}.elementor-widget-image img{vertical-align:middle;display:inline-block}
                `}</style>
                <a href={navbar.logoLinkUrl}>
                  <Image
                    alt={navbar.logoImageAlt}
                    className="attachment-large size-large wp-image-31"
                    height={68}
                    src={navbar.logoImageUrl}
                    width={132}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop navigation menu */}
        <div
          className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-d3768f0 elementor-hidden-tablet elementor-hidden-mobile"
          data-element_type="column"
          data-id="d3768f0"
          data-settings={COLUMN_SETTINGS}
        >
          <div className="elementor-widget-wrap elementor-element-populated">
            <div
              className="elementor-element elementor-element-b7c4f57 elementor-widget__width-auto elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-vive-navigation-menu"
              data-element_type="widget"
              data-id="b7c4f57"
              data-settings={COLUMN_SETTINGS}
              data-widget_type="vive-navigation-menu.default"
            >
              <div className="elementor-widget-container">
                <div className="themegoods-navigation-wrapper menu_style2">
                  <div className="menu-main-menu-container">
                    <NavMenu items={navbar.items} menuId={menuId} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: cart icon + CTA button + mobile hamburger */}
        <div
          className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-b654120"
          data-element_type="column"
          data-id="b654120"
          data-settings={COLUMN_SETTINGS}
        >
          <div className="elementor-widget-wrap elementor-element-populated">
            <div
              className="elementor-element elementor-element-0434910 elementor-widget__width-auto elementor-widget elementor-widget-vive-cart-icon"
              data-element_type="widget"
              data-id="0434910"
              data-settings={COLUMN_SETTINGS}
              data-widget_type="vive-cart-icon.default"
            >
              <div className="elementor-widget-container">
                <div className="vive-cart-icon">
                  <div className="vive-cart-wrapper">
                    <a className="vive-cart-mini-cart-link" href="/" title="View Cart">
                      <div className="vive-cart-counter">0</div>
                      <Image
                        alt="View Cart"
                        className="vive-cart-icon-image"
                        height={71}
                        src="/images/shop-bag-icon.png"
                        width={51}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="elementor-element elementor-element-7cfe269 elementor-widget__width-auto elementor-hidden-mobile elementor-widget elementor-widget-button"
              data-element_type="widget"
              data-id="7cfe269"
              data-settings={COLUMN_SETTINGS}
              data-widget_type="button.default"
            >
              <div className="elementor-widget-container">
                <div className="elementor-button-wrapper">
                  <a
                    className="elementor-button elementor-button-link elementor-size-sm elementor-animation-rotate"
                    href={navbar.buttonUrl}
                  >
                    <span className="elementor-button-content-wrapper">
                      <span className="elementor-button-text">{navbar.buttonText}</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div
              className="elementor-element elementor-element-d1f2195 elementor-widget__width-auto elementor-hidden-desktop elementor-view-default elementor-widget elementor-widget-icon"
              data-element_type="widget"
              data-id="d1f2195"
              data-settings='{"vive_ext_link_sidemenu":"true","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'
              data-widget_type="icon.default"
            >
              <div className="elementor-widget-container">
                <div className="elementor-icon-wrapper">
                  <a className="elementor-icon" href="#">
                    <i aria-hidden="true" className="fas fa-stream"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function NavHeaders({ navbar }) {
  if (!navbar?.isVisible) return null;

  return (
    <>
      <div className="main-menu-wrapper" id="elementor-header">
        <div className="elementor elementor-1656" data-elementor-id="1656" data-elementor-type="wp-post">
          <NavInner navbar={navbar} menuId="nav_menu40" />
        </div>
      </div>
      <div className="main-menu-wrapper" id="elementor-sticky-header">
        <div className="elementor elementor-1656" data-elementor-id="1656" data-elementor-type="wp-post">
          <NavInner navbar={navbar} menuId="nav_menu1" />
        </div>
      </div>
    </>
  );
}
