import './App.css';
import { Route, Routes } from 'react-router-dom';
import Form from './componets/Form';
import './output.css';
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div>
        <Routes>
          <Route path='/' element={<Form />}/>
        </Routes>
    </div>
  );
}

export default App;
