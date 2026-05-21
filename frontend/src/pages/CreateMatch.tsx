import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addPlayer, createMatch } from "../redux/actions/matchActions";

export default function CreateMatch() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [sport, setSport] = useState("");
    const [totalCost, setTotalCost] = useState(0);
    const [players, setPlayers] = useState("");

    const handleCreate = () => {
        const id = Date.now().toString();
        const playerList = players.split(",");

        const perHead = totalCost / playerList.length;

        dispatch(
            createMatch({
                id,
                sport,
                totalCost,
                perHead,
            })
        );

        playerList.forEach((name) => {
            dispatch(
                addPlayer({
                    id: Date.now().toString() + name,
                    matchId: id,
                    name: name.trim(),
                    paid: false,
                })
            );
        });

        navigate("/");
    };

    return (
        <div className="p-4 space-y-3">
            <input
                placeholder="Sport"
                onChange={(e) => setSport(e.target.value)}
                className="border p-2"
            />

            <input
                placeholder="Total Cost"
                type="number"
                onChange={(e) => setTotalCost(Number(e.target.value))}
                className="border p-2"
            />

            <input
                placeholder="Players (comma separated)"
                onChange={(e) => setPlayers(e.target.value)}
                className="border p-2 w-full"
            />

            <button onClick={handleCreate} className="bg-black text-white p-2">
                Create Match
            </button>
        </div>
    );
}