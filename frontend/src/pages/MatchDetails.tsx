import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { markPaid } from "../redux/actions/matchActions";

export default function MatchDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const match = useSelector((state: any) =>
        state.matchState.matches.find((m: any) => m.id === id)
    );

    const players = useSelector((state: any) =>
        state.matchState.players.filter((p: any) => p.matchId === id)
    );

    if (!match) return <div>Match not found</div>;

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold">{match.sport}</h1>

            <p>Total: ₹{match.totalCost}</p>
            <p>Per Head: ₹{match.perHead}</p>

            <h2 className="mt-4 font-bold">Players</h2>

            {players.map((p: any) => (
                <div key={p.id} className="border p-2 mt-2 flex justify-between">
                    <span>
                        {p.name} {p.paid ? "✅ Paid" : "❌ Not Paid"}
                    </span>

                    {!p.paid && (
                        <button
                            onClick={() =>
                                dispatch(
                                    markPaid({
                                        playerId: p.id,
                                        method: "UPI",
                                    })
                                )
                            }
                        >
                            Mark Paid
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}