import { Route, Routes } from "react-router";
import "./App.css";
import Demopage from "./component/Pages/Demopage";
import Home from "./component/Pages/Home";

function App() {
  return (
    <>
      <Routes>
        {/* <Route path="/" element={}> */}
          <Route index element={<Home />} />
          <Route path="demopage" element={<Demopage/>} />
        {/* </Route> */}
       </Routes> 
    </>
  );
}

export default App;
