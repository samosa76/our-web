import { Route, Router, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Profile from "./Pages/Profile/Profile";
import Search from "./Pages/Search/Search";
import Post from "./Pages/Post/Post";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Profile" element={<Profile />}/>
        <Route path="/Search" element={<Search />}/>
        <Route path="/Post" element={<Post />}/>
      </Routes>
    </div>
  );
}

export default App;
