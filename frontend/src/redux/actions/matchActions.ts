import { ADD_MATCH, MARK_PAID, REMOVE_MATCH } from "../types/MatchTypes";

export const addMatch = (match: any) => {
    return {
        type: ADD_MATCH,
        payload: match,
    };
};

export const removeMatch = (id: string) => {
    return {
        type: REMOVE_MATCH,
        payload: id,
    };
};

export const markPaid = (data: { matchId: string; playerId: string }) => {
    return {
        type: MARK_PAID,
        payload: data,
    };
};