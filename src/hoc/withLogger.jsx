import React, { useEffect } from 'react';

// Higher Order Component: logs each time a page is opened.
const withLogger = (WrappedComponent, name) => {
  const Logged = (props) => {
    useEffect(() => { console.log(`Page viewed: ${name}`); }, []);
    return <WrappedComponent {...props} />;
  };
  Logged.displayName = `withLogger(${name})`;
  return Logged;
};

export default withLogger;
