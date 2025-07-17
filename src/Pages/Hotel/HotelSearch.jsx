import React, { useState, useRef, useEffect } from 'react';
import { DateRange } from 'react-date-range';
import { format } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';


const HotelSearch = () => {
  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);
  const [tempDateRange, setTempDateRange] = useState(dateRange);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGuestsPicker, setShowGuestsPicker] = useState(false);
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);

  const guestsRef = useRef(null);
  const dateRef = useRef(null);

  const formattedDate = `${format(dateRange[0].startDate, 'dd/MM/yyyy')} - ${format(dateRange[0].endDate, 'dd/MM/yyyy')}`;

  useEffect(() => {
    function handleClickOutside(event) {
      if (guestsRef.current && !guestsRef.current.contains(event.target)) {
        setShowGuestsPicker(false);
      }
      if (dateRef.current && !dateRef.current.contains(event.target)) {
        setShowDatePicker(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* Breadcrumbs Start */}
      <section
        className="breadcrumbs-area breadcrumbs-bg"
        style={{
          backgroundImage: "url(assets/images/travel-img/hotel-banner.png)",
          minHeight: '200px',
        }}
      >
        <div className="container">
          <h1 className="title wow fadeInUp text-white" data-wow-delay="0.0s">
            Find Hotel
          </h1>
        </div>
      </section>
      {/* Breadcrumbs End */}

      <section className="plan-area">
        <div className="container">
          <div className="plan-section plan-shadow p-3 rounded bg-white">
            <div className="row justify-content-between align-items-center">
              {/* Tour Type Dropdown */}
              <div className="col-xl-3 col-md-3">
                <div className="select-dropdown-section">
                  <div className="d-flex gap-10 align-items-center">
                    <i className="ri-flight-takeoff-fill"></i>
                    <h4 className="select2-title">Tour Type</h4>
                  </div>
                  <select className="destination-dropdown form-select">
                    <option value="1">Booking Type</option>
                    <option value="2">Advance Type</option>
                    <option value="3">Pre-book Type</option>
                  </select>
                </div>
              </div>

              <div className="divider plan-divider d-none d-lg-block"></div>

              {/* Date Picker */}
              <div className="col-xl-3 col-md-3 position-relative" ref={dateRef}>
                <div
                  className="dropdown-section"
                  onClick={() => {
                    setTempDateRange(dateRange);
                    setShowDatePicker(!showDatePicker);
                  }}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') setShowDatePicker(!showDatePicker);
                  }}
                >
                  <div className="d-flex gap-10 align-items-center">
                    <i className="ri-time-line"></i>
                    <div className="custom-dropdown custom-date">
                      <h4 className="title">Date From</h4>
                      <div className="arrow">
                        <i className="ri-arrow-down-s-line"></i>
                      </div>
                    </div>
                  </div>
                  <div className="date-result mt-2">{formattedDate}</div>
                </div>

                {showDatePicker && (
                  <div
                    className="position-absolute z-3 bg-white mt-2 p-3"
                    style={{
                      minWidth: '280px',
                      maxWidth: '38vw',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                      borderRadius: '4px',
                      zIndex: 1050,
                    }}
                  >
                    <DateRange
                      editableDateInputs={true}
                      onChange={(item) => setTempDateRange([item.selection])}
                      moveRangeOnFirstSelection={false}
                      ranges={tempDateRange}
                      months={window.innerWidth < 576 ? 1 : 2}
                      direction={window.innerWidth < 576 ? 'vertical' : 'horizontal'}
                      showMonthAndYearPickers={true}
                    />
                    <div
                      style={{
                        marginTop: '10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '14px',
                        color: '#555',
                      }}
                    >
                      <div>
                        {format(tempDateRange[0].startDate, 'MM/dd/yyyy')} -{' '}
                        {format(tempDateRange[0].endDate, 'MM/dd/yyyy')}
                      </div>
                      <div className="text-end bg-white">
                        <button className="btn btn-sm btn-light me-2" onClick={() => setShowDatePicker(false)}>
                          Cancel
                        </button>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => {
                            setDateRange(tempDateRange);
                            setShowDatePicker(false);
                          }}
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="divider plan-divider d-none d-lg-block"></div>

              {/* Guests Picker */}
              <div className="col-xl-3 col-md-3 position-relative user-picker-dropdown" ref={guestsRef}>
                <div
                  className="dropdown-section d-flex gap-10 align-items-center"
                  onClick={() => setShowGuestsPicker(!showGuestsPicker)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') setShowGuestsPicker(!showGuestsPicker);
                  }}
                >
                  <div className="custom-dropdown">
                    <h4 className="title">
                      <i className="ri-user-line"></i> Guests
                    </h4>
                    <div className="arrow">
                      <i className="ri-arrow-down-s-line"></i>
                    </div>
                  </div>
                </div>
                <div className="user-result Guests ml3">{adults + children}</div>

                {showGuestsPicker && (
                  <div
                    className="user-picker dropdown-shadow position-absolute bg-white p-3"
                    style={{
                      width: '100%',
                      maxWidth: '90vw',
                      zIndex: 1050,
                      borderRadius: '4px',
                    }}
                  >
                    {/* Adults */}
                    <div className="user-category d-flex justify-content-between align-items-center mb-3">
                      <div className="category-name">
                        <h4 className="title mb-0">Adults</h4>
                        <p className="pera mb-0">12 years and above</p>
                      </div>
                      <div className="qty-container d-flex align-items-center">
                        <button
                          className="qty-btn-minus me-2"
                          onClick={() => setAdults(Math.max(0, adults - 1))}
                        >
                          <i className="ri-subtract-fill"></i>
                        </button>
                        <input
                          type="text"
                          name="qty"
                          value={adults}
                          className="input-qty input-rounded text-center"
                          style={{ width: '40px' }}
                          readOnly
                        />
                        <button className="qty-btn-plus ms-2" onClick={() => setAdults(adults + 1)}>
                          <i className="ri-add-fill"></i>
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="user-category d-flex justify-content-between align-items-center mb-3">
                      <div className="category-name">
                        <h4 className="title mb-0">Children</h4>
                        <p className="pera mb-0">2-11 years</p>
                      </div>
                      <div className="qty-container d-flex align-items-center">
                        <button
                          className="qty-btn-minus me-2"
                          onClick={() => setChildren(Math.max(0, children - 1))}
                        >
                          <i className="ri-subtract-fill"></i>
                        </button>
                        <input
                          type="text"
                          name="qty"
                          value={children}
                          readOnly
                          className="input-qty input-rounded text-center"
                          style={{ width: '40px' }}
                        />
                        <button className="qty-btn-plus ms-2" onClick={() => setChildren(children + 1)}>
                          <i className="ri-add-fill"></i>
                        </button>
                      </div>
                    </div>

                    <div className="btn-section text-end">
                      <a
                        href="#!"
                        className="done-btn btn btn-primary btn-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowGuestsPicker(false);
                        }}
                      >
                        Done
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Search Button */}
              <div className="col-md-2 d-grid">
                <div className="sign-btn">
                  <a href="#" className="btn-secondary-lg btn btn-secondary btn-lg w-100">
                    Search Plan
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </>
  );
};

export default HotelSearch;
