
import './App.css';
import Home from './pages/Home';
import Jobsite from './pages/Jobsite';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobsite" element={<Jobsite />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;