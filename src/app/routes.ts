import { createBrowserRouter } from "react-router";
import RootLayout from "./components/RootLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import ModelManagement from "./pages/ModelManagement";
import Podcast from "./pages/Podcast";
import Academy from "./pages/Academy";
import Production from "./pages/Production";
import Contact from "./pages/Contact";
import TalentSubmission from "./pages/TalentSubmission";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "portfolio", Component: Portfolio },
      { path: "42-model-management", Component: ModelManagement },
      { path: "podcast", Component: Podcast },
      { path: "academy", Component: Academy },
      { path: "production", Component: Production },
      { path: "contact", Component: Contact },
      { path: "talent-submission", Component: TalentSubmission },
    ],
  },
]);
