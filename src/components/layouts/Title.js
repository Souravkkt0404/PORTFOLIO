import React from 'react'

const Title = ({title, des}) => {
  return (
    <div className="flex flex-col gap-4 font-titleFont mb-14">
      <h3 className="eyebrow">
       {title}
      </h3>
      <h2 className="section-heading">{des}</h2>
    </div>
  );
}

export default Title