
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LearnCourse from "./Screen/LearnCourse/LearnCourse";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Signup from "./Screen/Signup/Signup";
import Home from "./Screen/Home/Home";
import Courses from "./Screen/Courses/Courses";
import CourseDetails from "./Screen/CourseDetails/CourseDetails";
import Enrollment from "./Screen/Enrollment/Enrollment";
import Login from "./Screen/Login/Login";
import Dashboard from "./Screen/Dashboard/Dashboard";
import MyCourses from "./Screen/MyCourses/MyCourses";
import Certificate from "./Screen/Certificate/Certificate";
import About from "./Screen/About/About";
import Contact from "./Screen/Contact/Contact";
import NotFound from "./Screen/NotFound/NotFound";
import Payment from "./Screen/Payment/Payment";
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/payment/:id" element={<Payment />} />
        <Route path="/enroll/:id" element={<Enrollment />} />
        <Route path="/learn/:id" element={<LearnCourse />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/certificate/:id" element={<Certificate />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
