const initialState = {
    tasks: []
};

export const reducer = (state = initialState, action) => {

    switch (action.type) {

        case "addtask":
            return {
                ...state,
                tasks: [...state.tasks, action.payload]
            };

        case "modifytask":
            return {
                ...state,
                tasks: state.tasks.map((t) =>
                    t.id === action.payload.id
                        ? {
                            ...t,
                            title: action.payload.title,
                            description: action.payload.description
                        }
                        : t
                )
            };

        case "deletetask":
            return {
                ...state,
                tasks: state.tasks.filter(
                    (t) => t.id !== action.payload
                )
            };

        default:
            return state;
    }
};

export default reducer;