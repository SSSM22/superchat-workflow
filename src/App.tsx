import Flow from "./pages/flow/Flow";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import axios from "axios";
import { useRecoilState } from "recoil";
import { workflowState,theme } from "./recoil/atoms";

function App() {
  const [workflows, setWorkflows] = useRecoilState(workflowState);
  useEffect(() => {
    const result = axios.get("http://localhost:3001/api/v1/workflows");
    result.then((response) => {
      setWorkflows(response.data.data);
    });
  }, []);
  const [mode,setMode]=useRecoilState(theme);
  const toggleMode=()=>{
    if(mode==='light'){
      setMode('dark')
      console.log(mode)
      document.body.style.backgroundColor='black'
      document.body.style.color='white'
    }
    else{
      setMode('light')
      console.log(mode)
      document.body.style.backgroundColor='white '
      document.body.style.color='black'
    }
  }
  return (
    <BrowserRouter>
      <Navbar toggleMode={toggleMode}  />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workflow">
          <Route index path="/workflow/:id" element={<Flow />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
