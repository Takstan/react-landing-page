// import mobileLogo from "../assets/images/logo.svg";
import iconFacebook from "../assets/images/icon-facebook.svg";
import iconInstagram from "../assets/images/icon-instagram.svg";
import iconTwitter from "../assets/images/icon-twitter.svg";
import iconPinterest from "../assets/images/icon-pinterest.svg";

function Footer() {
  return (
    <footer className="bg-[#8fbab1] flex flex-col items-center justify-center py-14 gap-10 ">
      <h2 className="text-4xl font-extrabold font-sans text-[#458c7d]">
        sunnyside
      </h2>

      <nav>
        <ul className="flex gap-12 text-lg font-sans text-[#458c7d]">
          <li>
            <a href="#" className="hover:text-white">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-white">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-white">
              Projects
            </a>
          </li>
        </ul>
      </nav>

      <div className="flex mt-12 gap-7.5">
        <img src={iconFacebook} alt="facebook icon" />
        <img src={iconInstagram} alt="instagram icon" />
        <img src={iconTwitter} alt="twitter icon" />
        <img src={iconPinterest} alt="pinterest icon" />
      </div>
    </footer>
  );
}

export default Footer;
