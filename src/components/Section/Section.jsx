import React from "react";
import "./Section.css";
function Section() {
  return (
    <>
      <main>
        <section>
          <div className="bg-image">
            <div className="container">
              <div className="aware">
                <h1>Be aware, Manage well.</h1>
                <p>
                  Everyone experiences stress in different ways. Let Alivio
                  guide you, in a personalized journal experience, to overcome
                  your stress.
                </p>
                <button>Find Your Way</button>
              </div>
            </div>
          </div>
        </section>
        <div className="container">
          <section>
            <h1 className="works">How it works</h1>

            <div className="steps">
              <h1>Understand & Release the stress in 3 steps</h1>
              <p>
                Alivio offers as many journals it takes, tackling different
                areas such as anxiety, overwhelmedness, sadness, or anger, and a
                variety of personal causes, to help you become aware of your
                emotions, and guide you in how to manage stress.
              </p>
            </div>
          </section>
          <section>
            <div className="Personalize">
              <div className="Answer">
                <h1>01</h1>
                <h2>Personalize</h2>
                <p>
                  Answer a quick survey about how you express yourself, what
                  causes you stress, and what area would you like to work on.
                  This way, we can fully personalize your journal!
                </p>
                <img src="./public/images/Rectangle 30.png" alt=""></img>
              </div>
              <div className="Answer">
                <h1>02</h1>
                <h2>Write & Understand</h2>
                <p>
                  Write, draw, reflect, understand. Alivio will guide you
                  through the prompts and will help you manage your stress!
                </p>
                <img src="./public/images/Rectangle 30 (1).png" alt=""></img>
              </div>
              <div className="Answer">
                <h1>03</h1>
                <h2>Alivio!</h2>
                <p>
                  Now you are aware, and have a way to manage and overcome your
                  own stress. What are you waiting for? Alivio today!
                </p>
                <img src="./public/images/Group 29.png" alt=""></img>
              </div>
            </div>
          </section>
        </div>
        <section className="about">
          <div className="about-div">
            <div className="container">
              <div className="awares">
                <h1>Let's hear about Kayla's success story</h1>
                <p>See how well Alivio works in a real customer’s life.</p>
                <button>Let’s get started</button>
              </div>
            </div>
            <div>
              <img src="./public/images/Video.png" alt=""></img>
            </div>
          </div>
        </section>
        <div className="container">
          <section>
            <div className="product-div">
              <div>
                <img src="./public/images/Image (26).png" alt=""></img>
              </div>
              <div className="product">
                <h1>Our product</h1>
                <h2>You tell us your stress, We make your diary</h2>
                <p>
                  Everyone experiences it, and in different ways. Let Alivio
                  guide you, in a personalized journal experience, to overcome
                  your stress.
                </p>
                <button>Find Your Way</button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default Section;
