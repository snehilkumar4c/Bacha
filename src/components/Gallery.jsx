import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

// import all images explicitly
import img1 from "../assets/bacha/1.jpeg";
import img2 from "../assets/bacha/2.jpeg";
import img3 from "../assets/bacha/3.jpeg";
import img4 from "../assets/bacha/4.jpeg";
import img5 from "../assets/bacha/5.jpeg";
import img6 from "../assets/bacha/6.jpeg";
import img7 from "../assets/bacha/7.jpeg";
import img8 from "../assets/bacha/8.jpeg";
import img9 from "../assets/bacha/9.jpeg";
import img10 from "../assets/bacha/10.jpeg";
import img11 from "../assets/bacha/11.jpeg";
import img12 from "../assets/bacha/12.jpeg";
import img13 from "../assets/bacha/13.jpeg";
import img14 from "../assets/bacha/14.jpeg";
// import img15 from "../assets/bacha/15.jpeg";

const images = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
  img14,
  //   img15,
];

export default function Gallery() {
  return (
    <section className="gallery">
      <h2>Us ❤️</h2>

      {/* Mobile swipe */}
      <div className="gallery-mobile">
        <Swiper spaceBetween={20} slidesPerView={1}>
          {images.map((img, i) => (
            <SwiperSlide key={i}>
              <img src={img} alt={`memory-${i + 1}`} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop grid */}
      <div className="gallery-grid">
        {images.map((img, i) => (
          <img key={i} src={img} alt={`memory-${i + 1}`} />
        ))}
      </div>
    </section>
  );
}
