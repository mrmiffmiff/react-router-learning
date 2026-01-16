import { useParams } from "react-router";
import DefaultProfile from "./DefaultProfile.jsx";
import Spinach from "./Spinach.jsx";
import Popeye from "./Popeye.jsx";

const Profile = () => {
    const { name } = useParams();

    function profileDetermination(profileString) {
        if (profileString === "popeye")
            return <Popeye />
        else if (profileString === "spinach")
            return <Spinach />
        else
            return <DefaultProfile />
    }

    return (
        <div>
            <h1>Hello from profile page!</h1>
            <p>So, how are you?</p>
            <hr />
            <h2>The profile visited is here:</h2>
            {profileDetermination(name)}
        </div>
    );
};

export default Profile;
