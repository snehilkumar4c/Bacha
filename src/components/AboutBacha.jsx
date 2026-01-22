import img from "../assets/bacha/1.jpeg";

export default function AboutBacha() {
  return (
    <section className="about">
      <div className="about-card">
        <img src={img} alt="Shalini" />
        <div className="about-text">
          <h2>The Woman I Love</h2>
          <p>
            Shalini — my bacha — you are the calm in my chaos, the smile I look
            for every single day, and the warmth my heart feels safest in. The
            peace I find in your presence is unmatched, and your laughter is the
            sweetest.
          </p>
        </div>
      </div>
    </section>
  );
}
