import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addPlayer, createMatch } from "../redux/actions/matchActions";

const sports = [
    "Football",
    "Cricket",
    "Badminton",
    "Basketball",
    "Volleyball",
];

export default function CreateMatch() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [sport, setSport] = useState("Football");
    const [date, setDate] = useState("");

    const [totalCost, setTotalCost] = useState<number | "">("");

    const [teamA, setTeamA] = useState<string[]>([]);
    const [teamB, setTeamB] = useState<string[]>([]);

    const [teamAInput, setTeamAInput] = useState("");
    const [teamBInput, setTeamBInput] = useState("");

    const [editing, setEditing] = useState<{
        team: "A" | "B";
        index: number;
    } | null>(null);

    // Add Player
    const addPlayerToTeam = (team: "A" | "B") => {
        if (team === "A") {
            if (!teamAInput.trim()) return;
            setTeamA([...teamA, teamAInput.trim()]);
            setTeamAInput("");
        } else {
            if (!teamBInput.trim()) return;
            setTeamB([...teamB, teamBInput.trim()]);
            setTeamBInput("");
        }
    };

    // Delete Player
    const deletePlayer = (team: "A" | "B", index: number) => {
        if (team === "A") {
            setTeamA(teamA.filter((_, i) => i !== index));
        } else {
            setTeamB(teamB.filter((_, i) => i !== index));
        }
    };

    // Edit Player
    const editPlayer = (
        team: "A" | "B",
        index: number,
        value: string
    ) => {
        if (team === "A") {
            const updated = [...teamA];
            updated[index] = value;
            setTeamA(updated);
        } else {
            const updated = [...teamB];
            updated[index] = value;
            setTeamB(updated);
        }
    };

    const handleCreate = () => {
        const allPlayers = [...teamA, ...teamB];

        if (
            !sport ||
            !date ||
            !totalCost ||
            allPlayers.length === 0
        ) {
            alert("Please fill all fields");
            return;
        }

        const id = Date.now().toString();

        const perHead = Number(totalCost) / allPlayers.length;

        dispatch(
            createMatch({
                id,
                sport,
                totalCost,
                perHead,
                date,
                teamA,
                teamB,
            })
        );

        allPlayers.forEach((name) => {
            dispatch(
                addPlayer({
                    id: Date.now().toString() + name,
                    matchId: id,
                    name,
                    paid: false,
                })
            );
        });

        navigate("/");
    };

    const TeamInput = ({
        title,
        team,
        input,
        setInput,
        add,
        teamKey,
    }: any) => (
        <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg">{title}</h2>

                <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded-full border border-green-500/20">
                    {team.length} Players
                </span>
            </div>

            {/* Input */}
            <div className="flex flex-col sm:flex-row gap-2">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) =>
                        e.key === "Enter" && add()
                    }
                    placeholder="Enter player name"
                    className="flex-1 bg-gray-950 border border-gray-700 focus:border-green-500 outline-none rounded-xl px-4 py-3 text-sm"
                />

                <button
                    onClick={add}
                    className="bg-green-500 hover:bg-green-400 active:scale-95 transition text-black font-semibold px-5 py-3 rounded-xl"
                >
                    Add
                </button>
            </div>

            {/* Players */}
            <div className="mt-4 flex flex-wrap gap-2">
                {team.map((player: string, index: number) => (
                    <div
                        key={index}
                        className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 flex items-center gap-2"
                    >
                        {editing?.team === teamKey &&
                            editing?.index === index ? (
                            <input
                                autoFocus
                                value={player}
                                onChange={(e) =>
                                    editPlayer(
                                        teamKey,
                                        index,
                                        e.target.value
                                    )
                                }
                                onBlur={() => setEditing(null)}
                                className="bg-transparent outline-none text-sm w-24"
                            />
                        ) : (
                            <span className="text-sm">
                                {player}
                            </span>
                        )}

                        <button
                            onClick={() =>
                                setEditing({
                                    team: teamKey,
                                    index,
                                })
                            }
                            className="text-xs text-blue-400 hover:text-blue-300"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() =>
                                deletePlayer(teamKey, index)
                            }
                            className="text-xs text-red-400 hover:text-red-300"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-950 to-black text-white px-4 py-5 sm:px-6 lg:px-10 pb-20">

            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">
                    ⚽ Create Match
                </h1>

                <p className="text-gray-400 mt-1 text-sm">
                    Organize teams and split turf costs easily
                </p>
            </div>

            {/* Form */}
            <div className="space-y-5 max-w-4xl mx-auto">

                {/* Sport + Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* Sport */}
                    <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
                        <label className="block text-sm text-gray-400 mb-2">
                            Sport
                        </label>

                        <select
                            value={sport}
                            onChange={(e) =>
                                setSport(e.target.value)
                            }
                            className="w-full bg-gray-950 border border-gray-700 focus:border-green-500 outline-none rounded-xl px-4 py-3"
                        >
                            {sports.map((s) => (
                                <option
                                    key={s}
                                    value={s}
                                    className="bg-black"
                                >
                                    {s}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Date */}
                    <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
                        <label className="block text-sm text-gray-400 mb-2">
                            Match Date
                        </label>

                        <input
                            type="date"
                            value={date}
                            onChange={(e) =>
                                setDate(e.target.value)
                            }
                            className="w-full bg-gray-950 border border-gray-700 focus:border-green-500 outline-none rounded-xl px-4 py-3"
                        />
                    </div>
                </div>

                {/* Cost */}
                <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
                    <label className="block text-sm text-gray-400 mb-2">
                        Total Turf Cost
                    </label>

                    <input
                        type="number"
                        value={totalCost}
                        onChange={(e) =>
                            setTotalCost(Number(e.target.value))
                        }
                        placeholder="Enter total amount"
                        className="w-full bg-gray-950 border border-gray-700 focus:border-green-500 outline-none rounded-xl px-4 py-3"
                    />
                </div>

                {/* Teams */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    <TeamInput
                        title="🟢 Team A"
                        team={teamA}
                        input={teamAInput}
                        setInput={setTeamAInput}
                        add={() => addPlayerToTeam("A")}
                        teamKey="A"
                    />

                    <TeamInput
                        title="🔵 Team B"
                        team={teamB}
                        input={teamBInput}
                        setInput={setTeamBInput}
                        add={() => addPlayerToTeam("B")}
                        teamKey="B"
                    />
                </div>

                {/* Summary */}
                <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">
                                Total Players
                            </p>

                            <h2 className="text-2xl font-bold mt-1">
                                {teamA.length + teamB.length}
                            </h2>
                        </div>

                        <div className="text-right">
                            <p className="text-sm text-gray-400">
                                Per Player
                            </p>

                            <h2 className="text-2xl font-bold text-green-400 mt-1">
                                ₹
                                {teamA.length + teamB.length > 0
                                    ? Math.round(
                                        Number(totalCost) /
                                        (
                                            teamA.length +
                                            teamB.length
                                        )
                                    )
                                    : 0}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Create Button */}
                <button
                    onClick={handleCreate}
                    className="w-full bg-green-500 hover:bg-green-400 active:scale-[0.99] transition text-black font-bold py-4 rounded-2xl shadow-lg"
                >
                    Create Match
                </button>
            </div>
        </div>
    );
}