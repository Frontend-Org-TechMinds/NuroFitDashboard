import AnnouncementBar from "src/components/front-pages/layout/AnnouncementBar";
import { Footer } from "src/components/front-pages/layout/Footer";
import FrontHeader from "src/components/front-pages/layout/Header";
import { Outlet } from "react-router";
import ScrollToTop from "src/components/shared/ScrollToTop";

const FrontendLayout = () => (
    <>
        <div className="frontend-page bg-white dark:bg-dark">
            <AnnouncementBar />
            <FrontHeader />
            <ScrollToTop>
                <Outlet />
            </ScrollToTop>
            <Footer />
        </div>
    </>
);

export default FrontendLayout;
