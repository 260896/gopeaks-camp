'use client';

import { Outlet, createBrowserRouter } from 'react-router';

import TrainingCampHub from './pages/camp/TrainingCampHub';
import Destinations from './pages/camp/Destinations';
import DestinationDetail from './pages/camp/DestinationDetail';
import UpcomingCamps from './pages/camp/UpcomingCamps';
import CampDetail from './pages/camp/CampDetail';
import CampCoaches from './pages/camp/CampCoaches';
import CampCoachDetail from './pages/camp/CampCoachDetail';
import Stories from './pages/camp/Stories';
import TravelStay from './pages/camp/TravelStay';
import CampFAQ from './pages/camp/CampFAQ';
import Apply from './pages/camp/Apply';
import StoryDetail from './pages/camp/StoryDetail';
import Contact from './pages/camp/Contact';
import CampRouteError from './pages/camp/CampRouteError';
import { ScrollToTop } from './components/ScrollToTop';

const errorElement = <CampRouteError />;

function RouteFrame() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <RouteFrame />,
    errorElement,
    children: [
      {
        path: '/',
        element: <TrainingCampHub />,
      },
      {
        path: '/destinations',
        element: <Destinations />,
      },
      {
        path: '/destinations/:id',
        element: <DestinationDetail />,
      },
      {
        path: '/camps',
        element: <UpcomingCamps />,
      },
      {
        path: '/camps/:id',
        element: <CampDetail />,
      },
      {
        path: '/coaches',
        element: <CampCoaches />,
      },
      {
        path: '/coaches/:id',
        element: <CampCoachDetail />,
      },
      {
        path: '/stories',
        element: <Stories />,
      },
      {
        path: '/stories/:id',
        element: <StoryDetail />,
      },
      {
        path: '/travel',
        element: <TravelStay />,
      },
      {
        path: '/faq',
        element: <CampFAQ />,
      },
      {
        path: '/apply',
        element: <Apply />,
      },
      {
        path: '/lien-he',
        element: <Contact />,
      },
      {
        path: '*',
        element: <CampRouteError />,
      },
    ],
  },
]);
