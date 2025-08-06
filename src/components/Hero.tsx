import mobileHeader from "../assets/images/mobile/image-header.jpg";
import desktopHeader from "../assets/images/desktop/image-header.jpg";

import arrowDown from "../assets/images/icon-arrow-down.svg";

function Hero() {
  return (
    <div className="relative w-full h-auto">
      <picture>
        <source srcSet={desktopHeader} media="(min-width: 768px)" />
        <img src={mobileHeader} alt="" className="w-full h-auto object-cover" />
      </picture>

      {/* Overlayed text */}
      <div className="absolute top-35 md:top-51 left-1/2 transform -translate-x-1/2 text-center z-10">
        <p className="text-[2.5rem] leading-[3.2rem] text-white tracking-[.2em] font-bold uppercase md:text-[3.5rem]">
          We are creatives
        </p>
        <img src={arrowDown} alt="" className="mx-auto mt-12 md:mt-25" />
      </div>
    </div>
  );
}

export default Hero;
