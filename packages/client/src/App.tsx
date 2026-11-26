import { Route, Routes } from 'react-router';
import './App.css';
import ChatBot from './components/chat/ChatBot';
import ReviewsPage from './pages/ReviewsPage';

function App() {
   return (
      <div className='p-3 h-screen'>
         <Routes>
            <Route path='/' element={<ChatBot />} />
            <Route
               path='/products/:productId/reviews'
               element={<ReviewsPage />}
            />
         </Routes>
      </div>
   );
}

export default App;
