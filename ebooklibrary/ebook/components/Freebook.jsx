import React, { useState,useEffect } from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Card from "../components/Card";
import SliderStyle from "../styles/sliderStyle";
import axios from 'axios';

const Freebook = () => {
  const [book, setBook] = useState([]);
  useEffect(() => {
    const getBook = async()=> {
      try {
        const res = await axios.get("http://localhost:4000/book");
        console.log("Res data",res.data);
        setBook(res.data)
          }
      catch (error) {
        console.log("Exception e: ", error)
      }
    }
    getBook();
  }, [])

    const filterData = book.filter((data) => data.category === "Free");
    var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <SliderStyle>
      <div className="slider-container">
        <Slider {...settings}>
          {filterData.map((item)=> (
            <Card item={item} key={item.id} />
          )
          )}
        </Slider>
    </div>
    </SliderStyle>
  )
}

export default Freebook
