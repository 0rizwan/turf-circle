import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { markPaid } from "../redux/actions/matchActions";

export default function MatchDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const [activeTeam, setActiveTeam] = useState<"A" | "B">("A");

    const match = useSelector((state: any) =>
        state.matchState.matches.find((m: any) => m.id === id)
    );

    const players = useSelector((state: any) =>
        state.matchState.players.filter((p: any) => p.matchId === id)
    );

    const [playerState, setPlayerState] = useState<any>({});

    if (!match)
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                Match not found
            </div>
        );

    // Team Split
    const teamAPlayers = players.filter((p: any) =>
        match.teamA?.includes(p.name)
    );

    const teamBPlayers = players.filter((p: any) =>
        match.teamB?.includes(p.name)
    );

    // Stats
    const paidPlayers = players.filter((p: any) => p.paid);

    const totalPaid = paidPlayers.length * match.perHead;

    const remainingAmount = match.totalCost - totalPaid;

    const upiCount = paidPlayers.filter(
        (p: any) => p.method === "UPI"
    ).length;

    const cashCount = paidPlayers.filter(
        (p: any) => p.method === "Cash"
    ).length;

    // Payment Update
    const updatePayment = (
        player: any,
        method: "UPI" | "Cash"
    ) => {
        dispatch(
            markPaid({
                playerId: player.id,
                method,
                comment:
                    playerState[player.id]?.comment || "",
            })
        );
    };

    const TeamSection = ({
        title,
        playersList,
        team,
    }: any) => (
        <div
            className={`rounded-2xl border transition overflow-hidden ${activeTeam === team
                    ? "border-green-500/30 bg-gray-900/80"
                    : "border-gray-800 bg-gray-900/50"
                }`}
        >
            {/* Header */}
            <button
                onClick={() => setActiveTeam(team)}
                className="w-full px-4 py-4 flex items-center justify-between"
            >
                <div>
                    <h2 className="text-lg font-semibold">
                        {title}
                    </h2>

                    <p className="text-xs text-gray-400 mt-1">
                        {playersList.length} Players
                    </p>
                </div>

                <div className="text-sm text-gray-400">
                    {activeTeam === team ? "−" : "+"}
                </div>
            </button>

            {/* Players */}
            {activeTeam === team && (
                <div className="px-4 pb-4 space-y-3">
                    {playersList.map((p: any) => (
                        <div
                            key={p.id}
                            className="bg-gray-950 border border-gray-800 rounded-2xl p-4"
                        >
                            {/* Top */}
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-medium text-base">
                                        {p.name}
                                    </h3>

                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {p.paid ? (
                                            <>
                                                <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                                                    ✅ Paid
                                                </span>

                                                <span className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                                    {p.method}
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-xs px-2 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                                                ❌ Pending
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-xs text-gray-500">
                                        Amount
                                    </p>

                                    <p className="font-bold text-green-400">
                                        ₹{match.perHead}
                                    </p>
                                </div>
                            </div>

                            {/* Comment */}
                            <div className="mt-4">
                                <label className="text-xs text-gray-400">
                                    Comment
                                </label>

                                <textarea
                                    placeholder="Add note..."
                                    value={
                                        playerState[p.id]
                                            ?.comment || ""
                                    }
                                    onChange={(e) =>
                                        setPlayerState({
                                            ...playerState,
                                            [p.id]: {
                                                ...playerState[
                                                p.id
                                                ],
                                                comment:
                                                    e.target.value,
                                            },
                                        })
                                    }
                                    className="mt-1 w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-green-500 resize-none"
                                />
                            </div>

                            {/* Payment Method */}
                            <div className="mt-4 flex flex-col sm:flex-row gap-2">
                                <button
                                    onClick={() =>
                                        updatePayment(
                                            p,
                                            "UPI"
                                        )
                                    }
                                    className={`flex-1 rounded-xl py-2 font-medium transition ${p.method === "UPI"
                                            ? "bg-green-500 text-black"
                                            : "bg-gray-800 hover:bg-gray-700"
                                        }`}
                                >
                                    UPI
                                </button>

                                <button
                                    onClick={() =>
                                        updatePayment(
                                            p,
                                            "Cash"
                                        )
                                    }
                                    className={`flex-1 rounded-xl py-2 font-medium transition ${p.method === "Cash"
                                            ? "bg-yellow-500 text-black"
                                            : "bg-gray-800 hover:bg-gray-700"
                                        }`}
                                >
                                    Cash
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-950 to-black text-white px-4 py-5 sm:px-6 lg:px-10 pb-20">

            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">
                    ⚽ {match.sport}
                </h1>

                <p className="text-gray-400 mt-1 text-sm">
                    {match.date}
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">

                <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
                    <p className="text-xs text-gray-400">
                        Total Amount
                    </p>

                    <h2 className="text-2xl font-bold mt-1">
                        ₹{match.totalCost}
                    </h2>
                </div>

                <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
                    <p className="text-xs text-gray-400">
                        Remaining
                    </p>

                    <h2 className="text-2xl font-bold mt-1 text-red-400">
                        ₹{remainingAmount}
                    </h2>
                </div>

                <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
                    <p className="text-xs text-gray-400">
                        Paid Players
                    </p>

                    <h2 className="text-2xl font-bold mt-1 text-green-400">
                        {paidPlayers.length}
                    </h2>
                </div>

                <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4">
                    <p className="text-xs text-gray-400">
                        Pending
                    </p>

                    <h2 className="text-2xl font-bold mt-1 text-yellow-400">
                        {players.length - paidPlayers.length}
                    </h2>
                </div>
            </div>

            {/* Payment Split */}
            <div className="grid grid-cols-2 gap-3 mb-6">

                <div className="rounded-2xl bg-blue-500/10 border border-blue-500/20 p-4">
                    <p className="text-sm text-gray-400">
                        UPI Payments
                    </p>

                    <h2 className="text-2xl font-bold text-blue-400 mt-1">
                        {upiCount}
                    </h2>
                </div>

                <div className="rounded-2xl bg-yellow-500/10 border border-yellow-500/20 p-4">
                    <p className="text-sm text-gray-400">
                        Cash Payments
                    </p>

                    <h2 className="text-2xl font-bold text-yellow-400 mt-1">
                        {cashCount}
                    </h2>
                </div>
            </div>

            {/* Teams */}
            <div className="space-y-4">

                <TeamSection
                    title="🟢 Team A"
                    playersList={teamAPlayers}
                    team="A"
                />

                <TeamSection
                    title="🔵 Team B"
                    playersList={teamBPlayers}
                    team="B"
                />
            </div>
        </div>
    );
}