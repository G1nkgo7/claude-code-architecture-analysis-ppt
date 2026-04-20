import React from 'react';

const TitleArea = ({ title, subtitle }) => {
  return (
    <div className="title-area">
      <h1>{title}</h1>
      {subtitle && <h2>{subtitle}</h2>}
    </div>
  );
};

export default TitleArea;