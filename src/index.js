import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.scss';
import App from './App';
import Stays from './components/Stays/Stays';
import SponsorshipPitch from './components/SponsorshipPitch/SponsorshipPitch';
import BackThisPitch from './components/BackThisPitch/BackThisPitch';
import SurfriderPitch from './components/SurfriderPitch/SurfriderPitch';
import OuterknownPitch from './components/OuterknownPitch/OuterknownPitch';
import PatagoniaPitch from './components/PatagoniaPitch/PatagoniaPitch';
import SunBumPitch from './components/SunBumPitch/SunBumPitch';
import ZealOpticsPitch from './components/ZealOpticsPitch/ZealOpticsPitch';
import reportWebVitals from './reportWebVitals';

const siteVariant = process.env.REACT_APP_SITE_VARIANT || 'portfolio';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {siteVariant === 'defenders' ? (
          <Route path="/" element={<BackThisPitch />} />
        ) : (
          <>
            <Route path="/" element={<App />} />
            <Route path="/stays" element={<Stays />} />
            <Route path="/sponsorship" element={<SponsorshipPitch />} />
            <Route path="/sponsorship/surfrider-foundation" element={<SurfriderPitch />} />
            <Route path="/sponsorship/outerknown" element={<OuterknownPitch />} />
            <Route path="/sponsorship/patagonia" element={<PatagoniaPitch />} />
            <Route path="/sponsorship/sun-bum" element={<SunBumPitch />} />
            <Route path="/sponsorship/zeal-optics" element={<ZealOpticsPitch />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
