import App from './App.jsx';
import Profile from './Profile.jsx';
import ErrorPage from './ErrorPage.jsx';
import Info from './Info.jsx';
import GreatInfo from './GreatInfo.jsx';
import BadInfo from './BadInfo.jsx';
import DefaultProfile from './DefaultProfile.jsx';

const routes = [
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
    },
    {
        path: "profile/:name",
        element: <Profile />,
    },
    {
        path: "info/:InfoType",
        element: <Info />,
        children: [
            { path: "good", element: <GreatInfo /> },
            { path: "bad", element: <BadInfo /> },
            { index: true, element: <DefaultProfile /> },
        ],
    },
];

export default routes;