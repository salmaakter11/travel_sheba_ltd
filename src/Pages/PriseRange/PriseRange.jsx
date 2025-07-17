import React, { useState } from "react";


const PriseRange = () => {
  const minLimit = 4000;
  const maxLimit = 50000;

  const [minValue, setMinValue] = useState(4000);
  const [maxValue, setMaxValue] = useState(30000);

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxValue - 1);
    setMinValue(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minValue + 1);
    setMaxValue(value);
  };

  const formatPrice = (num) => "৳" + num.toLocaleString("en-IN");

  const minPercent = ((minValue - minLimit) / (maxLimit - minLimit)) * 100;
  const maxPercent = ((maxValue - minLimit) / (maxLimit - minLimit)) * 100;

  return (
    <div className="price-container">
      <div className="price-slider-wrapper">
        <div className="price-track-bg" />
        <div
          className="price-track-highlight"
          style={{ left: `${minPercent}%`, width: `${maxPercent - minPercent}%` }}
        />

        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          value={minValue}
          onChange={handleMinChange}
          step={100}
          aria-label="Minimum price slider"
          className="price-range-input"
        />
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          value={maxValue}
          onChange={handleMaxChange}
          step={100}
          aria-label="Maximum price slider"
          className="price-range-input max"
        />
      </div>

      <div className="price-controls">
        <div className="price-display-text">
          Price: {formatPrice(minValue)} - {formatPrice(maxValue)}
        </div>
        <button
          className="price-apply-button"
          onClick={() => alert(`Applied price range: ${minValue} - ${maxValue}`)}
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default PriseRange;
