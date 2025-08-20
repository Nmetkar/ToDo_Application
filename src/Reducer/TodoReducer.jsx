export const initialState = { todos: [], };

export function reducer(state, action){
    switch (action.type) {
        case 'ADD_TODO':
            console.log("action.payload")
            const { name, description }  = action.payload;
            
            if(!name?.trim())   
                return state; //ignore empty name
            const newTodo = {
                id: Date.now(),
                name: name.trim(),
                description: (description || "").trim(),
                isComplete: false,
            };
            return {...state, todos: [newTodo, ...state.todos]};
        
    
        default:
            return state;
    }
}
