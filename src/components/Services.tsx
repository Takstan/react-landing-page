import mobileEgg from "../assets/images/mobile/image-transform.jpg";
import mobileGass from "../assets/images/mobile/image-stand-out.jpg";
import mobileCherry from "../assets/images/mobile/image-graphic-design.jpg";
import mobileOrange from "../assets/images/mobile/image-photography.jpg";

import desktopEgg from "../assets/images/desktop/image-transform.jpg";
import desktopGlass from "../assets/images/desktop/image-stand-out.jpg";
import desktopCherryy from "../assets/images/desktop/image-graphic-design.jpg";
import desktopOrange from "../assets/images/desktop/image-photography.jpg";

function Services() {
  return (
    <div>
      {/* 1st */}
      <div className="flex flex-col-reverse md:flex-row">
        {/* Text Section */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center py-16 px-4 text-center">
          <h2 className="text-[2rem] leading-10 tracking-wide font-extrabold font-serif text-[#25564b]">
            Transform your brand
          </h2>
          <p className="mt-6 text-[17px] leading-7 font-sans font-medium text-[#5a636c] max-w-[80%]">
            We are a full-service creative agency specializing in helping brands
            grow fast. Engage your clients through compelling visuals that do
            most of the marketing for you.
          </p>
          <button className="relative mt-7 font-extrabold tracking-wide text-base uppercase cursor-pointer">
            <span className="relative z-10 text-[#23303e]">Learn More</span>
            <div className="absolute left-1/2 bottom-0 w-[110%] h-[10px] bg-[#fef2b3]  z-0 transform -translate-x-1/2 rounded-full transition duration-300 group-hover:bg-[#fad400]" />
          </button>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <picture>
            <source srcSet={desktopEgg} media="(min-width: 768px)" />
            <img
              src={mobileEgg}
              alt="Egg"
              className="w-full h-full object-cover"
            />
          </picture>
        </div>
      </div>
      {/* 1st END */}

      {/* 2nd */}
      <div className="flex flex-col-reverse md:flex-row-reverse">
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center py-16 px-4 text-center">
          <h2 className="text-[2rem] leading-10 tracking-wide text-center font-extrabold text-[#25564b]">
            Stand out to the right audience
          </h2>
          <p className="mt-6 text-center text-[17.5px] leading-7.5 w-[90%]  font-sans font-medium text-[#5a636c]">
            Using a collaborative formula of designers, researchers,
            photographers, videographers, and copywriters, we'll build and
            extend your brand in digital places.
          </p>
          <button className="relative mt-8 font-extrabold tracking-wide text-base uppercase cursor-pointer group">
            <span className="relative z-10 text-[#23303e]">Learn More</span>
            <div className="absolute left-1/2 bottom-0 w-[110%] h-[10px] bg-[#ffe4e1] z-0 transform -translate-x-1/2 rounded-full transition duration-300 group-hover:bg-[#fe7867]" />
          </button>
        </div>

        <div className="w-full md:w-1/2">
          <picture>
            <source srcSet={desktopGlass} media="(min-width: 768px)" />
            <img
              src={mobileGass}
              alt="Glass"
              className="w-full h-full object-cover"
            />
          </picture>
        </div>
      </div>
      {/* 2nd END */}

      {/* 3rd */}

      <div className="flex md:flex-row flex-col">
        <div className="relative w-full md:w-1/2 h-[600px]">
          <picture>
            <source srcSet={desktopCherryy} media="(min-width: 768px)" />
            <img
              src={mobileCherry}
              alt="cherry"
              className="w-full h-full object-cover"
            />
          </picture>

          <div className="absolute inset-0 flex flex-col items-center justify-end px-6 py-10 text-center">
            <h2 className="text-[1.7rem] leading-10 tracking-wide font-extrabold text-[#25564b]">
              Graphic Design
            </h2>
            <p className="mt-6 text-[15px] md:w-[50%] md:text-base leading-7 font-sans font-medium text-[#25564b]">
              Great design makes you memorable. We deliver artwork that
              underscores your brand message and captures potential clients'
              attention.
            </p>
          </div>
        </div>
        {/* 3rd END */}

        <div className="relative w-full md:w-1/2 h-[600px]">
          <picture>
            <source srcSet={desktopOrange} media="(min-width: 768px)" />
            <img
              src={mobileOrange}
              alt="orange"
              className="w-full h-full object-cover"
            />
          </picture>

          <div className="absolute inset-0 flex flex-col items-center justify-end px-6 py-10 text-center">
            <h2 className="text-[1.7rem] leading-10 tracking-wide font-extrabold text-[#25564b]">
              Photography
            </h2>
            <p className="mt-6 text-[15px] md:w-[50%] md:text-base leading-7 font-sans font-medium text-[#25564b]">
              Increase your credebility by getting the most stunning,
              high-quality photos that improve your business image.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
