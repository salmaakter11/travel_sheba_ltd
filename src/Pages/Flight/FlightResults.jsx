import React from 'react';
import PriseRange from '../PriseRange/PriseRange';

const FlightResults = () => {
  //  flight data
  const flightData = [
    {
      id: 1,
      airline: 'Biman Bangladesh Airlines',
      logo: 'https://fe-pub.s3.ap-southeast-1.amazonaws.com/airlineimages/128/BG.png',
      refundable: 'Partially Refundable',
      departTime: '18:10',
      departAirport: 'Dhaka (DAC)',
      arriveTime: '19:10',
      arriveAirport: 'Chittagong (CGP)',
      duration: '1 hour',
      stops: 'Non Stop',
      price: 'BDT 5,965',
      phone: '+8801906297808',
    },
    {
      id: 2,
      airline: 'US-Bangla Airlines',
      logo: 'https://fe-pub.s3.ap-southeast-1.amazonaws.com/airlineimages/128/BS.png',
      refundable: 'Non-Refundable',
      departTime: '20:15',
      departAirport: 'Dhaka (DAC)',
      arriveTime: '21:15',
      arriveAirport: 'Sylhet (ZYL)',
      duration: '30 min',
      stops: 'Non Stop',
      price: 'BDT 6,200',
      phone: '+8801906297808',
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
                  <h4 className="title">Traveler Rating</h4>
                </div>

                <div className="ratting-section">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <div className="ratting-checkbox" key={rating}>
                      <input type="checkbox" id={`rating-${rating}`} />
                      <div>
                        <span>⭐ {rating}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="heading">
                  <h4 className="title">Filter By Price</h4>
                </div>
                <div className="price-range-slider">
                  <PriseRange />
                </div>

                <div className="heading">
                  <h4 className="title">Departure time in Dhaka</h4>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-outline-dark flex-fill">☀️ Afternoon<br />12:00 - 17:59</button>
                  <button className="btn btn-outline-dark flex-fill">🌙 Evening<br />18:00 - 23:59</button>
                </div>

                <div className="heading">
                  <h4 className="title">Stops From Dhaka</h4>
                </div>
                <div className="gap-2 mt-2">
                  <input type="checkbox" /> Non Stop (14) - BDT 5,965
                </div>

                <div className="heading">
                  <h4 className="title">Check-in Baggage Allowance</h4>
                </div>
                <div className="gap-2 mt-2">
                  <input type="checkbox" /> 20 KG (11)
                </div>

                <div className="heading">
                  <h4 className="title">Languages</h4>
                </div>
                <div className="offer-list">
                  {['English', 'Spanish', 'French', 'Bangla'].map((lang) => (
                    <div className="d-flex align-items-center gap-12 mb-12" key={lang}>
                      <label className="checkbox-label">
                        <input className="checkbox-style" type="checkbox" />
                        <span className="checkmark-style"></span>
                      </label>
                      <div className="content">
                        <p className="pera">{lang}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="cover" />
            </div>

            {/* Results Section */}
            <div className="col-xl-8">
              <div className="showing-result d-flex justify-content-between align-items-center flex-wrap gap-3">
                <h4 className="title">Showing {flightData.length} Results</h4>
                <div className="d-flex gap-10 align-items-center">
                  <div className="sorting-dropdown">
                    <select className="select2">
                      <option value="popular">Sort by Popular</option>
                      <option value="low">Price low to high</option>
                      <option value="high">Price high to low</option>
                      <option value="new">Sort by Newest</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Flight Card List */}
              <div className="all-tour-list">
                {flightData.map((flight) => (
                  <div className="flight-card d-flex flex-wrap justify-content-between align-items-center mb-4" key={flight.id}>
                    <div className="flex-fill">
                      <img src={flight.logo} alt="Airline" width="50" />
                      <strong>{flight.airline}</strong>
                      <p className="text-success">{flight.refundable}</p>
                    </div>
                    <div className="flex-fill">
                      <p><strong>Depart:</strong> {flight.departTime} | {flight.departAirport}</p>
                      <p><strong>Arrive:</strong> {flight.arriveTime} | {flight.arriveAirport}</p>
                      <p><strong>Duration:</strong> {flight.duration} | {flight.stops}</p>
                    </div>
                    <div className="flex-fill text-end">
                      <p><strong>Price:</strong> {flight.price}</p>
                      <a href={`tel:${flight.phone}`}>
                        <button className="book-btn">Book Now</button>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </>

  );
};

export default FlightResults;
