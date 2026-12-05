import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Register from "./pages/Register";
import CodeEditor from "./pages/CodeEditor";
import ProtectedRouter from "./middleWare/ProtectedRouter";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Flagship Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* Room creation & joining routes */}
        <Route path="/room" element={<Register />} />
        <Route path="/editor" element={<Register />} />
        <Route path="/join" element={<Register />} />

        {/* Direct 6-digit room invite links & redirects from protected editor */}
        <Route path="/:roomId" element={<Register />} />

        {/* Protected live collaborative workspace */}
        <Route
          path="/code/:roomId"
          element={
            <ProtectedRouter>
              <CodeEditor />
            </ProtectedRouter>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
