import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

import funImg1 from "../../assets/images/funfact/1.png";
import funImg2 from "../../assets/images/funfact/2.png";
import funImg3 from "../../assets/images/funfact/3.png";

const Counter = () => {
  const [ref, inView] = useInView({
    triggerOnce: true, // Count only once
    threshold: 0.3, // 30% of section visible
  });

  return (
    <section ref={ref} className="wpo-fun-fact-section section-padding-60">
      <div className="container">
        <div className="row">
          <div className="col col-xs-12">
            <div className="wpo-fun-fact-grids clearfix">
              {/* Grid 1 */}
              <div className="grid">
                <div className="info">
                  <h3>{inView && <CountUp end={1360} duration={2} />}+</h3>
                  <p>Happy Clients</p>
                </div>
                <div className="flower">
                  <img src={funImg1} alt="Fun Fact 1" />
                </div>
              </div>

              {/* Grid 2 */}
              <div className="grid">
                <div className="info">
                  <h3>{inView && <CountUp end={503} duration={2} />}+</h3>
                  <p>Decoration</p>
                </div>
                <div className="flower">
                  <img src={funImg2} alt="Fun Fact 2" />
                </div>
              </div>

              {/* Grid 3 */}
              <div className="grid">
                <div className="info">
                  <h3>{inView && <CountUp end={1530} duration={2} />}+</h3>
                  <p>Wedding</p>
                </div>
                <div className="flower">
                  <img src={funImg3} alt="Fun Fact 3" />
                </div>
              </div>

              {/* Grid 4 */}
              <div className="grid">
                <div className="info">
                  <h3>{inView && <CountUp end={306} duration={2} />}+</h3>
                  <p>Events</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counter;
