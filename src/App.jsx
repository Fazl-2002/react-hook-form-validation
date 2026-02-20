import { HashRouter, Routes, Route } from 'react-router-dom';
import RegisterForm from './components/RegisterForm';
import './App.css';

function App() {
  return (
    <HashRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<RegisterForm />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;