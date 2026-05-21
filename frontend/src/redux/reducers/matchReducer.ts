import { ADD_MATCH, MARK_PAID, REMOVE_MATCH } from "../types/MatchTypes";

const initialState = {
    matches: [],
};

export const matchReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case ADD_MATCH:
            return {
                ...state,
                matches: [...state.matches, action.payload],
            };

        case REMOVE_MATCH:
            return {
                ...state,
                matches: state.matches.filter((m: any) => m.id !== action.payload),
            };

        case MARK_PAID:
            return {
                ...state,
                matches: state.matches.map((match: any) => {
                    if (match.id !== action.payload.matchId) return match;

                    return {
                        ...match,
                        players: match.players.map((p: any) =>
                            p.id === action.payload.playerId
                                ? { ...p, paid: true }
                                : p
                        ),
                    };
                }),
            };

        default:
            return state;
    }
};