import Script from 'next/script';
import { Roboto, Kanit, Inter, Work_Sans } from 'next/font/google';
import './globals.css';
import Loftloader from './components/Loftloader';
import MobileMenu from './components/MobileMenu';
import NavHeaders from './components/NavHeaders';
import Footer from './components/Footer';
import LoftloaderDismiss from './components/LoftloaderDismiss';
import { getSiteSettings } from './lib/siteSettings';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '700', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-roboto',
});

const kanit = Kanit({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-kanit',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-work-sans',
});

export const metadata = {
  title: 'Vive | Fitness & Gym',
  description: 'Vive Fitness & Gym Theme',
  icons: {
    icon: [
      { url: '/images/cropped-TG-Thumb-192x192-1-150x150.png', sizes: '32x32' },
      { url: '/images/cropped-TG-Thumb-192x192-1.png', sizes: '192x192' },
    ],
  },
};

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings();
  const fontVars = [roboto.variable, kanit.variable, inter.variable, workSans.variable].join(' ');

  return (
    <html lang="en-US" data-menu="leftalign" className={fontVars}>
      <head>
        {/* Vendor CSS - served as static assets; relative paths inside these files
            depend on the /public/ directory structure, so they cannot be bundled */}
        <link rel="stylesheet" href="/css/dashicons.min.css" />
        <link rel="stylesheet" href="/css/reset.css" />
        <link rel="stylesheet" href="/css/wordpress.css" />
        <link rel="stylesheet" href="/css/screen.css" />
        <link rel="stylesheet" href="/css/modulobox.css" />
        <link rel="stylesheet" href="/css/left-align-menu.css" />
        <link rel="stylesheet" href="/css/font-awesome.min.css" />
        <link rel="stylesheet" href="/css/themify-icons.css" />
        <link rel="stylesheet" href="/css/tooltipster.css" />
        <link rel="stylesheet" href="/css/demo.css" />
        <link rel="stylesheet" href="/css/loftloader.min.css" />
        <link rel="stylesheet" href="/css/elementor-icons.min.css" />
        <link rel="stylesheet" href="/css/frontend-lite.min.css" />
        <link rel="stylesheet" href="/css/swiper.min.css" />
        <link rel="stylesheet" href="/css/post-6.css" />
        <link rel="stylesheet" href="/css/animatedheadline.css" />
        <link rel="stylesheet" href="/css/justifiedGallery.css" />
        <link rel="stylesheet" href="/css/flickity.css" />
        <link rel="stylesheet" href="/css/owl.theme.default.min.css" />
        <link rel="stylesheet" href="/css/switchery.css" />
        <link rel="stylesheet" href="/css/vive-elementor.css" />
        <link rel="stylesheet" href="/css/vive-elementor-responsive.css" />
        <link rel="stylesheet" href="/css/post-1682.css" />
        <link rel="stylesheet" href="/css/post-3202.css" />
        <link rel="stylesheet" href="/css/post-2952.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/css/solid.min.css" />
        <link rel="stylesheet" href="/css/widget-icon-list.min.css" />
        <link rel="stylesheet" href="/css/post-1656.css" />
        <link rel="stylesheet" href="/css/post-4307.css" />
        <link rel="stylesheet" href="/css/post-1671.css" />
        <link rel="stylesheet" href="/css/post-1177.css" />
        <link rel="stylesheet" href="/css/animations.min.css" />
        <link rel="stylesheet" href="/css/brands.min.css" />
        <style>{`
          * { box-sizing: border-box; }
          #loftloader-wrapper .loader-section { background: #000000; opacity: 1; }
          #loftloader-wrapper.pl-imgloading #loader { width: 118px; }
          #loftloader-wrapper.pl-imgloading #loader span { background-size: cover; background-image: url(/images/logo-white-big.png); }
          .wp-block-button__link{color:#fff;background-color:#32373c;border-radius:9999px;box-shadow:none;text-decoration:none;padding:calc(.667em + 2px) calc(1.333em + 2px);font-size:1.125em}
          .wp-block-file__button{background:#32373c;color:#fff;text-decoration:none}
          .rll-youtube-player,[data-lazy-src]{display:none !important}
        `}</style>
        <Script src="/js/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/js/jquery-migrate.min.js" strategy="beforeInteractive" />
        <Script src="/js/jquery.blockUI.min.js" strategy="beforeInteractive" />
        <Script src="/js/js.cookie.min.js" strategy="beforeInteractive" />
        <Script id="vive-config" strategy="beforeInteractive">{`
          var tgAjax = {"ajaxurl":"handler.php","ajax_nonce":"53add3d4b2"};
          var vivePluginParams = {"backTitle":"Back"};
          var viveParams = {"menulayout":"leftalign","fixedmenu":"1","footerreveal":"","headercontent":"content","lightboxthumbnails":"no_thumbnail","lightboxtimer":"7000"};
          var elementorFrontendConfig = {"environmentMode":{"edit":false,"wpPreview":false,"isScriptDebug":false},"i18n":{"shareOnFacebook":"Share on Facebook","shareOnTwitter":"Share on Twitter","pinIt":"Pin it","download":"Download","downloadImage":"Download image","fullscreen":"Fullscreen","zoom":"Zoom","share":"Share","playVideo":"Play Video","previous":"Previous","next":"Next","close":"Close"},"is_rtl":false,"breakpoints":{"xs":0,"sm":480,"md":768,"lg":1025,"xl":1440,"xxl":1600},"responsive":{"breakpoints":{"mobile":{"label":"Mobile Portrait","value":767,"default_value":767,"direction":"max","is_enabled":true},"tablet":{"label":"Tablet Portrait","value":1024,"default_value":1024,"direction":"max","is_enabled":true}}},"version":"3.21.5","is_static":false,"experimentalFeatures":{"e_optimized_assets_loading":true,"e_optimized_css_loading":true,"e_swiper_latest":true},"urls":{"assets":"js/plugins/elementor/assets/"},"swiperClass":"swiper","settings":{"page":[],"editorPreferences":[]},"kit":{"active_breakpoints":["viewport_mobile","viewport_tablet"],"lightbox_enable_counter":"yes","lightbox_enable_fullscreen":"yes","lightbox_enable_zoom":"yes","lightbox_enable_share":"yes","lightbox_title_src":"title","lightbox_description_src":"description"},"post":{"id":0,"title":"","excerpt":"","featuredImage":false}};
        `}</Script>
      </head>
      <body className="theme-vive woocommerce-no-js lightbox-white leftalign loftloader-lite-enabled elementor-default elementor-kit-6">
        <Loftloader />
        <LoftloaderDismiss />
        <div id="perspective">
          <MobileMenu />
          <div className="" id="wrapper">
            <NavHeaders navbar={settings?.navbar ?? null} />
            {children}
            <Footer footer={settings?.footer ?? null} />
          </div>
          <a href="#" id="go-to-top">
            <span className="ti-arrow-up"></span>
          </a>
        </div>

        <Script src="/js/switchery.js" strategy="afterInteractive" />
        <Script src="/js/imagesloaded.min.js" strategy="afterInteractive" />
        <Script src="/js/masonry.min.js" strategy="afterInteractive" />
        <Script src="/js/effect.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.lazy.js" strategy="afterInteractive" />
        <Script src="/js/modulobox.js" strategy="afterInteractive" />
        <Script src="/js/jquery.parallax-scroll.js" strategy="afterInteractive" />
        <Script src="/js/jquery.smoove.js" strategy="afterInteractive" />
        <Script src="/js/parallax.js" strategy="afterInteractive" />
        <Script src="/js/jquery.blast.js" strategy="afterInteractive" />
        <Script src="/js/jarallax.js" strategy="afterInteractive" />
        <Script src="/js/jquery.sticky-sidebar.js" strategy="afterInteractive" />
        <Script src="/js/vive-elementor.js" strategy="afterInteractive" />
        <Script src="/js/sourcebuster.min.js" strategy="afterInteractive" />
        <Script src="/js/core.min.js" strategy="afterInteractive" />
        <Script src="/js/tweenmax.min.js" strategy="afterInteractive" />
        <Script src="/js/vive-plugins.js" strategy="afterInteractive" />
        <Script src="/js/vive-custom.js" strategy="afterInteractive" />
        <Script src="/js/jquery-tooltipster.js" strategy="afterInteractive" />
        <Script src="/js/loftloader.min.js" strategy="afterInteractive" />
        <Script src="/js/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/js/flickity.pkgd.js" strategy="afterInteractive" />
        <Script src="/js/tilt.jquery.js" strategy="afterInteractive" />
        <Script src="/js/jquery.animatedheadline.js" strategy="afterInteractive" />
        <Script src="/js/webpack.runtime.min.js" strategy="afterInteractive" />
        <Script src="/js/frontend-modules.min.js" strategy="afterInteractive" />
        <Script src="/js/waypoints.min.js" strategy="afterInteractive" />
        <Script src="/js/frontend.min.js" strategy="afterInteractive" />
        <Script src="/js/lazyload.min.js" strategy="lazyOnload" />
        <Script id="vive-lazy-init" strategy="afterInteractive">{`
          window.addEventListener('DOMContentLoaded', function() {
            if (typeof jQuery !== 'undefined') {
              jQuery("img.lazy").each(function() {
                var currentImg = jQuery(this);
                if (typeof jQuery(this).Lazy === 'function') {
                  jQuery(this).Lazy({
                    onFinishedAll: function() {
                      currentImg.parent("div.post-featured-image-hover").removeClass("lazy");
                      currentImg.parent(".vive_gallery_lightbox").parent("div.gallery_grid_item").removeClass("lazy");
                      currentImg.parent("div.gallery_grid_item").removeClass("lazy");
                    }
                  });
                }
              });
              jQuery(document).ready(function() {
                if (typeof jQuery(".themegoods-parallax").jarallax === 'function') {
                  jQuery(".themegoods-parallax").jarallax({ speed: 0.8 });
                }
                if (typeof jQuery(".demotip").tooltipster === 'function') {
                  jQuery(".demotip").tooltipster({ position:"left", multiple:true, theme:"tooltipster-shadow", delay:0 });
                }
              });
            }
          });
          window.lazyLoadOptions = {
            elements_selector: "iframe[data-lazy-src]",
            data_src: "lazy-src", data_srcset: "lazy-srcset", data_sizes: "lazy-sizes",
            class_loading: "lazyloading", class_loaded: "lazyloaded", threshold: 300
          };
        `}</Script>
      </body>
    </html>
  );
}