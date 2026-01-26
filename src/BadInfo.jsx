import { Link } from "react-router";

export default function BadInfo() {
    return (
        <>
            <p>This info is really bad.</p>
            <Link to="/">Click here to go back</Link>
        </>
    )
}