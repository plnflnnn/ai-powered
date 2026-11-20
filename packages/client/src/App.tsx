import { useState, useEffect } from 'react';
import './App.css';

function App() {
   const [message, setMessage] = useState<string>('');
   useEffect(() => {
      fetch('/api/hello')
         .then((res) => res.json())
         .then((data) => setMessage(data.message));
   });
   return (
      <div>
         <h1 className="text-2xl font-bold text-center">{message}</h1>
      </div>
   );
}

export default App;
