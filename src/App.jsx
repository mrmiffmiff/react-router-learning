import { Link } from 'react-router';
import './App.css';

function App() {

  return (
    <div>
      <h1>Hello from the main page of the app!</h1>
      <p>Here are some examples of links to other pages</p>
      <nav>
        <ul>
          <li>
            <Link to="profile">Default/Error Profile page</Link>
          </li>
          <li>
            <Link to="profile/popeye">Popeye Profile page</Link>
          </li>
          <li>
            <Link to="profile/spinach">Spinach Profile page</Link>
          </li>
          <li>
            <Link to="info/good/good">Some good info here</Link>
          </li>
          <li>
            <Link to="info/bad/bad">Some bad info here</Link>
          </li>
          <li>
            <Link to="info/uwut">Some non-info here</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default App
