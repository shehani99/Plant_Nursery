import React from 'react';

type Props = { children: React.ReactNode };

const Banner: React.FC<Props> = ({ children }) => {
  return (
    <section className="p-4 mb-4 rounded-3 bg-light border">
      <div className="container">
        <div className="py-2">{children}</div>
      </div>
    </section>
  );
};

export default Banner;
