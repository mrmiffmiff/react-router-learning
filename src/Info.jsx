import { Outlet, useParams } from "react-router";

export default function Info() {
    const { InfoType } = useParams()

    return (
        <div>
            <h1>Information</h1>
            <p>This is a pretty standard info page.</p>
            <hr />
            <h2>Showing info on: {InfoType}</h2>
            <Outlet />
        </div>
    )
}