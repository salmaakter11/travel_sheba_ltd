import React, { useState, useRef, useEffect } from 'react';
import Select from 'react-select';
import { DateRange } from 'react-date-range';
import { format } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';


const airportOptions = [
    { value: 'DAC', label: "Dhaka, Bangladesh", airport: "Hazrat Shahjalal International Airport (DAC)" },
  { value: 'CXB', label: "Cox's Bazar, Bangladesh", airport: "Cox's Bazar Airport (CXB)" },
  { value: 'CGP', label: "Chittagong, Bangladesh", airport: "Shah Amanat International Airport (CGP)" },
  { value: 'ZYL', label: "Sylhet, Bangladesh", airport: "Osmani International Airport (ZYL)" },
  { value: 'RJH', label: "Rajshahi, Bangladesh", airport: "Rajshahi Airport (RJH)" },
  { value: 'JSR', label: "Jessore, Bangladesh", airport: "Jessore Airport (JSR)" },
  { value: 'BDH', label: "Barisal, Bangladesh", airport: "Barisal Airport (BDH)" },
  { value: 'DEL', label: "Delhi, India", airport: "Indira Gandhi International Airport (DEL)" },
  { value: 'BKK', label: "Bangkok, Thailand", airport: "Suvarnabhumi Airport (BKK)" },
  { value: 'KUL', label: "Kuala Lumpur, Malaysia", airport: "Kuala Lumpur International Airport (KUL)" },
  { value: 'SIN', label: "Singapore", airport: "Changi Airport (SIN)" },
];

const DestinationDropdown = ({ value, onChange }) => (
    <div className="select-dropdown-section" style={{ width: '100%' }}>
        <Select
            options={airportOptions}
            value={value}
            onChange={onChange}
            placeholder="Select Airport"
            classNamePrefix="react-select"
        />
        <div className="destination-result-three line-clamp-1">
            {value?.airport}
        </div>
    </div>
);

const DatePickerSection = ({ dateRange, setDateRange, showDatePicker, setShowDatePicker }) => {
    const startMonth = format(dateRange[0].startDate, 'MMMM');
    const startYear = format(dateRange[0].startDate, 'EEEE, d, yyyy');
    const endMonth = format(dateRange[0].endDate, 'MMMM');
    const endYear = format(dateRange[0].endDate, 'EEEE, d, yyyy');

    return (
        <div className="destination-flex" style={{ position: 'relative' }}>
            <div className="dropdown-section" onClick={() => setShowDatePicker(!showDatePicker)} style={{ cursor: 'pointer' }}>
                <div className="custom-date-three">
                    <h4 className="month-title month-result">{startMonth}</h4>
                    <div className="year-title year-result">{startYear}</div>
                </div>
            </div>
            <div className="dropdown-section" onClick={() => setShowDatePicker(!showDatePicker)} style={{ cursor: 'pointer' }}>
                <div className="custom-date-three">
                    <h4 className="month-title text-right month-result-two">{endMonth}</h4>
                    <div className="year-title text-right year-result-two">{endYear}</div>
                </div>
            </div>
            <div className="swap-icon" onClick={() => setShowDatePicker(!showDatePicker)} style={{ cursor: 'pointer' }}>
                <i className="ri-calendar-2-line" />
            </div>

            {showDatePicker && (
                <div style={{ position: 'absolute', zIndex: 1000, top: '100%', left: 0 }}>
                    <DateRange
                        editableDateInputs={true}
                        onChange={(item) => setDateRange([item.selection])}
                        moveRangeOnFirstSelection={false}
                        ranges={dateRange}
                        months={2}
                        direction="horizontal"
                    />
                    <div className="text-end bg-white">
                        <button className="btn btn-sm btn-light me-2" onClick={() => setShowDatePicker(false)}>Cancel</button>
                        <button className="btn btn-sm btn-primary" onClick={() => setShowDatePicker(false)}>Apply</button>
                    </div>
                </div>
            )}
        </div>
    );
};

const FlightSearch= () => {
    const [fromAirport, setFromAirport] = useState(airportOptions[0]);
    const [toAirport, setToAirport] = useState(airportOptions[1]);

    const [roundFrom, setRoundFrom] = useState(airportOptions[0]);
    const [roundTo, setRoundTo] = useState(airportOptions[1]);

    const [multiFrom1, setMultiFrom1] = useState(airportOptions[0]);
    const [multiTo1, setMultiTo1] = useState(airportOptions[1]);
    const [multiFrom2, setMultiFrom2] = useState(airportOptions[1]);
    const [multiTo2, setMultiTo2] = useState(airportOptions[0]);
    const [multiFrom3, setMultiFrom3] = useState(airportOptions[1]);
    const [multiTo3, setMultiTo3] = useState(airportOptions[0]);

    const [dateRange, setDateRange] = useState([{ startDate: new Date(), endDate: new Date(), key: 'selection' }]);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [roundDateRange, setRoundDateRange] = useState([{ startDate: new Date(), endDate: new Date(), key: 'selection' }]);
    const [showRoundDatePicker, setShowRoundDatePicker] = useState(false);

    const [multiDateRange, setMultiDateRange] = useState([{ startDate: new Date(), endDate: new Date(), key: 'selection' }]);
    const [showMultiDatePicker, setShowMultiDatePicker] = useState(false);

    // Guests dropdown state for Multi City
    const [showGuestsPicker, setShowGuestsPicker] = useState(false);
    const [adultsCount, setAdultsCount] = useState(0);
    const [childrenCount, setChildrenCount] = useState(0);
    const guestsRef = useRef(null);

    // Close guests dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (guestsRef.current && !guestsRef.current.contains(event.target)) {
                setShowGuestsPicker(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const increment = (setter, value) => setter(value + 1);
    const decrement = (setter, value) => setter(value > 0 ? value - 1 : 0);

    const totalGuests = adultsCount + childrenCount;

    const handleSwap = () => {
        setFromAirport(toAirport);
        setToAirport(fromAirport);
    };

    return (
        <>

            {/* Breadcrumbs S t a r t */}
            <section
                className="breadcrumbs-area breadcrumbs-bg"
                style={{ backgroundImage: "url(assets/images/travel-img/banner-page.png)" }}
            >
                <div className="container">
                    <h1 className="title wow fadeInUp text-white" data-wow-delay="0.0s">
                        Where to Fly?
                    </h1>
                    <div className="breadcrumb-text">
                        <nav
                            aria-label="breadcrumb"
                            className="breadcrumb-nav wow fadeInUp"
                            data-wow-delay="0.1s"
                        >
                            <ul className="breadcrumb listing">
                                <li className="breadcrumb-item single-list" aria-current="page">
                                    <a href="" className="single  text-white">
                                        Find Cheap Flights, Airline Tickets in Bangladesh
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </section>
            {/*/ End-of Breadcrumbs*/}
            <section className="plan-area-three">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="plan-section-three plan-shadow">
                                <div className="choose-plan-nav">
                                    <ul className="nav nav-tabs" id="myTab" role="tablist">
                                        <li className="nav-item" role="presentation">
                                            <button
                                                className="plan-link active"
                                                id="oneway-tab"
                                                data-bs-toggle="tab"
                                                data-bs-target="#oneway"
                                                type="button"
                                                role="tab"
                                            >
                                                One Way
                                            </button>
                                        </li>
                                        <li className="nav-item" role="presentation">
                                            <button
                                                className="plan-link"
                                                id="Round-tab"
                                                data-bs-toggle="tab"
                                                data-bs-target="#Round"
                                                type="button"
                                                role="tab"
                                            >
                                                Round Trip
                                            </button>
                                        </li>
                                        <li className="nav-item" role="presentation">
                                            <button
                                                className="plan-link"
                                                id="multi-tab"
                                                data-bs-toggle="tab"
                                                data-bs-target="#multi"
                                                type="button"
                                                role="tab"
                                            >
                                                Multi City
                                            </button>
                                        </li>
                                    </ul>

                                    <div className="tab-content" id="onewayTab">
                                        {/* One Way */}
                                        <div className="tab-pane fade show active" id="oneway" role="tabpanel">
                                            <div className="row g-4 justify-content-end">
                                                <div className="col-xl-5 col-lg-12">
                                                    <div className="destination-flex">
                                                        <DestinationDropdown value={fromAirport} onChange={setFromAirport} />
                                                        <DestinationDropdown value={toAirport} onChange={setToAirport} />
                                                        <div className="swap-icon" onClick={handleSwap} style={{ cursor: 'pointer' }}>
                                                            <i className="ri-arrow-left-right-line" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-xl-5 col-lg-12">
                                                    <DatePickerSection
                                                        dateRange={dateRange}
                                                        setDateRange={setDateRange}
                                                        showDatePicker={showDatePicker}
                                                        setShowDatePicker={setShowDatePicker}
                                                    />
                                                </div>
                                                <div className="col-xl-2 col-lg-3">
                                                    <div className="sign-btn text-right">
                                                        <a href="#" className="btn-secondary-lg w-100 text-center">
                                                            Search Plan
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Round Trip */}
                                        <div className="tab-pane fade" id="Round" role="tabpanel">
                                            <div className="row g-4 justify-content-end">
                                                <div className="col-xl-5 col-lg-12">
                                                    <div className="destination-flex">
                                                        <DestinationDropdown value={roundFrom} onChange={setRoundFrom} />
                                                        <DestinationDropdown value={roundTo} onChange={setRoundTo} />
                                                        <div
                                                            className="swap-icon"
                                                            onClick={() => {
                                                                setRoundFrom(roundTo);
                                                                setRoundTo(roundFrom);
                                                            }}
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            <i className="ri-arrow-left-right-line" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-xl-5 col-lg-12">
                                                    <DatePickerSection
                                                        dateRange={roundDateRange}
                                                        setDateRange={setRoundDateRange}
                                                        showDatePicker={showRoundDatePicker}
                                                        setShowDatePicker={setShowRoundDatePicker}
                                                    />
                                                </div>
                                                <div className="col-xl-2 col-lg-3">
                                                    <div className="sign-btn">
                                                        <a href="#" className="btn-secondary-lg w-100 text-center">
                                                            Search Plan
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Multi City */}
                                        <div className="tab-pane fade" id="multi" role="tabpanel">
                                            <div className="row justify-content-end mb-2">
                                                <div className="col-xl-5 col-lg-12">
                                                    <div className="destination-flex">
                                                        <DestinationDropdown value={multiFrom1} onChange={setMultiFrom1} />
                                                        <DestinationDropdown value={multiTo1} onChange={setMultiTo1} />
                                                        <div
                                                            className="swap-icon"
                                                            onClick={() => {
                                                                setMultiFrom1(multiTo1);
                                                                setMultiTo1(multiFrom1);
                                                            }}
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            <i className="ri-arrow-left-right-line" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-xl-5 col-lg-12">
                                                    <div className="destination-flex">
                                                        <DestinationDropdown value={multiFrom2} onChange={setMultiFrom2} />
                                                        <DestinationDropdown value={multiTo2} onChange={setMultiTo2} />
                                                        <div
                                                            className="swap-icon"
                                                            onClick={() => {
                                                                setMultiFrom2(multiTo2);
                                                                setMultiTo2(multiFrom2);
                                                            }}
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            <i className="ri-arrow-left-right-line" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-xl-2 col-lg-3">
                                                    {/* Guests Dropdown Start */}
                                                    <div className="select-dropdown-section" ref={guestsRef}>
                                                        <div
                                                            className="choose-plan-nav dropdown-section position-relative user-picker-dropdown"
                                                            onClick={() => setShowGuestsPicker(!showGuestsPicker)}
                                                            style={{ cursor: 'pointer', userSelect: 'none' }}
                                                        >
                                                            <div className="d-flex gap-10 align-items-center">
                                                                <div className="custom-dropdown">
                                                                    <h5 className="title">
                                                                        Guests <i className="ri-arrow-down-s-line" />
                                                                    </h5>
                                                                </div>
                                                            </div>
                                                            <div className="user-result">{totalGuests}</div>

                                                            {showGuestsPicker && (
                                                                <div className="user-picker dropdown-shadow">
                                                                    <div className="user-category">
                                                                        <div className="category-name">
                                                                            <h4 className="title">Adults</h4>
                                                                            <p className="pera">12 years and above</p>
                                                                        </div>
                                                                        <div className="qty-container">
                                                                            <button
                                                                                className="qty-btn-minus mr-1"
                                                                                type="button"
                                                                                onClick={e => {
                                                                                    e.stopPropagation();
                                                                                    decrement(setAdultsCount, adultsCount);
                                                                                }}
                                                                            >
                                                                                <i className="ri-subtract-fill" />
                                                                            </button>
                                                                            <input
                                                                                type="text"
                                                                                name="qty"
                                                                                readOnly
                                                                                value={adultsCount}
                                                                                className="input-qty input-rounded"
                                                                            />
                                                                            <button
                                                                                className="qty-btn-plus ml-1"
                                                                                type="button"
                                                                                onClick={e => {
                                                                                    e.stopPropagation();
                                                                                    increment(setAdultsCount, adultsCount);
                                                                                }}
                                                                            >
                                                                                <i className="ri-add-fill" />
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                    <div className="user-category">
                                                                        <div className="category-name">
                                                                            <h4 className="title">Children</h4>
                                                                            <p className="pera">2-11 years</p>
                                                                        </div>
                                                                        <div className="qty-container">
                                                                            <button
                                                                                className="qty-btn-minus mr-1"
                                                                                type="button"
                                                                                onClick={e => {
                                                                                    e.stopPropagation();
                                                                                    decrement(setChildrenCount, childrenCount);
                                                                                }}
                                                                            >
                                                                                <i className="ri-subtract-fill" />
                                                                            </button>
                                                                            <input
                                                                                type="text"
                                                                                name="qty"
                                                                                readOnly
                                                                                value={childrenCount}
                                                                                className="input-qty input-rounded"
                                                                            />
                                                                            <button
                                                                                className="qty-btn-plus ml-1"
                                                                                type="button"
                                                                                onClick={e => {
                                                                                    e.stopPropagation();
                                                                                    increment(setChildrenCount, childrenCount);
                                                                                }}
                                                                            >
                                                                                <i className="ri-add-fill" />
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                    <div className="btn-section">
                                                                        <button
                                                                            type="button"
                                                                            className="done-btn"
                                                                            onClick={e => {
                                                                                e.stopPropagation();
                                                                                setShowGuestsPicker(false);
                                                                            }}
                                                                        >
                                                                            Done
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {/* Guests Dropdown End */}
                                                </div>
                                            </div>

                                            <div className="row justify-content-end">
                                                <div className="col-xl-5 col-lg-12">
                                                    <div className="destination-flex">
                                                        <DestinationDropdown value={multiFrom3} onChange={setMultiFrom3} />
                                                        <DestinationDropdown value={multiTo3} onChange={setMultiTo3} />
                                                        <div
                                                            className="swap-icon"
                                                            onClick={() => {
                                                                setMultiFrom3(multiTo3);
                                                                setMultiTo3(multiFrom3);
                                                            }}
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            <i className="ri-arrow-left-right-line" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-xl-5 col-lg-12">
                                                    <DatePickerSection
                                                        dateRange={multiDateRange}
                                                        setDateRange={setMultiDateRange}
                                                        showDatePicker={showMultiDatePicker}
                                                        setShowDatePicker={setShowMultiDatePicker}
                                                    />
                                                </div>
                                                <div className="col-xl-2 col-lg-3">
                                                    <div className="sign-btn">
                                                        <a href="#" className="btn-secondary-lg w-100 text-center">
                                                            Search Plan
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* End Multi City */}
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

export default FlightSearch;
