import Image from 'next/image';

export default function Loftloader() {
  return (
    <>
﻿      <div className="pl-imgloading" data-max-load-time="0" data-show-close-time="15000" id="loftloader-wrapper">
         <div className="loader-section section-fade"></div>
         <div className="loader-inner">
            <div id="loader">
               <div className="imgloading-container"><span style={{backgroundImage: 'url(/images/logo-white-big.png)'}}></span></div>
               <Image alt="loader image" className="skip-lazy" height={60} src="/images/logo-white-big.png" width={118} />
            </div>
         </div>
         <div className="loader-close-button" style={{display: 'none'}}><span className="screen-reader-text">Close</span></div>
      </div>

    </>
  );
}
