import { useEffect, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import "./style.css";

export default function Imageslider({ url, limit = 5, page = 1 }) {
  const [images, setimages] = useState([]);
  const [currentSlide, setcurrentSlide] = useState(0);
  const [errormsg, seterrormsg] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchImages(getURL) {
    try {
      setLoading(true);

      const response = await fetch(`${getURL}?page=${page}&limit=${limit}`);
      const data = await response.json();
      if (data) {
        setimages(data);
        setLoading(false);
      }
    } catch (e) {
      seterrormsg(e.message);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (url !== "") fetchImages(url);
  }, [url]);

  if (loading) {
    return <div>loading data ! please wait</div>;
  }
  if (errormsg !== null) {
    return <div>error occured</div>;
  }

  function handlePrev() {
    setcurrentSlide(currentSlide === 0 ? images.length - 1 : currentSlide - 1);
  }

  function handleNext() {
    setcurrentSlide(currentSlide === images.length - 1 ? 0 : currentSlide + 1);
  }

  return (
    <div className="container">
      <BsArrowLeftCircleFill
        className="arrow arrow-left"
        onClick={handlePrev}
      />

      {images && images.length ? (
        <img
          key={images[currentSlide].id}
          alt={images[currentSlide].download_url}
          src={images[currentSlide].download_url}
          className="current-image"
        />
      ) : null}

      <BsArrowRightCircleFill
        className="arrow arrow-right"
        onClick={handleNext}
      />

      <span className="circle-indicators">
        {images && images.length
          ? images.map((_, index) => (
            <button
              key={index}
              className={
                currentSlide === index
                  ? "current-indicator active"
                  : "current-indicator"
              }
              onClick={() => setcurrentSlide(index)}
            ></button>
          ))
          : null}
      </span>
    </div>
  );
}
