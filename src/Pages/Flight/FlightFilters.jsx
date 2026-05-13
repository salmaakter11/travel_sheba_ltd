import React, { useState } from 'react';
import './Flight_results.css';

const FlightFilters = () => {

  // PRICE RANGE
  const [priceRange, setPriceRange] = useState(50000);

  // DURATION RANGE
  const [durationRange, setDurationRange] = useState(20);

  return (

    <div className="search-filter-section">

      {/* FILTER BY PRICE */}
      <div className="filter-block mt-3 ">

        <div className="d-flex justify-content-between align-items-center">
          <h5 className=" mb-0 font-weight-bold ">Applied filters</h5>

          <h5 className="mb-0 font-weight-bold ">
            <a href="">Clear All</a>
          </h5>
        </div>

        <div className="filter-block filter-tags">
          <span>Depart on 12AM - 6AM ✕</span>
          <span>Depart on 6AM - 12PM ✕</span>
        </div>

        {/* PRICE RANGE */}
        <div className="filter-block price-range-slider">

          <h5 className=" mb-2">Price range</h5>

          <input
            type="range"
            min="5000"
            max="200000"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="range-bar w-100"
          />

          <div className="d-flex align-items-center">

            <div className="range-value">
              <p className="pera">price: </p>

              <input
                type="text"
                value={`BDT ${priceRange}`}
                readOnly
              />
            </div>

          </div>

        </div>

        {/* DURATION RANGE */}
        <div className="filter-block price-range-slider">

          <h5 className=" mb-2">By Duration</h5>

          <input
            type="range"
            min="1"
            max="40"
            value={durationRange}
            onChange={(e) => setDurationRange(e.target.value)}
            className="range-bar w-100"
          />

          <div className="d-flex align-items-center">

            <div className="range-value">
              <p className="pera">Duration: </p>

              <input
                type="text"
                value={`${durationRange} Hours`}
                readOnly
              />
            </div>

          </div>

        </div>

        {/* POPULAR FILTER */}
        <div className="filter-block">

          <h5>Popular Filter</h5>

          <label>
            <input type="checkbox" /> Early Morning Departures
            <span>BDT 127377</span>
          </label>

          <label>
            <input type="checkbox" /> Late Departures
            <span>BDT 243953</span>
          </label>

          <label>
            <input type="checkbox" /> Refundable
            <span>BDT 119160</span>
          </label>

        </div>

        {/* DEPARTURE */}
        <div className="filter-block">

          <h5>Departure From Dhaka</h5>

          <label className="active time-label">
            <input type="checkbox" />
            <i className="ri-sun-line" />
            Before 6 AM
            <span>BDT 127377</span>
          </label>

          <label className="active time-label">
            <input type="checkbox" />
            <i className="ri-sun-foggy-line" />
            6 AM - 12 PM
            <span>BDT 347424</span>
          </label>

          <label className="time-label">
            <input type="checkbox" />
            <i className="ri-sun-fill" />
            12 PM - 6 PM
          </label>

          <label className="time-label">
            <input type="checkbox" />
            <i className="ri-moon-line" />
            After 6 PM
          </label>

        </div>

        {/* DEPARTURE */}
        <div className="filter-block">

          <h5>Departure From Dhaka</h5>

          <label className="active time-label">
            <input type="checkbox" />
            <i className="ri-sun-line" />
            Before 6 AM
            <span>BDT 127377</span>
          </label>

          <label className=" time-label">
            <input type="checkbox" />
            <i className="ri-sun-foggy-line" />
            6 AM - 12 PM
            <span>BDT 347424</span>
          </label>

          <label className="time-label">
            <input type="checkbox" />
            <i className="ri-sun-fill" />
            12 PM - 6 PM
          </label>

          <label className="time-label">
            <input type="checkbox" />
            <i className="ri-moon-line" />
            After 6 PM
          </label>

        </div>

        {/* STOPS */}
        <div className="filter-block">

          <h4 className="title">Stops From Dhaka</h4>

          <label>
            <input type="checkbox" /> Non Stop (14) - BDT 5,965
          </label>

        </div>

        {/* BAGGAGE */}
        <div className="filter-block">

          <h4 className="title">Check-in Baggage Allowance</h4>

          <label>
            <input type="checkbox" /> 20 KG (11)
          </label>

        </div>

        {/* LAYOVER AIRPORTS */}
        <div className="filter-block">

          <h5>Layover Airports</h5>

          <label>
            <input type="checkbox" /> Hamad International Airport (21)
            <span className="float-end">BDT 151614</span>
          </label>

          <label>
            <input type="checkbox" /> Miami International Airport (4)
            <span className="float-end">BDT 151614</span>
          </label>

          <label>
            <input type="checkbox" /> O'Hare International Airport (13)
            <span className="float-end">BDT 173174</span>
          </label>

          <label>
            <input type="checkbox" /> John F. Kennedy International Airport (1)
            <span className="float-end">BDT 174646</span>
          </label>

          <label>
            <input type="checkbox" /> Dallas/Fort Worth International Airport (5)
            <span className="float-end">BDT 183273</span>
          </label>

          <label>
            <input type="checkbox" /> Dublin Airport (1)
            <span className="float-end">BDT 211323</span>
          </label>

          <label>
            <input type="checkbox" /> Washington Dulles International Airport (1)
            <span className="float-end">BDT 214705</span>
          </label>

          <label>
            <input type="checkbox" /> Istanbul Airport (4)
            <span className="float-end">BDT 230041</span>
          </label>

          <label>
            <input type="checkbox" /> Dubai International Airport (1)
            <span className="float-end">BDT 646847</span>
          </label>

          <label>
            <input type="checkbox" /> George Bush Intercontinental Airport (1)
            <span className="float-end">BDT 646847</span>
          </label>

        </div>

        {/* LAYOVER DURATION */}
        <div className="filter-block">

          <h5>Layover duration</h5>

          <div className="d-flex justify-content-between small-text">
            <span>Minimum Time</span>
            <span>Maximum Time</span>
          </div>

          <input
            type="range"
            min="5"
            max="40"
            className="range-bar w-100"
          />

          <div className="d-flex justify-content-between range-time">
            <span>5h 54m</span>
            <span>40h 41m</span>
          </div>

        </div>

      </div>
     
    </div>

  );
};

export default FlightFilters;