import React, { useState } from 'react';
import FlightFilters from './FlightFilters';
import './Flight_results.css';

const FlightResults = () => {

  const [openDetails, setOpenDetails] = useState({});
  const [openPrices, setOpenPrices] = useState({});
  const [activeTabs, setActiveTabs] = useState({});

  const toggleDetails = (id) => {
    setOpenDetails((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));

    setOpenPrices((prev) => ({
      ...prev,
      [id]: false
    }));
  };

  const togglePrices = (id) => {
    setOpenPrices((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));

    setOpenDetails((prev) => ({
      ...prev,
      [id]: false
    }));
  };

  const changeTab = (cardId, tab) => {
    setActiveTabs((prev) => ({
      ...prev,
      [cardId]: tab
    }));
  };

  // =========================================
  // FLIGHT DATA
  // =========================================

  const flightCards = [
    {
      id: 1,

      airline: 'Qatar Airways',

      logos: [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSQU0NTNHquY66g_qcV28Hv5OLclCI9MIEgg&s'
      ],

      flightNumbers: 'QR 639, QR 777',

      price: 'BDT 126996',

      route: {
        from: 'Dhaka (DAC)',
        fromTime: '03:05',
        fromDate: '14 May, Thu',

        duration: '30h 54m',
        stop: '2 Stop',

        to: 'Indianapolis (IND)',
        toTime: '23:59',
        toDate: '14 May, Thu'
      },

      flightDetails: [
        {
          airline: 'Qatar Airways',

          logo:
            'https://static.vecteezy.com/system/resources/previews/073/495/182/non_2x/qatar-airways-logo-glossy-circle-icon-with-transparent-background-free-png.png',

          flightNo: 'QR 639',

          fromTime: '03:05',
          fromDate: 'Sat, 09 May 26',
          fromAirport: 'Hazrat Shahjalal Intl Airport (DAC)',

          toTime: '05:30',
          toDate: 'Sat, 09 May 26',
          toAirport: 'Hamad Intl Airport (DOH)',

          duration: '16h 35m',

          layover: '3h 30m Layover in Doha'
        },

        {
          airline: 'Qatar Airways',

          logo:
            'https://static.vecteezy.com/system/resources/previews/073/495/182/non_2x/qatar-airways-logo-glossy-circle-icon-with-transparent-background-free-png.png',

          flightNo: 'QR 705',

          fromTime: '09:00',
          fromDate: 'Sat, 09 May 26',
          fromAirport: 'Hamad Intl Airport (DOH)',

          toTime: '18:35',
          toDate: 'Sat, 09 May 26',
          toAirport: 'Miami Intl Airport (MIA)',

          duration: '16h 35m',

          layover: '2h 15m Layover in Miami'
        }
      ],

      fareSummary: [
        {
          paxType: 'Adult',
          baseFare: '140275',
          tax: '24341',
          other: '0',
          discount: '11227',
          vat: '494',
          paxCount: '1',
          amount: 'BDT 153883'
        }
      ],

      baggage: [
        {
          sector: 'DAC ➝ IND',
          checkin: '25kg',
          cabin: '7kg'
        }
      ],

      cancellation: [
        {
          route: 'DAC ➝ IND',
          via: '(via DOH, MIA)',
          timeframe: 'Before Departure',
          fee: 'BDT 29506 + BDT 300'
        },

        {
          route: 'DAC ➝ IND',
          via: '(via DOH, MIA)',
          timeframe: 'After Departure',
          fee: 'Non Refundable'
        }
      ],

      dateChange: [
        {
          route: 'DAC ➝ IND',
          via: '(via DOH, MIA)',
          timeframe: 'Before Departure',
          fee: 'BDT 15983 + BDT 300'
        },

        {
          route: 'DAC ➝ IND',
          via: '(via DOH, MIA)',
          timeframe: 'After Departure',
          fee: 'Non Changeable'
        }
      ],

      fareTypes: [
        {
          title: 'ECONOMY CLASSIC',
          handBag: '1 piece, 7kg',
          meal: 'X',
          seat: 'Seat Selection',
          baggage: '25kg baggage',
          rebooking: 'Penalties Apply',
          price: 'BDT 164616'
        },

        {
          title: 'Premium Economy',
          handBag: '1 piece, 7kg',
          meal: 'Meal Included',
          seat: 'Seat Selection',
          baggage: '30kg baggage',
          rebooking: 'Penalties Apply',
          price: 'BDT 190000'
        },

        {
          title: 'ECONOMY COMFORT',
          handBag: '1 piece, 7kg',
          meal: 'Meal Included',
          seat: 'Seat Selection',
          baggage: '25kg baggage',
          rebooking: 'Penalties Apply',
          price: 'BDT 200000'
        },

        {
          title: 'First Class',
          handBag: '2 piece, 10kg',
          meal: 'Meal Included',
          seat: 'Premium Seat',
          baggage: '35kg baggage',
          rebooking: 'Flexible',
          price: 'BDT 230512'
        }
      ]
    },

    {
      id: 2,

      airline: 'Qatar Airways, American Airlines',

      logos: [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSQU0NTNHquY66g_qcV28Hv5OLclCI9MIEgg&s',

        'https://play-lh.googleusercontent.com/THP2tZkDWym3jj89TiaRVp8Dw1wPj5Xnr-8zzqTbYJnQajxcS1GA44cVamaSHGMAUA=w240-h480-rw',
        
      ],

      flightNumbers: 'QR 639, AA 777',

      price: 'BDT 146996',

      route: {
        from: 'Dhaka (DAC)',
        fromTime: '05:10',
        fromDate: '14 May, Thu',

        duration: '25h 20m',
        stop: '1 Stop',

        to: 'New York (JFK)',
        toTime: '20:30',
        toDate: '15 May, Fri'
      },

      flightDetails: [
        {
          airline: 'Qatar Airways',

          logo:
            'https://static.vecteezy.com/system/resources/previews/073/495/182/non_2x/qatar-airways-logo-glossy-circle-icon-with-transparent-background-free-png.png',

          flightNo: 'QR 641',

          fromTime: '05:10',
          fromDate: 'Sat, 09 May 26',
          fromAirport: 'Hazrat Shahjalal Intl Airport (DAC)',

          toTime: '08:40',
          toDate: 'Sat, 09 May 26',
          toAirport: 'Hamad Intl Airport (DOH)',

          duration: '5h 30m',

          layover: '2h Layover in Doha'
        },

        {
          airline: 'American Airlines',

          logo:
            'https://play-lh.googleusercontent.com/THP2tZkDWym3jj89TiaRVp8Dw1wPj5Xnr-8zzqTbYJnQajxcS1GA44cVamaSHGMAUA=w240-h480-rw',

          flightNo: 'AA 777',

          fromTime: '10:40',
          fromDate: 'Sat, 09 May 26',
          fromAirport: 'Hamad Intl Airport (DOH)',

          toTime: '20:30',
          toDate: 'Sat, 09 May 26',
          toAirport: 'John F. Kennedy Airport (JFK)',

          duration: '14h 50m',

          layover: '1h 20m Layover in Doha'
        },
        {
          airline: 'uc Airlines',

          logo:
            'https://play-lh.googleusercontent.com/THP2tZkDWym3jj89TiaRVp8Dw1wPj5Xnr-8zzqTbYJnQajxcS1GA44cVamaSHGMAUA=w240-h480-rw',

          flightNo: 'AA 777',

          fromTime: '10:40',
          fromDate: 'Sat, 09 May 26',
          fromAirport: 'Hamad Intl Airport (DOH)',

          toTime: '20:30',
          toDate: 'Sat, 09 May 26',
          toAirport: 'John F. Kennedy Airport (JFK)',

          duration: '14h 50m',

          layover: '1h 20m Layover in Doha'
        }
      ],

      fareSummary: [
        {
          paxType: 'Adult',
          baseFare: '160000',
          tax: '28000',
          other: '0',
          discount: '10000',
          vat: '500',
          paxCount: '1',
          amount: 'BDT 178500'
        }
      ],

      baggage: [
        {
          sector: 'DAC ➝ JFK',
          checkin: '30kg',
          cabin: '7kg'
        }
      ],

      cancellation: [
        {
          route: 'DAC ➝ JFK',
          via: '(via DOH)',
          timeframe: 'Before Departure',
          fee: 'BDT 25000 + BDT 300'
        },

        {
          route: 'DAC ➝ JFK',
          via: '(via DOH)',
          timeframe: 'After Departure',
          fee: 'Non Refundable'
        }
      ],

      dateChange: [
        {
          route: 'DAC ➝ JFK',
          via: '(via DOH)',
          timeframe: 'Before Departure',
          fee: 'BDT 12000 + Fare Difference'
        },

        {
          route: 'DAC ➝ JFK',
          via: '(via DOH)',
          timeframe: 'After Departure',
          fee: 'Non Changeable'
        }
      ],

      fareTypes: [
        {
          title: 'Economy Saver',
          handBag: '7kg',
          meal: 'Included',
          seat: 'Paid',
          baggage: '25kg',
          rebooking: 'Penalties Apply',
          price: 'BDT 146996'
        },

        {
          title: 'Economy Flex',
          handBag: '7kg',
          meal: 'Included',
          seat: 'Free',
          baggage: '30kg',
          rebooking: 'Flexible',
          price: 'BDT 175000'
        },

        {
          title: 'ECONOMY COMFORT',
          handBag: '1 piece, 7kg',
          meal: 'Meal Included',
          seat: 'Seat Selection',
          baggage: '25kg baggage',
          rebooking: 'Penalties Apply',
          price: 'BDT 200000'
        },

        {
          title: 'First Class',
          handBag: '2 piece, 10kg',
          meal: 'Meal Included',
          seat: 'Premium Seat',
          baggage: '35kg baggage',
          rebooking: 'Flexible',
          price: 'BDT 230512'
        }
      ]
    }
  ];

  return (
    <>
      <section className="flight-section tour-list-section section-padding2">

        <div className="container">

          <div className="row">

            <div className="col-lg-3">
              <FlightFilters />
            </div>

            {/* RESULTS */}
            <div className="col-lg-9">

              {/* TOP BAR */}
              <div className="top-bar">

                <div className="left">
                  <span>
                    Showing 32 flights & 5 Airlines
                  </span>
                </div>

                <div className="right">

                  <div className="sort-box">
                    <select>
                      <option>Cheapest</option>
                      <option>Fastest</option>
                      <option>Best</option>
                    </select>
                  </div>

                  <div className="date-box">
                    <button className="date-btn">
                      <span className="arrow">‹</span>

                      Thu, 14 May

                      <span className="arrow">›</span>
                    </button>
                  </div>

                </div>

              </div>

              {/* FLIGHT CARDS */}
              {flightCards.map((flight) => {

                const activeTab =
                  activeTabs[flight.id] || 'flight-details';

                return (
                  <div
                    className="flight-card-advanced"
                    key={flight.id}
                  >

                    {/* TOP */}
                    <div className="fc-top">

                      {/* AIRLINE */}
                      <div className="fc-airline">

                        <div className="airline-logos">
                          {flight.logos.map((logo, index) => (
                            <img
                              key={index}
                              src={logo}
                              alt="airline"
                              width="30"
                            />
                          ))}
                        </div>

                        <div className="ms-2">
                          <h6>{flight.airline}</h6>
                          <p>{flight.flightNumbers}</p>
                        </div>

                      </div>

                      {/* ROUTE */}
                      <div className="fc-route">

                        <div className="fc-col text-center">
                          <p className="city">
                            {flight.route.from}
                          </p>

                          <h4>
                            {flight.route.fromTime}
                          </h4>

                          <span>
                            {flight.route.fromDate}
                          </span>
                        </div>

                        <div className="fc-middle text-center">

                          <img
                            src="assets/images/Flight-Route-Icon.svg"
                            alt="route"
                          />

                          <p>
                            {flight.route.duration}
                          </p>

                          <small>
                            {flight.route.stop}
                          </small>

                        </div>

                        <div className="fc-col text-center">

                          <p className="city">
                            {flight.route.to}
                          </p>

                          <h4>
                            {flight.route.toTime}
                          </h4>

                          <span>
                            {flight.route.toDate}
                          </span>

                        </div>

                      </div>

                      {/* PRICE */}
                      <div className="fc-price text-end">
                        <h3>{flight.price}</h3>
                      </div>

                    </div>

                    {/* BOTTOM */}
                    <div className="fc-bottom">

                      <span
                        className="flight-details"
                        onClick={() =>
                          toggleDetails(flight.id)
                        }
                      >
                        Flight Details

                        <i className="ri-arrow-down-s-line arrow"></i>
                      </span>

                      <div className="meta">
                        <span className="green">
                          Refundable
                        </span>

                        <span className="green">
                          Book & Hold
                        </span>
                      </div>

                      <span
                        className="flight-view"
                        onClick={() =>
                          togglePrices(flight.id)
                        }
                      >
                        View Prices

                        <i className="ri-arrow-down-s-line arrow"></i>
                      </span>

                    </div>

                    {/* DETAILS BOX */}
                    <div
                      className={`details-box ${openDetails[flight.id]
                        ? 'show'
                        : ''
                        }`}
                    >

                      {/* TABS */}
                      <div className="fd-tabs-wrapper">

                        <button
                          className={`fd-tab-btn ${activeTab === 'flight-details'
                            ? 'fd-active'
                            : ''
                            }`}
                          onClick={() =>
                            changeTab(
                              flight.id,
                              'flight-details'
                            )
                          }
                        >
                          Flight Details
                        </button>

                        <button
                          className={`fd-tab-btn ${activeTab === 'fare'
                            ? 'fd-active'
                            : ''
                            }`}
                          onClick={() =>
                            changeTab(
                              flight.id,
                              'fare'
                            )
                          }
                        >
                          Fare Summary
                        </button>

                        <button
                          className={`fd-tab-btn ${activeTab === 'baggage'
                            ? 'fd-active'
                            : ''
                            }`}
                          onClick={() =>
                            changeTab(
                              flight.id,
                              'baggage'
                            )
                          }
                        >
                          Baggage
                        </button>

                        <button
                          className={`fd-tab-btn ${activeTab === 'cancel'
                            ? 'fd-active'
                            : ''
                            }`}
                          onClick={() =>
                            changeTab(
                              flight.id,
                              'cancel'
                            )
                          }
                        >
                          Cancellation
                        </button>

                        <button
                          className={`fd-tab-btn ${activeTab === 'date'
                            ? 'fd-active'
                            : ''
                            }`}
                          onClick={() =>
                            changeTab(
                              flight.id,
                              'date'
                            )
                          }
                        >
                          Date Change
                        </button>

                      </div>

                      {/* FLIGHT DETAILS */}
                      {activeTab === 'flight-details' && (
                        <div className="fd-tab-content fd-active">

                          <div className="flight-details-card">

                            <div className="fd-header">
                              <b>DAC ✈ IND</b> |
                              09 May, Sat |
                              <b> 2 Stops</b>
                            </div>

                            {flight.flightDetails.map((detail, index) => (
                              <div key={index}>

                                {/* SEGMENT */}
                                <div className="fd-segment">

                                  <div className="fd-airline">

                                    <img
                                      src={detail.logo}
                                      width={20}
                                      alt=""
                                    />

                                    <span>
                                      {detail.airline}
                                    </span>

                                    <small>
                                      {detail.flightNo} |
                                      Economy -

                                      <span className="text-danger">
                                        {' '}
                                        5 Seats Left
                                      </span>
                                    </small>

                                  </div>

                                  <div className="fd-row">

                                    {/* LEFT */}
                                    <div className="fd-left">

                                      <h6>
                                        {detail.fromTime}
                                      </h6>

                                      <p>
                                        {detail.fromDate}
                                      </p>

                                      <small>
                                        {detail.fromAirport}
                                      </small>

                                    </div>

                                    {/* MIDDLE */}
                                    <div className="fd-middle">

                                      <div>
                                        <img
                                          src="assets/images/Flight-Route-Icon.svg"
                                          alt=""
                                        />
                                      </div>

                                      <span>
                                        {detail.duration}
                                      </span>

                                    </div>

                                    {/* RIGHT */}
                                    <div className="fd-right">

                                      <h6>
                                        {detail.toTime}
                                      </h6>

                                      <p>
                                        {detail.toDate}
                                      </p>

                                      <small>
                                        {detail.toAirport}
                                      </small>

                                    </div>

                                  </div>

                                </div>

                                {/* LAYOVER */}
                                {detail.layover && (
                                  <div className="layover">

                                    <p className="border-round">

                                      <span>
                                        Change of planes
                                      </span>{' '}

                                      {detail.layover}

                                    </p>

                                  </div>
                                )}

                              </div>
                            ))}

                          </div>

                        </div>
                      )}

                      {/* FARE SUMMARY */}
                      {activeTab === 'fare' && (
                        <div className="fd-tab-content fd-active">

                          <div className="fare-summary">

                            <h4>Fare Summary</h4>

                            <div className="table-responsive">

                              <table className="table table-bordered table-hover text-center align-middle">

                                <thead className="table-light">

                                  <tr>
                                    <th>Pax Type</th>
                                    <th>Base Fare</th>
                                    <th>Tax</th>
                                    <th>Other</th>
                                    <th>Discount</th>
                                    <th>AIT/VAT</th>
                                    <th>Pax Count</th>
                                    <th>Amount</th>
                                  </tr>

                                </thead>

                                <tbody>

                                  {flight.fareSummary.map(
                                    (fare, index) => (
                                      <tr key={index}>

                                        <td>
                                          {fare.paxType}
                                        </td>

                                        <td>
                                          {fare.baseFare}
                                        </td>

                                        <td>
                                          {fare.tax}
                                        </td>

                                        <td>
                                          {fare.other}
                                        </td>

                                        <td>
                                          {fare.discount}
                                        </td>

                                        <td>
                                          {fare.vat}
                                        </td>

                                        <td>
                                          {fare.paxCount}
                                        </td>

                                        <td>
                                          <b className="text-danger">
                                            {fare.amount}
                                          </b>
                                        </td>

                                      </tr>
                                    )
                                  )}

                                </tbody>

                              </table>

                            </div>

                          </div>

                        </div>
                      )}

                      {/* BAGGAGE */}
                      {activeTab === 'baggage' && (
                        <div className="fd-tab-content fd-active">

                          <h5 className="mb-3">
                            Baggage Information
                          </h5>

                          <div className="table-responsive">

                            <table className="table table-bordered align-middle">

                              <thead className="table-light">

                                <tr>
                                  <th>Sector</th>
                                  <th>
                                    Check-in Baggage
                                  </th>
                                  <th>
                                    Cabin Baggage
                                  </th>
                                </tr>

                              </thead>

                              <tbody>

                                {flight.baggage.map(
                                  (bag, index) => (
                                    <tr key={index}>

                                      <td>
                                        {bag.sector}
                                      </td>

                                      <td>
                                        {bag.checkin}
                                      </td>

                                      <td>
                                        {bag.cabin}
                                      </td>

                                    </tr>
                                  )
                                )}

                              </tbody>

                            </table>

                          </div>

                        </div>
                      )}

                      {/* CANCELLATION */}
                      {activeTab === 'cancel' && (
                        <div className="fd-tab-content fd-active">

                          <h5 className="mb-3">
                            Cancellation Policy
                          </h5>

                          <div className="table-responsive">

                            <table className="table table-bordered align-middle">

                              <thead className="table-light">

                                <tr>
                                  <th>Route</th>

                                  <th>
                                    Timeframe
                                  </th>

                                  <th>
                                    Airline Fee
                                  </th>
                                </tr>

                              </thead>

                              <tbody>

                                {flight.cancellation.map(
                                  (item, index) => (
                                    <tr key={index}>

                                      <td>
                                        {item.route}

                                        <br />

                                        <small className="text-muted">
                                          {item.via}
                                        </small>
                                      </td>

                                      <td>
                                        {item.timeframe}
                                      </td>

                                      <td>
                                        {item.fee}
                                      </td>

                                    </tr>
                                  )
                                )}

                              </tbody>

                            </table>

                          </div>
                          {/* IMPORTANT NOTE */}
                          <div className="alert alert-warning small mt-3 mb-0">

                            <strong>Important:</strong>{' '}

                            The airline fee is indicative. Bdfare does not
                            guarantee the accuracy of this information.
                            All fees mentioned are per passenger.

                          </div>

                        </div>
                      )}

                      {/* DATE CHANGE */}
                      {activeTab === 'date' && (
                        <div className="fd-tab-content fd-active">

                          <h5 className="mb-3">
                            Date Change Charges
                          </h5>

                          <div className="table-responsive">

                            <table className="table table-bordered align-middle">

                              <thead className="table-light">

                                <tr>
                                  <th>Route</th>

                                  <th>
                                    Timeframe
                                  </th>

                                  <th>
                                    Charges
                                  </th>
                                </tr>

                              </thead>

                              <tbody>

                                {flight.dateChange.map(
                                  (item, index) => (
                                    <tr key={index}>

                                      <td>
                                        {item.route}

                                        <br />

                                        <small className="text-muted">
                                          {item.via}
                                        </small>
                                      </td>

                                      <td>
                                        {item.timeframe}
                                      </td>

                                      <td>
                                        {item.fee}
                                      </td>

                                    </tr>
                                  )
                                )}

                              </tbody>

                            </table>

                          </div>
                          {/* IMPORTANT NOTE */}
                          <div className="alert alert-warning small mt-3 mb-0">

                            <strong>Important:</strong>{' '}

                            The airline fee is indicative. Bdfare does not
                            guarantee the accuracy of this information.
                            All fees mentioned are per passenger.
                            Date change charges are applicable only when
                            selecting the same airline on a new date.
                            Fare difference between the old and new booking
                            will also be payable by the user.

                          </div>


                        </div>
                      )}

                    </div>

                    {/* PRICE BOX */}
                    <div
                      className={`price-box ${openPrices[flight.id]
                        ? 'show'
                        : ''
                        }`}
                    >

                      <div className="fare-container">

                        {/* LEFT SIDE */}
                        <div className="fare-card">

                          <h4>Fare Type</h4>

                          <p className="border-bottom">
                            Hand Baggage
                          </p>

                          <p className="border-bottom">
                            Meal
                          </p>

                          <p className="border-bottom">
                            Seat Selection
                          </p>

                          <p className="border-bottom">
                            Checked Baggage
                          </p>

                          <p className="border-bottom">
                            Rebooking
                          </p>

                          <p className="border-bottom">
                            Price
                          </p>

                          <p className="text-primary">
                            Fare Terms & Policies
                          </p>

                        </div>

                        {/* DYNAMIC FARE CARD */}
                        {flight.fareTypes.map(
                          (fare, index) => (
                            <div
                              className="fare-card"
                              key={index}
                            >

                              <h4>
                                {fare.title}
                              </h4>

                              <p className="border-bottom">
                                {fare.handBag}
                              </p>

                              <p className="border-bottom">
                                {fare.meal}
                              </p>

                              <p className="border-bottom">
                                {fare.seat}
                              </p>

                              <p className="border-bottom">
                                {fare.baggage}
                              </p>

                              <p className="border-bottom">

                                <span className="red">
                                  {fare.rebooking}
                                </span>

                              </p>

                              <p className="border-bottom">
                                {fare.price}
                              </p>

                              <button>
                                Book Now
                              </button>

                            </div>
                          )
                        )}

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </section>
    </>
  );
};

export default FlightResults;