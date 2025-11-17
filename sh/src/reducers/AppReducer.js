export const initialState = {
    tasks :[],
    notes:[],
    theme:"light",
};

export default function appReducer(state,action){
    switch(action.type){
        case "ADD_TASK":
            return {...state,tasks:[action.payload,...state.tasks]};
        case "DELETE_TASK":
            return {...state,tasks:state.tasks.filter((t)=>t.id !==action.payload)};
        case "TOGGLE_TASK":
            return {...state,tasks:state.tasks.map((t)=>(t.id !==action.payload? {...t,completed:!t.completed}:t))};         
   
        case "ADD_NOTE":
            return {...state,notes:[action.payload,...state.notes]};

        case "UPDATE_NOTE":
            return {
        ...state,
        notes: state.notes.map((n) =>
            n.id === action.payload.id
                ? { ...n, text: action.payload.text }
                : n
        )
    };  
        
        case "DELETE_NOTE":
            return {...state,tasks:state.tasks.filter((n)=>n.id !==action.payload)};

        case "TOGGLE_THEME":
            return {...state,theme:state.theme ==="light"?"dark":"light"};    
        
        }
}