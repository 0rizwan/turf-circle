import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedMatch } from "../redux/actions/matchActions";

export default function Dashboard() {
    const matches = useSelector((state: any) => state.matchState.matches);
    console.log(useSelector(state => state));
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const openMatch = (id: string) => {
        dispatch(setSelectedMatch(id));
        navigate(`/match/${id}`);
    };

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold">Matches</h1>

            <a href="/create" className="text-blue-500">
                + Create Match
            </a>

            <div className="mt-4 space-y-3">
                {matches.map((m: any) => (
                    <div
                        key={m.id}
                        className="p-3 border rounded cursor-pointer"
                        onClick={() => openMatch(m.id)}
                    >
                        <h2>{m.sport}</h2>
                        <p>₹{m.totalCost} total</p>
                        <p>₹{m.perHead} per player</p>
                    </div>
                ))}
            </div>
        </div>
    );
}