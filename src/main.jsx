import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import { RiLinksFill } from 'react-icons/ri'
import App from './App.jsx'
import HomePages from './Pages/HomePages.jsx';
import NetworkPages from './Pages/NetworkPages.jsx';
import JobPages from './Pages/JobPages.jsx';
import InboxPages from './Pages/InboxPages.jsx';
import NoficationPages from './Pages/NoficationPages.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    loader: async () => {
       fetch()
    },
    element: <h1 className='text-4xl font-extrabold flex justify-center items-center h-screen gap-x-2'><RiLinksFill></RiLinksFill>JobLinker</h1>,
  },
  {
    path:'/',
    element:<App/>,
    children: [
      { index: true, Component: HomePages, loader : async () => {
        const res = await fetch('job.json')
        const Alldata = await res.json()
        return {Alldata}

      } },
      { path: "network", Component: NetworkPages },
      {path: 'job', Component:JobPages},
      { path: "inbox", Component: InboxPages },
      {path: 'notification', Component: NoficationPages},
      
      
    ],
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
