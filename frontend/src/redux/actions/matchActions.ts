import { ADD_PLAYER, CREATE_MATCH, MARK_PAID, SET_SELECTED_MATCH } from "../types/matchTypes";

export const createMatch = (match: any) => ({
    type: CREATE_MATCH,
    payload: match,
});

export const addPlayer = (player: any) => ({
    type: ADD_PLAYER,
    payload: player,
});

export const markPaid = (data: any) => ({
    type: MARK_PAID,
    payload: data,
});

export const setSelectedMatch = (id: string) => ({
    type: SET_SELECTED_MATCH,
    payload: id,
});