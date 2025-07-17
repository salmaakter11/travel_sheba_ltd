import React from "react";
import PriseRange from "../PriseRange/PriseRange";

const HotelResults = () => {
  const hotels = [
    {
      id: 1,
      name: "Phoenix Hotel Dubai",
      image: "assets/images/travel-img/hotel.jfif",
      rating: 5,
      reviews: "4.7 (20 Reviews)",
      location: "Al Nakheel Center, P.O.Box: 39674, Dubai, United Arab Emirates",
      description:
        "With a stay at Phoenix Hotel in Dubai (Deira), you'll be within a 5-minute drive of Gold Souk and Al Ghurair Centre.",
      price: "BDT 9,258.71",
      detailsLink: "/hotel-details",
    },
     {
      id: 2,
      name: "Phoenix Hotel Dubai",
      image: "assets/images/travel-img/hotel.jfif",
      rating: 4,
      reviews: "4.7 (20 Reviews)",
      location: "Al Nakheel Center, P.O.Box: 39674, Dubai, United Arab Emirates",
      description:
        "With a stay at Phoenix Hotel in Dubai (Deira), you'll be within a 5-minute drive of Gold Souk and Al Ghurair Centre.",
      price: "BDT 10,500.71",
      detailsLink: "/hotel-details",
    },
    
    
  ];

  return (
    <>
      <section className="tour-list-section section-padding2">
        <div className="container">
          <div className="row g-4">
             <div className="col-xl-4">
              <div className="search-filter-section">
                <div className="expand-icon close-btn block d-xl-none">
                  <i className="ri-arrow-left-double-line" />
                </div>
                <div className="heading">
                  <h4 className="title">Price Range</h4>
                </div>
                <div className="price-range-slider">
                  <PriseRange/>
                </div>
                <div className="heading">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={20}
                    height={20}
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M19.8598 7.40725C19.6893 6.84671 19.3487 6.35773 18.8883 6.01261C18.4279 5.66749 17.8723 5.48456 17.3035 5.49087H13.662L12.5559 1.93016C12.382 1.36968 12.0402 0.88073 11.5799 0.533829C11.1196 0.186928 10.5645 0 9.99465 0C9.42482 0 8.86972 0.186928 8.40939 0.533829C7.94905 0.88073 7.60728 1.36968 7.43335 1.93016L6.32732 5.49087H2.68582C2.11884 5.49171 1.56661 5.67759 1.10802 6.02197C0.649428 6.36635 0.307926 6.85161 0.132295 7.40845C-0.0433363 7.96528 -0.0441136 8.5652 0.130074 9.12251C0.304262 9.67983 0.644504 10.166 1.1022 10.5117L4.06607 12.75L2.9392 16.3547C2.7571 16.9137 2.75479 17.5186 2.93263 18.0791C3.11046 18.6397 3.45892 19.1258 3.92605 19.4651C4.38517 19.8153 4.94156 20.0029 5.5123 20C6.08303 19.997 6.63757 19.8037 7.09329 19.4488L9.99465 17.2431L12.8968 19.4462C13.3551 19.7944 13.9085 19.9835 14.4774 19.9863C15.0464 19.9892 15.6015 19.8057 16.0631 19.4621C16.5246 19.1185 16.8688 18.6326 17.0462 18.0743C17.2235 17.5159 17.2249 16.9139 17.0501 16.3547L15.9232 12.75L18.8904 10.5117C19.3534 10.1704 19.6976 9.68417 19.8722 9.12506C20.0468 8.56594 20.0424 7.96362 19.8598 7.40725ZM17.9069 9.12132L14.453 11.729C14.3111 11.8359 14.2055 11.9863 14.1513 12.1589C14.0972 12.3314 14.0971 12.5172 14.1512 12.6898L15.464 16.8824C15.5304 17.095 15.5298 17.324 15.4624 17.5363C15.3949 17.7486 15.264 17.9333 15.0884 18.0639C14.9129 18.1945 14.7018 18.2642 14.4855 18.2631C14.2691 18.2619 14.0587 18.19 13.8845 18.0575L10.4881 15.4748C10.345 15.3663 10.1721 15.3077 9.99465 15.3077C9.81715 15.3077 9.64428 15.3663 9.50122 15.4748L6.10478 18.0575C5.93065 18.1918 5.71965 18.2652 5.50239 18.2672C5.28512 18.2693 5.07287 18.1998 4.89641 18.0688C4.71996 17.9379 4.58846 17.7523 4.52099 17.539C4.45351 17.3257 4.45357 17.0957 4.52116 16.8824L5.83806 12.6898C5.89217 12.5172 5.89213 12.3314 5.83795 12.1589C5.78376 11.9863 5.67821 11.8359 5.53634 11.729L2.08238 9.12132C1.90844 8.98977 1.77919 8.8048 1.7131 8.59284C1.64701 8.38089 1.64746 8.15277 1.71438 7.9411C1.78131 7.72942 1.91129 7.545 2.08575 7.41418C2.26021 7.28337 2.47024 7.21284 2.68582 7.21269H6.93659C7.11306 7.21268 7.28496 7.15483 7.42756 7.04746C7.57015 6.94009 7.67607 6.78874 7.73007 6.61522L9.02197 2.45618C9.08829 2.24335 9.21827 2.05774 9.39321 1.92607C9.56815 1.7944 9.77902 1.72346 9.99548 1.72346C10.2119 1.72346 10.4228 1.7944 10.5978 1.92607C10.7727 2.05774 10.9027 2.24335 10.969 2.45618L12.2609 6.61522C12.3149 6.78874 12.4208 6.94009 12.5634 7.04746C12.706 7.15483 12.8779 7.21268 13.0544 7.21269H17.3051C17.5207 7.21284 17.7308 7.28337 17.9052 7.41418C18.0797 7.545 18.2097 7.72942 18.2766 7.9411C18.3435 8.15277 18.344 8.38089 18.2779 8.59284C18.2118 8.8048 18.0825 8.98977 17.9086 9.12132H17.9069Z"
                      fill="#071516"
                    />
                  </svg>
                  <h4 className="title">Hotel Rating</h4>
                </div>
                <div className="ratting-section">
                  <div className="ratting-checkbox">
                    <input type="checkbox" id={1} />
                    <div>
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={14}
                          height={13}
                          viewBox="0 0 14 13"
                          fill="none"
                        >
                          <path
                            d="M6.09749 0.891366C6.45972 0.132244 7.54028 0.132244 7.90251 0.891366L9.07038 3.33882C9.21616 3.64433 9.5066 3.85534 9.84221 3.89958L12.5308 4.25399C13.3647 4.36391 13.6986 5.39158 13.0885 5.97067L11.1218 7.83768C10.8763 8.07073 10.7653 8.41217 10.827 8.74502L11.3207 11.4115C11.4739 12.2386 10.5997 12.8737 9.86041 12.4725L7.47702 11.1789C7.1795 11.0174 6.8205 11.0174 6.52298 11.1789L4.13959 12.4725C3.40033 12.8737 2.52614 12.2386 2.67929 11.4115L3.17304 8.74502C3.23467 8.41217 3.12373 8.07073 2.87823 7.83768L0.911452 5.97067C0.301421 5.39158 0.635332 4.36391 1.46924 4.25399L4.15779 3.89958C4.4934 3.85534 4.78384 3.64433 4.92962 3.33882L6.09749 0.891366Z"
                            fill="#FFB400"
                          />
                        </svg>
                        1
                      </span>
                    </div>
                  </div>
                  <div className="ratting-checkbox">
                    <input type="checkbox" id={2} />
                    <div>
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={14}
                          height={13}
                          viewBox="0 0 14 13"
                          fill="none"
                        >
                          <path
                            d="M6.09749 0.891366C6.45972 0.132244 7.54028 0.132244 7.90251 0.891366L9.07038 3.33882C9.21616 3.64433 9.5066 3.85534 9.84221 3.89958L12.5308 4.25399C13.3647 4.36391 13.6986 5.39158 13.0885 5.97067L11.1218 7.83768C10.8763 8.07073 10.7653 8.41217 10.827 8.74502L11.3207 11.4115C11.4739 12.2386 10.5997 12.8737 9.86041 12.4725L7.47702 11.1789C7.1795 11.0174 6.8205 11.0174 6.52298 11.1789L4.13959 12.4725C3.40033 12.8737 2.52614 12.2386 2.67929 11.4115L3.17304 8.74502C3.23467 8.41217 3.12373 8.07073 2.87823 7.83768L0.911452 5.97067C0.301421 5.39158 0.635332 4.36391 1.46924 4.25399L4.15779 3.89958C4.4934 3.85534 4.78384 3.64433 4.92962 3.33882L6.09749 0.891366Z"
                            fill="#FFB400"
                          />
                        </svg>
                        2
                      </span>
                    </div>
                  </div>
                  <div className="ratting-checkbox">
                    <input type="checkbox" id={3} />
                    <div>
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={14}
                          height={13}
                          viewBox="0 0 14 13"
                          fill="none"
                        >
                          <path
                            d="M6.09749 0.891366C6.45972 0.132244 7.54028 0.132244 7.90251 0.891366L9.07038 3.33882C9.21616 3.64433 9.5066 3.85534 9.84221 3.89958L12.5308 4.25399C13.3647 4.36391 13.6986 5.39158 13.0885 5.97067L11.1218 7.83768C10.8763 8.07073 10.7653 8.41217 10.827 8.74502L11.3207 11.4115C11.4739 12.2386 10.5997 12.8737 9.86041 12.4725L7.47702 11.1789C7.1795 11.0174 6.8205 11.0174 6.52298 11.1789L4.13959 12.4725C3.40033 12.8737 2.52614 12.2386 2.67929 11.4115L3.17304 8.74502C3.23467 8.41217 3.12373 8.07073 2.87823 7.83768L0.911452 5.97067C0.301421 5.39158 0.635332 4.36391 1.46924 4.25399L4.15779 3.89958C4.4934 3.85534 4.78384 3.64433 4.92962 3.33882L6.09749 0.891366Z"
                            fill="#FFB400"
                          />
                        </svg>
                        3
                      </span>
                    </div>
                  </div>
                  <div className="ratting-checkbox">
                    <input type="checkbox" id={4} defaultChecked="" />
                    <div>
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={14}
                          height={13}
                          viewBox="0 0 14 13"
                          fill="none"
                        >
                          <path
                            d="M6.09749 0.891366C6.45972 0.132244 7.54028 0.132244 7.90251 0.891366L9.07038 3.33882C9.21616 3.64433 9.5066 3.85534 9.84221 3.89958L12.5308 4.25399C13.3647 4.36391 13.6986 5.39158 13.0885 5.97067L11.1218 7.83768C10.8763 8.07073 10.7653 8.41217 10.827 8.74502L11.3207 11.4115C11.4739 12.2386 10.5997 12.8737 9.86041 12.4725L7.47702 11.1789C7.1795 11.0174 6.8205 11.0174 6.52298 11.1789L4.13959 12.4725C3.40033 12.8737 2.52614 12.2386 2.67929 11.4115L3.17304 8.74502C3.23467 8.41217 3.12373 8.07073 2.87823 7.83768L0.911452 5.97067C0.301421 5.39158 0.635332 4.36391 1.46924 4.25399L4.15779 3.89958C4.4934 3.85534 4.78384 3.64433 4.92962 3.33882L6.09749 0.891366Z"
                            fill="#FFB400"
                          />
                        </svg>
                        4
                      </span>
                    </div>
                  </div>
                  <div className="ratting-checkbox">
                    <input type="checkbox" id={5} />
                    <div>
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={14}
                          height={13}
                          viewBox="0 0 14 13"
                          fill="none"
                        >
                          <path
                            d="M6.09749 0.891366C6.45972 0.132244 7.54028 0.132244 7.90251 0.891366L9.07038 3.33882C9.21616 3.64433 9.5066 3.85534 9.84221 3.89958L12.5308 4.25399C13.3647 4.36391 13.6986 5.39158 13.0885 5.97067L11.1218 7.83768C10.8763 8.07073 10.7653 8.41217 10.827 8.74502L11.3207 11.4115C11.4739 12.2386 10.5997 12.8737 9.86041 12.4725L7.47702 11.1789C7.1795 11.0174 6.8205 11.0174 6.52298 11.1789L4.13959 12.4725C3.40033 12.8737 2.52614 12.2386 2.67929 11.4115L3.17304 8.74502C3.23467 8.41217 3.12373 8.07073 2.87823 7.83768L0.911452 5.97067C0.301421 5.39158 0.635332 4.36391 1.46924 4.25399L4.15779 3.89958C4.4934 3.85534 4.78384 3.64433 4.92962 3.33882L6.09749 0.891366Z"
                            fill="#FFB400"
                          />
                        </svg>
                        5
                      </span>
                    </div>
                  </div>
                </div>
                <div className="heading">
                  <h4 className="title">Languages</h4>
                </div>
                <div className="offer-list">
                  <div className="d-flex align-items-center gap-12 mb-12">
                    <label className="checkbox-label">
                      <input
                        className="checkbox-style"
                        type="checkbox"
                        defaultValue="remember"
                        name="remember"
                      />
                      <span className="checkmark-style" />
                    </label>
                    <div className="content">
                      <p className="pera">English</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-12 mb-12">
                    <label className="checkbox-label">
                      <input
                        className="checkbox-style"
                        type="checkbox"
                        defaultValue="remember"
                        name="remember"
                      />
                      <span className="checkmark-style" />
                    </label>
                    <div className="content">
                      <p className="pera">Spanish</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-12 mb-12">
                    <label className="checkbox-label">
                      <input
                        className="checkbox-style"
                        type="checkbox"
                        defaultValue="remember"
                        name="remember"
                      />
                      <span className="checkmark-style" />
                    </label>
                    <div className="content">
                      <p className="pera">French</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-12">
                    <label className="checkbox-label">
                      <input
                        className="checkbox-style"
                        type="checkbox"
                        defaultValue="remember"
                        name="remember"
                      />
                      <span className="checkmark-style" />
                    </label>
                    <div className="content">
                      <p className="pera">Bangla</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cover" />
            </div>

            <div className="col-xl-8">
              <div className="showing-result">
                <h5 className="title">Showing {hotels.length} Result(s)</h5>
              </div>

              <div className="all-tour-list">
                <div className="row g-4">
                  {hotels.map((hotel) => (
                    <div
                      className="col-xl-12 col-lg-12 col-sm-12"
                      key={hotel.id}
                    >
                      <div className="hotel-card">
                        <img src={hotel.image} alt={hotel.name} />
                        <div className="hotel-info">
                          <h4 className="title">{hotel.name}</h4>
                          <div className="rating">
                            {[...Array(hotel.rating)].map((_, i) => (
                              <i key={i} className="ri-star-s-fill" />
                            ))}
                            <p className="pera">{hotel.reviews}</p>
                          </div>
                          <p className="hotel-location">{hotel.location}</p>
                          <p className="hotel-description">
                            {hotel.description}
                          </p>
                          <p className="price">{hotel.price}</p>
                          <a href={hotel.detailsLink}>
                            <button className="availability-btn">
                              See Details
                            </button>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Loading Button */}
                <div className="row">
                  <div className="col-12 text-center">
                    <div className="section-button d-inline-block">
                      <a href="/">
                        <div className="btn-primary-icon-sm">
                          <i className="ri-loader-2-line" />
                          <p className="pera">Loading</p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HotelResults;
