import React, { useState } from "react";
import "./Gallery.css";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleGallery = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const galleryData = [
    {
      title: "15 August Celebration",
      images: [
        "/src/assets/gallery/15aug1.jpg",
        "/src/assets/gallery/15aug2.jpg",
        "/src/assets/gallery/15aug3.jpg",
        "/src/assets/gallery/15aug4.jpg",
        "/src/assets/gallery/15aug5.jpg",
        "/src/assets/gallery/15aug6.jpg",
        "/src/assets/gallery/15aug7.jpg",
        "/src/assets/gallery/15aug8.jpg",
        "/src/assets/gallery/15aug9.jpg",
        "/src/assets/gallery/15aug10.jpg",
        "/src/assets/gallery/15aug11.jpg",
        "/src/assets/gallery/15aug12.jpg",
      ],
    },
    {
      title: "Classroom Activities",
      images: [
        "/src/assets/gallery/class1.jpg",
        "/src/assets/gallery/class2.jpg",
        "/src/assets/gallery/class3.jpg",
        "/src/assets/gallery/class4.jpg",
        "/src/assets/gallery/class5.jpg",
        "/src/assets/gallery/class6.jpg",
        "/src/assets/gallery/class7.jpg",
        "/src/assets/gallery/class8.jpg",
      ],
    },
    {
      title: "Sports Day",
      images: [
        "/src/assets/gallery/sport1.jpg",
        "/src/assets/gallery/sport2.jpg",
        "/src/assets/gallery/sport3.jpg",
        "/src/assets/gallery/sport4.jpg",
        "/src/assets/gallery/sport5.jpg",
        "/src/assets/gallery/sport6.jpg",
        "/src/assets/gallery/sport7.jpg",
        "/src/assets/gallery/sport8.jpg",
      ],
    },
  ];

  return (
    <div className="gallery-container">
      <h2 className="gallery-main-title">📸 School Gallery</h2>
      {galleryData.map((section, index) => (
        <div key={index} className="gallery-section">
          <div
            className={`gallery-header ${
              activeIndex === index ? "active" : ""
            }`}
            onClick={() => toggleGallery(index)}
          >
            <h3>{section.title}</h3>
            <span>{activeIndex === index ? "▲" : "▼"}</span>
          </div>

          {activeIndex === index && (
            <div className="gallery-images">
              {section.images.map((img, imgIndex) => (
                <div className="gallery-card" key={imgIndex}>
                  <img src={img} alt={section.title} />
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
