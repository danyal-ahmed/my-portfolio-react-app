import React, { useEffect, useRef, useState } from "react";
import { assetImages } from "../../assets";
import Typed from "typed.js";
import "./Header.css";
import ModalComponent from "../../coreComponents/Modal/ModalComponent";

const Header: React.FC = () => {
  const typedRef = useRef<HTMLSpanElement>(null);
  const [videoIntro, setVideoIntro] = useState<Boolean>(false);

  useEffect(() => {
    if (typedRef.current) {
      const typed = new Typed(typedRef.current, {
        strings: [
          "Senior Full Stack Developer",
          "Senior BackPHP | Laravel | Node | Express | Nest Developer",
          "Senior React | Angular | TypeScript | JavaScript | JQuery Developer",
        ],
        typeSpeed: 30,
        backSpeed: 5,
        loop: true,
      });

      return () => {
        typed.destroy();
      };
    }
  }, []);

  const openVideoModal = () => {
    setVideoIntro(!videoIntro);
  };

  return (
    <React.Fragment>
      <div className="container-fluid spit-yellow-bg my-6 mt-0 graishBG">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 py-6 pb-0 pt-lg-0">
              <h2 className="text-primary mb-3">I'm</h2>
              <h1 className="display-3 mb-3">Danyal Ahmed</h1>

              <div className="typed-text ">
                <h2 className="typed-text-output d-inline">
                  <span ref={typedRef}></span>
                </h2>
              </div>
              <div className="d-flex align-items-center pt-5">
                <a href="" className="btn btn-primary py-3 px-4 me-5">
                  Download CV
                </a>
                <button
                  type="button"
                  className="btn-play"
                  onClick={openVideoModal}
                >
                  <span></span>
                </button>
                <h5 className="ms-4 mb-0 d-none d-sm-block">
                  Video Introduction
                </h5>
              </div>
            </div>
            <div className="col-lg-6 pt-lg-5 pr-lg-5">
              <img className="img-fluid" src={assetImages.profile} alt="" />
            </div>
          </div>
        </div>
      </div>
      {videoIntro && (
        <ModalComponent isOpen={videoIntro} onClose={openVideoModal} />
      )}
    </React.Fragment>
  );
};

export default Header;
