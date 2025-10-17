import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import CompleteProfile from "./pages/CompleteProfile";
import UserProfile from "./pages/UserProfile";
import Store from "./pages/Store";
import StoreDashboard from "./pages/StoreDashboard";
import Search from "./pages/Search";
import CompleteStoreProfileEdit from "./pages/CompleteStoreProfileEdit";
// import EditProductForm from "./pages/EditProductForm";  
import EditProductForm from "./pages/EditProductForm";
import Navbar from "./pages/Navbar";
import HowItWorks from "./pages/HowItWorks";
import Features from "./pages/Features";
import BestProduct from "./pages/BestProduct";
import PopularCategories from "./pages/PopularCategories";
import NearbyStores from "./pages/NearbyStores";
import Footer from "./pages/Footer";

import About from "./NavPages/About";
import Contact from "./NavPages/Contact";
import Services from "./NavPages/Services";
// import EventSection from "./pages/EventSection";
import EventSection from "./pages/Eventsection";
import TicketSection from "./pages/TicketSection";
import StockSnapLoginPage from "./pages/StockSnapLoginPage";
import Shoplogin from "./pages/Shoplogin";


// import Services from "./NavPages/Services";


function App() {
  return (
  
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={
         <> 
         <LoginPage />
         <EventSection/>
         <TicketSection/>
          {/* <BestProduct/> */}
      <HowItWorks/>
      <Features/>
      {/* <NearbyStores/> */}
     {/* <PopularCategories/> */}
     {/* <Footer/> */}
         </>
          } />
        <Route path="/complete-profile" element={<CompleteProfile />} />
        <Route path="/user" element={<UserProfile />} />
        <Route path="/store" element={<StoreDashboard />} />
        <Route path="/search" element={<Search />} />
        <Route path="/profile-edit" element={<CompleteStoreProfileEdit />} />
<Route path="/products/edit/:id" element={<EditProductForm />} />

<Route path="/userlogin" element={<StockSnapLoginPage/>}/>
<Route path="/shoplogin" element={<Shoplogin/>}/>

        <Route path="/about" element={
        <>  <About />
        </>
          } />
                <Route path="/services" element={ <>  <Services />
        </>
          } />
                        <Route path="/contact" element={ <>  <Contact /> 
        </>
          } />

      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
