import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import MandatoryDisclosure from './pages/MandatoryDisclosure';
import StaffList from './pages/StaffList';
import TeacherProfile from './pages/TeacherProfile';
import AboutUs from './pages/AboutUs';
import PrincipalDesk from './pages/PrincipalDesk';
import ContactUs from './pages/ContactUs';
import TCRecords from './pages/TCRecords';
import Gallery from './pages/Gallery';
import Admission from './pages/Admission';
import StudentLife from './pages/StudentLife';
import SmoothScroll from './components/SmoothScroll';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <SmoothScroll>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="principal-desk" element={<PrincipalDesk />} />
            <Route path="contact-us" element={<ContactUs />} />
            <Route path="mandatory-disclosure" element={<MandatoryDisclosure />} />
            <Route path="student-life" element={<StudentLife />} />
            <Route path="tc-records" element={<TCRecords />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="admission" element={<Admission />} />
            <Route path="staff/:category" element={<StaffList />} />
            <Route path="teacher/:id" element={<TeacherProfile />} />
          </Route>
        </Routes>
      </SmoothScroll>
    </Router>
  );
}

export default App;
