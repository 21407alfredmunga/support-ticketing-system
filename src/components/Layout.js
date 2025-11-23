import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-900">
      {children}
    </div>
  );
};

export default Layout;
