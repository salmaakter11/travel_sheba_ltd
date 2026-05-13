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

const formatOptionLabel = ({ label, airport, value }) => (
    <div className="airport-option">
        <div className="airport-left">
            <i className="ri-map-pin-line text-black"></i>
            <div>
                <div className="airport-city">{label}</div>
                <div className="airport-name">{airport}</div>
            </div>
        </div>

        <div className="airport-code">
            {value}
        </div>
    </div>
);

const DestinationDropdown = ({ value, onChange }) => (
    <div className="select-dropdown-section" >
        <Select
            options={airportOptions}
            value={value}
            onChange={onChange}
            placeholder="Select Airport"
            classNamePrefix="react-select"
            formatOptionLabel={formatOptionLabel}
        />
    </div>
);

const DatePickerSection = ({ dateRange, setDateRange, showDatePicker, setShowDatePicker }) => {

    const [activeField, setActiveField] = useState("start");

    const handleDateChange = (item) => {
        const selectedDate = item.selection.startDate;

        if (activeField === "start") {
            setDateRange([{
                ...dateRange[0],
                startDate: selectedDate
            }]);
        } else {
            setDateRange([{
                ...dateRange[0],
                endDate: selectedDate
            }]);
        }

        // ✅ auto close after select
        setShowDatePicker(false);
    };

    const startMonth = format(dateRange[0].startDate, 'MMMM');
    const startYear = format(dateRange[0].startDate, 'EEEE, d, yyyy');
    const endMonth = format(dateRange[0].endDate, 'MMMM');
    const endYear = format(dateRange[0].endDate, 'EEEE, d, yyyy');

    return (
        <div className="destination-flex" style={{ position: 'relative' }}>

            {/* FROM DATE */}
            <div
                className="dropdown-section"
                onClick={() => {
                    setActiveField("start");
                    setShowDatePicker(true);
                }}
                style={{ cursor: 'pointer' }}
            >
                <div className="custom-date-three">
                    <h4 className="month-title month-result">{startMonth}</h4>
                    <div className="year-title year-result">{startYear}</div>
                </div>
            </div>

            {/* TO DATE */}
            <div
                className="dropdown-section"
                onClick={() => {
                    setActiveField("end");
                    setShowDatePicker(true);
                }}
                style={{ cursor: 'pointer' }}
            >
                <div className="custom-date-three">
                    <h4 className="month-title text-right month-result-two">{endMonth}</h4>
                    <div className="year-title text-right year-result-two">{endYear}</div>
                </div>
            </div>

            {/* ICON */}
            <div
                className="swap-icon"
                onClick={() => {
                    setActiveField("start");
                    setShowDatePicker(true);
                }}
                style={{ cursor: 'pointer' }}
            >
                <i className="ri-calendar-2-line" />
            </div>

            {/* DATE PICKER */}
            {showDatePicker && (
                <div style={{ position: 'absolute', zIndex: 1000, top: '100%', left: 0 }}>
                    <DateRange
                        editableDateInputs={false}
                        onChange={handleDateChange}
                        moveRangeOnFirstSelection={false}
                        ranges={dateRange}
                        months={1}   // smoother UX
                        direction="horizontal"
                    />
                </div>
            )}
        </div>
    );
};

const FlightSearch = () => {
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

    // ONE WAY
    const [showGuestsPickerOne, setShowGuestsPickerOne] = useState(false);
    const [adultsOne, setAdultsOne] = useState(1);
    const [childrenOne, setChildrenOne] = useState(0);
    const guestsRefOne = useRef(null);

    // ROUND TRIP
    const [showGuestsPickerRound, setShowGuestsPickerRound] = useState(false);
    const [adultsRound, setAdultsRound] = useState(1);
    const [childrenRound, setChildrenRound] = useState(0);
    const guestsRefRound = useRef(null);

    // MULTI CITY
    const [showGuestsPickerMulti, setShowGuestsPickerMulti] = useState(false);
    const [adultsMulti, setAdultsMulti] = useState(1);
    const [childrenMulti, setChildrenMulti] = useState(0);
    const guestsRefMulti = useRef(null);

    // Close guests dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (guestsRefOne.current && !guestsRefOne.current.contains(event.target)) {
                setShowGuestsPickerOne(false);
            }
            if (guestsRefRound.current && !guestsRefRound.current.contains(event.target)) {
                setShowGuestsPickerRound(false);
            }
            if (guestsRefMulti.current && !guestsRefMulti.current.contains(event.target)) {
                setShowGuestsPickerMulti(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const increment = (setter, value) => setter(value + 1);
    const decrement = (setter, value) => setter(value > 0 ? value - 1 : 0);

    const totalGuestsOne = adultsOne + childrenOne;
    const totalGuestsRound = adultsRound + childrenRound;
    const totalGuestsMulti = adultsMulti + childrenMulti;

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
                                            <i className="ri-flight-takeoff-line"></i>  One Way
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
                                              <i className="ri-arrow-left-right-line"></i>  Round Trip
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
                                              <i className="ri-route-line"></i>  Multi City
                                            </button>
                                        </li>
                                    </ul>

                                    <div className="tab-content" id="onewayTab">
                                        {/* One Way */}
                                        <div className="tab-pane fade show active" id="oneway" role="tabpanel">
                                            <div className="row g-4 justify-content-start">
                                                <div className="col-xl-6 col-lg-12">
                                                    <div className="destination-flex">
                                                        <DestinationDropdown value={fromAirport} onChange={setFromAirport} />
                                                        <DestinationDropdown value={toAirport} onChange={setToAirport} />
                                                        <div className="swap-icon" onClick={handleSwap} style={{ cursor: 'pointer' }}>
                                                            <i className="ri-arrow-left-right-line" />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="col-xl-4 col-lg-12">
                                                    <DatePickerSection
                                                        dateRange={dateRange}
                                                        setDateRange={setDateRange}
                                                        showDatePicker={showDatePicker}
                                                        setShowDatePicker={setShowDatePicker}
                                                    />
                                                </div>
                                                <div className="col-xl-2 col-lg-3">
                                                    <GuestsDropdown
                                                        show={showGuestsPickerOne}
                                                        setShow={setShowGuestsPickerOne}
                                                        adults={adultsOne}
                                                        setAdults={setAdultsOne}
                                                        children={childrenOne}
                                                        setChildren={setChildrenOne}
                                                        guestsRef={guestsRefOne}
                                                    />
                                                </div>
                                            </div>
                                            <div className="justify-content-start d-flex mt-3">
                                                <div className="search-btn">
                                                    <a href="#" className="btn-secondary-lg  text-center">
                                                        <i className="ri-search-line"></i>  Search Plan
                                                    </a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Round Trip */}
                                        <div className="tab-pane fade" id="Round" role="tabpanel">
                                            <div className="row g-4justify-content-start">
                                                <div className="col-xl-6 col-lg-12">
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

                                                <div className="col-xl-4 col-lg-12">
                                                    <DatePickerSection
                                                        dateRange={roundDateRange}
                                                        setDateRange={setRoundDateRange}
                                                        showDatePicker={showRoundDatePicker}
                                                        setShowDatePicker={setShowRoundDatePicker}
                                                    />
                                                </div>
                                                <div className="col-xl-2 col-lg-3">
                                                    <GuestsDropdown
                                                        show={showGuestsPickerRound}
                                                        setShow={setShowGuestsPickerRound}
                                                        adults={adultsRound}
                                                        setAdults={setAdultsRound}
                                                        children={childrenRound}
                                                        setChildren={setChildrenRound}
                                                        guestsRef={guestsRefRound}
                                                    />
                                                </div>

                                            </div>
                                            <div className=" justify-content-start d-flex mt-3">
                                                <div className="search-btn">
                                                    <a href="#" className="btn-secondary-lg  text-center">
                                                        <i className="ri-search-line"></i>  Search Plan
                                                    </a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Multi City */}
                                        <div className="tab-pane fade" id="multi" role="tabpanel">
                                            <div className="row justify-content-start mb-2">
                                                <div className="col-xl-6 col-lg-12">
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

                                                <div className="col-xl-6 col-lg-12">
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

                                            </div>

                                            <div className="row justify-content-start">
                                                <div className="col-xl-6 col-lg-12">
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
                                                <div className="col-xl-4 col-lg-12">
                                                    <DatePickerSection
                                                        dateRange={multiDateRange}
                                                        setDateRange={setMultiDateRange}
                                                        showDatePicker={showMultiDatePicker}
                                                        setShowDatePicker={setShowMultiDatePicker}
                                                    />
                                                </div>
                                                <div className="col-xl-2 col-lg-3">
                                                    <GuestsDropdown
                                                        show={showGuestsPickerMulti}
                                                        setShow={setShowGuestsPickerMulti}
                                                        adults={adultsMulti}
                                                        setAdults={setAdultsMulti}
                                                        children={childrenMulti}
                                                        setChildren={setChildrenMulti}
                                                        guestsRef={guestsRefMulti}
                                                    />
                                                </div>

                                            </div>
                                            <div className=" justify-content-center d-flex mt-3">
                                                <div className="search-btn">
                                                    <a href="#" className="btn-secondary-lg  text-center">
                                                        <i className="ri-search-line"></i>  Search Plan
                                                    </a>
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


// Component for Guests Dropdown (used in all three tabs)
const GuestsDropdown = ({
    show,
    setShow,
    adults,
    setAdults,
    children,
    setChildren,
    guestsRef
}) => {

    const [travelClass, setTravelClass] = React.useState('Economy');

    return (
        <div className="select-dropdown-section" ref={guestsRef} style={{ padding: '2px 14px' }}>
            <div
                className="choose-plan-nav position-relative user-picker-dropdown"
                onClick={(e) => {
                    e.stopPropagation();
                    setShow(true);
                }}
                style={{ cursor: 'pointer', userSelect: 'none' }}
            >
                <div>
                    <div className="custom-dropdown">
                        <h6 className="title">Traveller</h6>
                    </div>
                </div>

                {/* TEXT DESIGN */}
                <div className="user-result ">
                    <p className='mb-0 traveller-font'>
                        {adults} Adult{adults > 1 && 's'}
                        {children > 0 && `, ${children} Child${children > 1 ? 'ren' : ''}`}
                    </p>
                </div>

                <div>
                    <p className='mb-0 traveller-font'>{travelClass}</p>
                </div>

                {show && (
                    <div
                        className="user-picker dropdown-shadow"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Adults */}
                        <div className="user-category">
                            <div className="category-name">
                                <h4 className="title">Adults</h4>
                                <p className="pera">12 years and above</p>
                            </div>

                            <div className="qty-container">
                                <button
                                    className="qty-btn-minus mr-1"
                                    type="button"
                                    onClick={() => setAdults(prev => (prev > 1 ? prev - 1 : 1))}
                                >
                                    <i className="ri-subtract-fill" />
                                </button>

                                <input
                                    type="text"
                                    readOnly
                                    value={adults}
                                    className="input-qty input-rounded"
                                />

                                <button
                                    className="qty-btn-plus ml-1"
                                    type="button"
                                    onClick={() => setAdults(prev => prev + 1)}
                                >
                                    <i className="ri-add-fill" />
                                </button>
                            </div>
                        </div>

                        {/* Children */}
                        <div className="user-category">
                            <div className="category-name">
                                <h4 className="title">Children</h4>
                                <p className="pera">2-11 years</p>
                            </div>

                            <div className="qty-container">
                                <button
                                    className="qty-btn-minus mr-1"
                                    type="button"
                                    onClick={() => setChildren(prev => (prev > 0 ? prev - 1 : 0))}
                                >
                                    <i className="ri-subtract-fill" />
                                </button>

                                <input
                                    type="text"
                                    readOnly
                                    value={children}
                                    className="input-qty input-rounded"
                                />

                                <button
                                    className="qty-btn-plus ml-1"
                                    type="button"
                                    onClick={() => setChildren(prev => prev + 1)}
                                >
                                    <i className="ri-add-fill" />
                                </button>
                            </div>
                        </div>


                        {/* Travel Class */}
                        <div className="">
                            {/* Title BELOW */}
                            <div className="category-name" style={{ marginTop: '8px' }}>
                                <h6 className="title">Travel Class</h6>
                                <p className="pera">Select your cabin class</p>
                            </div>

                            {/* Tabs FIRST */}
                            <div className="travel-class-tabs">
                                {['Economy', 'Premium Economy', 'Business', 'First Class'].map((cls) => (
                                    <button
                                        key={cls}
                                        type="button"
                                        onClick={() => setTravelClass(cls)}
                                        className={`class-tab-btn ${travelClass === cls ? 'active' : ''}`}
                                    >
                                        {cls}
                                    </button>
                                ))}
                            </div>

                        </div>

                        {/* Done Button */}
                        <div className="btn-section mt-4">
                            <button
                                type="button"
                                className="done-btn"
                                onClick={() => setShow(false)}
                            >
                                Done
                            </button>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};


export default FlightSearch;
