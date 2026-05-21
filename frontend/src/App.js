
import { Route, Routes} from 'react-router-dom';
import './App.css';
import User from './components/getUser/User';
import Add from './components/addUSer/Add';
import Update from './components/updateUser/Update';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<User/>} />
        <Route path="/add" element={<Add/>} />
        <Route path="/update/:id" element={<Update/>} />
      </Routes>
    </div>
  );
}

export default App;
