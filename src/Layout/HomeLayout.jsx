import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "../Component/Header";
import LatestNews from "../Component/LatestNews";
import Navbar from "../Component/Navbar";
import LeftAside from "../Component/HomeLayout/LeftAside";
import RightAside from "../Component/HomeLayout/RightAside";
import ScrollToTop from "../Component/ScrollToTop";
import Loading from "../Component/HomeLayout/Pages/Loading";


const HomeLayout = () => {
  const {state} = useNavigation();
  return (
    <div>
         <ScrollToTop/>
      <header className="my-7">
        <Header />
      </header>
      
      <section>
        <LatestNews/>
      </section>

     <nav>
         <Navbar/>
     </nav>

      <main className="max-w-[1200px] mx-auto my-3 grid grid-cols-12 gap-5">

        <aside className="col-span-3 sticky top-2 h-fit">
            <LeftAside/>
        </aside>

        <section className="col-span-6">
         
         {
          state == "loading" ? <Loading/> :  <Outlet />
         }
         
         
        </section>

       <aside className="col-span-3 sticky top-0 h-fit">
         <RightAside/>
       </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
