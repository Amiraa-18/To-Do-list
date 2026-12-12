import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {Provider} from "react-redux"
import { reducer } from './reducer.js'
import { legacy_createStore } from 'redux'
const store = legacy_createStore(reducer)
createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <App />
    </Provider>
)
