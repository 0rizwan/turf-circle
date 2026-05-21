import { ADD_PLAYER, CREATE_MATCH, MARK_PAID, SET_SELECTED_MATCH } from "../types/matchTypes";

const initialState = {
    matches: [],
    players: [],
    selectedMatchId: null,
};

export const matchReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case CREATE_MATCH:
            return {
                ...state,
                matches: [...state.matches, action.payload],
            };

        case ADD_PLAYER:
            return {
                ...state,
                players: [...state.players, action.payload],
            };

        case MARK_PAID:
            return {
                ...state,
                players: state.players.map((p: any) =>
                    p.id === action.payload.playerId
                        ? { ...p, paid: true, method: action.payload.method }
                        : p
                ),
            };

        case SET_SELECTED_MATCH:
            return {
                ...state,
                selectedMatchId: action.payload,
            };

        default:
            return state;
    }
};