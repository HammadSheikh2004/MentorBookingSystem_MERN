import { BrowserRouter } from "react-router-dom";
import MentorContextAPI from "./context/MentorContext.tsx";
import AppRoutes from "./components/AppRoutes.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <MentorContextAPI>
        <AppRoutes />
      </MentorContextAPI>
    </BrowserRouter>
  );
}
