import { socialImgs } from "../constants";

const Footer = () => {
  const filteredSocials = socialImgs.filter(
    ({ imgPath }) => !/facebook|linkedin/i.test(imgPath)
  );

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="flex flex-col justify-center">
          <p className="text-white/50 text-sm">
            Let's create something amazing.
          </p>
        </div>

        <div className="socials">
          {filteredSocials.map((socialImg, index) => (
            <div key={index} className="icon">
              <img
                src={socialImg.imgPath}
                alt="Social media"
                className="w-6 h-6 object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end text-white/40 text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;