import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { NotFound } from './pages/NotFound';
import { ProjectPage } from './pages/ProjectPage';
import { Documents } from "./pages/Documents";
import { Contacts } from "./pages/Contacts";
import "./styles/main.css";
import './styles/reset.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/Portfolio/" element={<Home />} />
          <Route path="/Portfolio/projects" element={<Projects />} />
          <Route path="/Portfolio/project/:id" element={<ProjectPage />} />
          <Route path="/Portfolio/contacts" element={<Contacts />} />
          <Route path="/Portfolio/documents" element={<Documents />} />
          <Route path="/Portfolio/*" element={<NotFound />} />
        </Routes>
        
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;