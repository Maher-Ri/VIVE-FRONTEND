import Image from 'next/image';

export default function Footer({ footer }) {
  if (!footer?.isVisible) return null;

  return (
    <>
      <div id="footer-wrapper">
            <div className="elementor elementor-1671" data-elementor-id="1671" data-elementor-type="wp-post">
               <section className="elementor-section elementor-top-section elementor-element elementor-element-5a4a1a8 elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-element_type="section" data-id="5a4a1a8" data-settings='{"background_background":"classic","vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'>
                  <div className="elementor-container elementor-column-gap-default">
                     <div className="elementor-column elementor-col-25 elementor-top-column elementor-element elementor-element-d25b20d" data-element_type="column" data-id="d25b20d" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'>
                        <div className="elementor-widget-wrap elementor-element-populated">
                           <div className="elementor-element elementor-element-db8a12a elementor-widget elementor-widget-image" data-element_type="widget" data-id="db8a12a" data-settings='{"vive_image_is_animation":"false","vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}' data-widget_type="image.default">
                              <div className="elementor-widget-container">
                                 <Image alt={footer.logoImageAlt} className="attachment-large size-large wp-image-995" height={120} src={footer.logoImageUrl} width={236} />
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="elementor-column elementor-col-25 elementor-top-column elementor-element elementor-element-350c397" data-element_type="column" data-id="350c397" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'>
                        <div className="elementor-widget-wrap elementor-element-populated">
                           <div className="elementor-element elementor-element-ef9941e elementor-widget elementor-widget-text-editor" data-element_type="widget" data-id="ef9941e" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}' data-widget_type="text-editor.default">
                              {/* address contains trusted CMS HTML (e.g. <p>, <br />) */}
                              <div className="elementor-widget-container" dangerouslySetInnerHTML={{ __html: footer.address }} />
                           </div>
                        </div>
                     </div>
                     <div className="elementor-column elementor-col-25 elementor-top-column elementor-element elementor-element-40a297b" data-element_type="column" data-id="40a297b" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'>
                        <div className="elementor-widget-wrap elementor-element-populated">
                           <div className="elementor-element elementor-element-06834bb elementor-widget elementor-widget-text-editor" data-element_type="widget" data-id="06834bb" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}' data-widget_type="text-editor.default">
                              {/* openingHours contains trusted CMS HTML (e.g. <p>, <br />, &ndash;, &amp;) */}
                              <div className="elementor-widget-container" dangerouslySetInnerHTML={{ __html: footer.openingHours }} />
                           </div>
                        </div>
                     </div>
                     <div className="elementor-column elementor-col-25 elementor-top-column elementor-element elementor-element-baacfea" data-element_type="column" data-id="baacfea" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'>
                        <div className="elementor-widget-wrap elementor-element-populated">
                           <div className="elementor-element elementor-element-15c62ed elementor-shape-circle e-grid-align-right e-grid-align-mobile-left e-grid-align-tablet-left elementor-grid-0 elementor-widget elementor-widget-social-icons" data-element_type="widget" data-id="15c62ed" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}' data-widget_type="social-icons.default">
                              <div className="elementor-widget-container">
                                 <style>{`/*! elementor - v3.21.0 - 08-05-2024 */
                                    .elementor-widget-social-icons.elementor-grid-0 .elementor-widget-container,.elementor-widget-social-icons.elementor-grid-mobile-0 .elementor-widget-container,.elementor-widget-social-icons.elementor-grid-tablet-0 .elementor-widget-container{line-height:1;font-size:0}.elementor-widget-social-icons:not(.elementor-grid-0):not(.elementor-grid-tablet-0):not(.elementor-grid-mobile-0) .elementor-grid{display:inline-grid}.elementor-widget-social-icons .elementor-grid{grid-column-gap:var(--grid-column-gap,5px);grid-row-gap:var(--grid-row-gap,5px);grid-template-columns:var(--grid-template-columns);justify-content:var(--justify-content,center);justify-items:var(--justify-content,center)}.elementor-icon.elementor-social-icon{font-size:var(--icon-size,25px);line-height:var(--icon-size,25px);width:calc(var(--icon-size, 25px) + 2 * var(--icon-padding, .5em));height:calc(var(--icon-size, 25px) + 2 * var(--icon-padding, .5em))}.elementor-social-icon{--e-social-icon-icon-color:#fff;display:inline-flex;background-color:#69727d;align-items:center;justify-content:center;text-align:center;cursor:pointer}.elementor-social-icon i{color:var(--e-social-icon-icon-color)}.elementor-social-icon svg{fill:var(--e-social-icon-icon-color)}.elementor-social-icon:last-child{margin:0}.elementor-social-icon:hover{opacity:.9;color:#fff}.elementor-social-icon-android{background-color:#a4c639}.elementor-social-icon-apple{background-color:#999}.elementor-social-icon-behance{background-color:#1769ff}.elementor-social-icon-bitbucket{background-color:#205081}.elementor-social-icon-codepen{background-color:#000}.elementor-social-icon-delicious{background-color:#39f}.elementor-social-icon-deviantart{background-color:#05cc47}.elementor-social-icon-digg{background-color:#005be2}.elementor-social-icon-dribbble{background-color:#ea4c89}.elementor-social-icon-elementor{background-color:#d30c5c}.elementor-social-icon-envelope{background-color:#ea4335}.elementor-social-icon-facebook,.elementor-social-icon-facebook-f{background-color:#3b5998}.elementor-social-icon-flickr{background-color:#0063dc}.elementor-social-icon-foursquare{background-color:#2d5be3}.elementor-social-icon-free-code-camp,.elementor-social-icon-freecodecamp{background-color:#006400}.elementor-social-icon-github{background-color:#333}.elementor-social-icon-gitlab{background-color:#e24329}.elementor-social-icon-globe{background-color:#69727d}.elementor-social-icon-google-plus,.elementor-social-icon-google-plus-g{background-color:#dd4b39}.elementor-social-icon-houzz{background-color:#7ac142}.elementor-social-icon-instagram{background-color:#262626}.elementor-social-icon-jsfiddle{background-color:#487aa2}.elementor-social-icon-link{background-color:#818a91}.elementor-social-icon-linkedin,.elementor-social-icon-linkedin-in{background-color:#0077b5}.elementor-social-icon-medium{background-color:#00ab6b}.elementor-social-icon-meetup{background-color:#ec1c40}.elementor-social-icon-mixcloud{background-color:#273a4b}.elementor-social-icon-odnoklassniki{background-color:#f4731c}.elementor-social-icon-pinterest{background-color:#bd081c}.elementor-social-icon-product-hunt{background-color:#da552f}.elementor-social-icon-reddit{background-color:#ff4500}.elementor-social-icon-rss{background-color:#f26522}.elementor-social-icon-shopping-cart{background-color:#4caf50}.elementor-social-icon-skype{background-color:#00aff0}.elementor-social-icon-slideshare{background-color:#0077b5}.elementor-social-icon-snapchat{background-color:#fffc00}.elementor-social-icon-soundcloud{background-color:#f80}.elementor-social-icon-spotify{background-color:#2ebd59}.elementor-social-icon-stack-overflow{background-color:#fe7a15}.elementor-social-icon-steam{background-color:#00adee}.elementor-social-icon-stumbleupon{background-color:#eb4924}.elementor-social-icon-telegram{background-color:#2ca5e0}.elementor-social-icon-threads{background-color:#000}.elementor-social-icon-thumb-tack{background-color:#1aa1d8}.elementor-social-icon-tripadvisor{background-color:#589442}.elementor-social-icon-tumblr{background-color:#35465c}.elementor-social-icon-twitch{background-color:#6441a5}.elementor-social-icon-twitter{background-color:#1da1f2}.elementor-social-icon-viber{background-color:#665cac}.elementor-social-icon-vimeo{background-color:#1ab7ea}.elementor-social-icon-vk{background-color:#45668e}.elementor-social-icon-weibo{background-color:#dd2430}.elementor-social-icon-weixin{background-color:#31a918}.elementor-social-icon-whatsapp{background-color:#25d366}.elementor-social-icon-wordpress{background-color:#21759b}.elementor-social-icon-x-twitter{background-color:#000}.elementor-social-icon-xing{background-color:#026466}.elementor-social-icon-yelp{background-color:#af0606}.elementor-social-icon-youtube{background-color:#cd201f}.elementor-social-icon-500px{background-color:#0099e5}.elementor-shape-rounded .elementor-icon.elementor-social-icon{border-radius:10%}.elementor-shape-circle .elementor-icon.elementor-social-icon{border-radius:50%}
                                 `}</style>
                                 <div className="elementor-social-icons-wrapper elementor-grid">
                                    <span className="elementor-grid-item">
                                    <a className="elementor-icon elementor-social-icon elementor-social-icon-facebook elementor-repeater-item-463ff84" href={footer.facebookUrl} target="_blank" rel="noopener noreferrer">
                                    <span className="elementor-screen-only">Facebook</span>
                                    <i className="fab fa-facebook"></i></a>
                                    </span>
                                    <span className="elementor-grid-item">
                                    <a className="elementor-icon elementor-social-icon elementor-social-icon-twitter elementor-repeater-item-01d2e7b" href={footer.twitterUrl} target="_blank" rel="noopener noreferrer">
                                    <span className="elementor-screen-only">Twitter</span>
                                    <i className="fab fa-twitter"></i></a>
                                    </span>
                                    <span className="elementor-grid-item">
                                    <a className="elementor-icon elementor-social-icon elementor-social-icon-youtube elementor-repeater-item-2504e0c" href={footer.youtubeUrl} target="_blank" rel="noopener noreferrer">
                                    <span className="elementor-screen-only">Youtube</span>
                                    <i className="fab fa-youtube"></i></a>
                                    </span>
                                    <span className="elementor-grid-item">
                                    <a className="elementor-icon elementor-social-icon elementor-social-icon-instagram elementor-repeater-item-dea47c2" href={footer.instagramUrl} target="_blank" rel="noopener noreferrer">
                                    <span className="elementor-screen-only">Instagram</span>
                                    <i className="fab fa-instagram"></i></a>
                                    </span>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </section>
               <section className="elementor-section elementor-top-section elementor-element elementor-element-dd45ff7 elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-element_type="section" data-id="dd45ff7" data-settings='{"background_background":"classic","vive_ext_is_background_parallax":"false","vive_ext_is_background_on_scroll":"false"}'>
                  <div className="elementor-container elementor-column-gap-default">
                     <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-2ae434a" data-element_type="column" data-id="2ae434a" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'>
                        <div className="elementor-widget-wrap elementor-element-populated">
                           <div className="elementor-element elementor-element-8ba75ef elementor-widget elementor-widget-heading" data-element_type="widget" data-id="8ba75ef" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}' data-widget_type="heading.default">
                              <div className="elementor-widget-container">
                                 <div className="elementor-heading-title elementor-size-default">{footer.copyrightText}</div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-e002c08" data-element_type="column" data-id="e002c08" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}'>
                        <div className="elementor-widget-wrap elementor-element-populated">
                           <div className="elementor-element elementor-element-f431833 elementor-icon-list--layout-inline elementor-align-right elementor-mobile-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" data-element_type="widget" data-id="f431833" data-settings='{"vive_ext_link_sidemenu":"false","vive_ext_link_fullmenu":"false","vive_ext_is_sticky":"false","vive_ext_is_scrollme":"false","vive_ext_is_smoove":"false","vive_ext_is_parallax_mouse":"false","vive_ext_is_infinite":"false","vive_ext_is_fadeout_animation":"false"}' data-widget_type="icon-list.default">
                              <div className="elementor-widget-container">
                                 <ul className="elementor-icon-list-items elementor-inline-items">
                                    {footer.links.map((link, i) => (
                                       <li key={i} className="elementor-icon-list-item elementor-inline-item">
                                          <a href={link.url} target={link.target}>
                                             <span className="elementor-icon-list-text">{link.text}</span>
                                          </a>
                                       </li>
                                    ))}
                                 </ul>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </section>
            </div>
         </div>
      


    </>
  );
}
