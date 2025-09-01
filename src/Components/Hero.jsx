import { useState } from "react";

const slides = [
  {
    id: 1,
    title: "Mountain Treks Adventure",
    desc: "Explore breathtaking mountain trails safely and sustainably.",
    img: "https://images.unsplash.com/photo-1568345835090-e48fb14389db?q=80&w=1331&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Ocean Dive Experience",
    desc: "Discover colorful marine life in eco-friendly diving trips.",
    img: "https://images.unsplash.com/photo-1626234151148-67eef56d0a34?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Forest Expedition",
    desc: "Journey through pristine forests with guided eco-tours.",
    img: "https://plus.unsplash.com/premium_photo-1732118610110-2a03eb292cd7?q=80&w=1171&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Wildlife Safari",
    desc: "Experience wildlife safely and sustainably in their natural habitat.",
    img: "https://images.unsplash.com/photo-1485321586038-4cc99992a06f?q=80&w=1170&auto=format&fit=crop",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px]">
      {/* Slide Image */}
      <img
        src={slides[current].img}
        alt={slides[current].title}
        className="w-full h-full object-cover"
      />

      {/* Overlay Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          {slides[current].title}
        </h2>
        <p className="text-white text-lg md:text-xl mb-6 drop-shadow-md">
          {slides[current].desc}
        </p>
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition">
          Explore Now
        </button>
      </div>

      {/* Carousel Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 btn btn-circle"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 btn btn-circle"
      >
        ❯
      </button>
    </div>
  );
};

export default Hero;
