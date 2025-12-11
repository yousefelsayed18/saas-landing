import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaRegCommentDots } from "react-icons/fa";
import person1 from "../../images/person.avif";
import person2 from "../../images/person.avif";
import person3 from "../../images/person.avif";
import { useQuery } from "@tanstack/react-query";
import { ThemesContext } from "../../ThemesContext/ThemesContext";
import { useContext, useEffect } from "react";

export default function Slider() {
  const { Theme, toogleTheme, local, t, i18n, handeleLang, direction } =
    useContext(ThemesContext);

  useEffect(() => {
    i18n.changeLanguage(local);
  }, [local]);
  const { data, isError, isLoading } = useQuery({
    queryKey: "posts",
    queryFn: async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
      return res.json();
    },
  });
  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <p>Error fetching posts</p>;
  return (
    <>
      <div className="title">
        <span
          style={{
            color: Theme === "Light" ? "black" : "#B8E62E",
            backgroundColor: Theme == "Light" ? "#FEFFFC" : "#171F05",
            fontFamily: "sans-serif",
            padding: "5px 8px",
            borderRadius: "20px",
            fontSize: "10px",
            border: "1px solid black",
          }}
          className=""
        >
          <FaRegCommentDots
            style={{ color: Theme === "Light" ? "black" : "#B8E62E" }}
            size={10}
            color="#000"
          />
          {t("slider.Testimonial")}
        </span>
        <h1>{t("slider.What are people saying")}</h1>
        <div className="title-p">
          <p style={{ color: Theme == "Light" ? "#6B6B6E" : "#6B6B6E" }}>
            {t(
              "slider.Thank you for your trust in Crypt Land! We are grateful for your feedback and are committed to providing the best [products/services offered]. Read what our clients have to say about their experience with us"
            )}
          </p>
        </div>
      </div>
      <div className="testimonials-container">
        <Swiper
          modules={[Navigation]}
          navigation={{ nextEl: ".nextBtn", prevEl: ".prevBtn" }}
          spaceBetween={20}
          breakpoints={{
            1024: { slidesPerView: 3 }, // large screens
            768: { slidesPerView: 2 }, // tablets
            0: { slidesPerView: 1 }, // mobile: one card only
          }}
        >
          {data.slice(0, 5).map((post) => (
            <SwiperSlide key={post.id}>
              <div
                style={{
                  padding: "20px",
                  background: "#fff",
                  borderRadius: "10px",
                  minHeight: "150px",
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                  fontFamily: "sans-serif",
                  backgroundColor: Theme == "Light" ? "#FFFFFF" : "#161616",
                }}
              >
                <p
                  style={{
                    fontSize: "13px",
                    color: Theme == "Light" ? "#000" : "#FFFFFF",
                  }}
                >
                  {post.body.slice(0, 80)}
                </p>

                <div className="bottom-row">
                  <div className="profile">
                    <img src={person2} alt="" />
                    <span className="stars">★★★★★</span>
                  </div>
                  <span className="quote">❞</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="nav-buttons">
          <button
            style={{
              color: Theme == "Light" ? "#222629" : "#FFFF",
              backgroundColor: Theme == "Light" ? "#FFFF" : "#222629",
            }}
            className="prevBtn"
          >
            ←
          </button>
          <button
            style={{ color: Theme == "Light" ? "#FFFF" : "#6B6B6E" }}
            className="nextBtn active"
          >
            →
          </button>
        </div>
      </div>
    </>
  );
}
