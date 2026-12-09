const config = {
  backendUrl: process.env.REACT_APP_BACKEND_URL === undefined
    ? 'http://localhost:3060'
    : process.env.REACT_APP_BACKEND_URL,
};
export {config as urlConfig}
