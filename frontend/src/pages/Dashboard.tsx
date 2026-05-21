import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedMatch } from "../redux/actions/matchActions";

export default function Dashboard() {
    const matches = useSelector((state: any) => state.matchState.matches);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const openMatch = (id: string) => {
        dispatch(setSelectedMatch(id));
        navigate(`/match/${id}`);
    };

    const avgCost =
        matches.length > 0
            ? Math.round(
                matches.reduce((a: number, m: any) => a + m.perHead, 0) /
                matches.length
            )
            : 0;

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-950 to-black text-white px-4 py-5 sm:px-6 lg:px-10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        ⚽ Turf Circle
                    </h1>
                    <p className="text-gray-400 text-sm mt-1">
                        Find, join and split turf matches
                    </p>
                </div>

                <a
                    href="/create"
                    className="w-full sm:w-auto text-center bg-green-500 hover:bg-green-400 active:scale-95 transition px-5 py-2.5 rounded-xl font-semibold text-black shadow-lg"
                >
                    + Create Match
                </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="bg-gray-900/60 backdrop-blur border border-gray-800 rounded-2xl p-4 text-center shadow-sm">
                    <p className="text-xs text-gray-400">Active Matches</p>
                    <p className="text-2xl font-bold mt-1">{matches.length}</p>
                </div>

                <div className="bg-gray-900/60 backdrop-blur border border-gray-800 rounded-2xl p-4 text-center shadow-sm">
                    <p className="text-xs text-gray-400">Avg Cost</p>
                    <p className="text-2xl font-bold mt-1">₹{avgCost}</p>
                </div>

                <div className="bg-gray-900/60 backdrop-blur border border-gray-800 rounded-2xl p-4 text-center shadow-sm">
                    <p className="text-xs text-gray-400">Turf Days</p>
                    <p className="text-2xl font-bold mt-1">—</p>
                </div>
            </div>

            {/* Match List */}
            <div className="space-y-4 pb-10">
                {matches.map((m: any) => (
                    <div
                        key={m.id}
                        onClick={() => openMatch(m.id)}
                        className="group cursor-pointer rounded-2xl border border-gray-800 bg-gray-900/60 hover:bg-gray-800/70 transition p-4 sm:p-5 shadow-sm active:scale-[0.99]"
                    >
                        {/* Top Row */}
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-lg sm:text-xl font-semibold">
                                    {m.sport}
                                </h2>
                                <p className="text-xs text-gray-500 mt-1">
                                    Tap to view details
                                </p>
                            </div>

                            <span className="text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                                Open
                            </span>
                        </div>

                        {/* Divider */}
                        <div className="my-3 h-px bg-gray-800/60" />

                        {/* Pricing */}
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">Total Cost</span>
                            <span className="font-medium">₹{m.totalCost}</span>
                        </div>

                        <div className="flex items-center justify-between text-sm mt-2">
                            <span className="text-gray-400">Per Player</span>
                            <span className="text-green-400 font-semibold">
                                ₹{m.perHead}
                            </span>
                        </div>

                        {/* Footer hint */}
                        <div className="mt-4 text-xs text-gray-500 group-hover:text-gray-300 transition">
                            View match →
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}