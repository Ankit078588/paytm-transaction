import axios from "axios";
import { useEffect, useRef, useState } from "react";




// What are Hooks ?                                 - They are functions that let you "hook into" React state and lifecycle features from function components.
// - useState
// - useEffect
// - useRef

// What are custom hooks ?                          - Normal JS fxn + internally uses another hook + starts with use
// - Examples:
// -> a) Data fetching hooks                        - useFetch(d), usePollingFetch(d)
// -> b) Browser functionality related hooks        - useOnlineStatus(d), useMousePosition(d), useWindowSize(d)
// -> c) Performance/Timer based                    - useInterval, useDebounce(d)

// 1. Data fetching hooks
// - useFetch
// - usePollingFetch

// 2. Browser functionality related hooks
// - useIsOnline                                   :- Create a hook that returns true or false based on weather the user is currently online
// - useMousePointer                               :- Create a hook that returns you the current mouse pointer position.
// - useWindowSize                                 :- Create a hook that returns you the current size of window.

// 3. Performance/Timer based hooks
// - useInterval
// - useDebounce

// 4. Some Extra Hooks:
// - usePrevious  (useRef)                         :- usePrevious() hook to track previous value of a state.
// - useCopyToClipboard()                          :- It is a custom React hook, that allows users to easily copy any text to the clipboard — with optional UI feedback (like “Copied!” toast/snackbar).



// -------------------------------------------------------------------------------------
// External Libraries providing custom hooks :
// - TanStack Query 
// - React Query 
// - SWR 
// -------------------------------------------------------------------------------------


// Humko video nii bnana h
// Humko uss video se feel generate karna & bring out true msg from your customers testmonials
// This is time taking game. So, not possible in this budget.

              


// -------------------------------------------
// 1. useFetch Hook
const useFetch = (URL) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    async function fetchData() {
        try {
            const res = await axios.get( URL, {withCredentials: true} );
            const data = res.data;
            setData(data);
        } catch(e) {
            console.log(e);
            setError(e.response.data);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();

    }, []);

    return {data, loading, error};
}



// 2. usePollingFetch Hook
const usePollingFetch = (URL, n) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    async function fetchData() {
        try {
            const res = await axios.get( URL, {withCredentials: true} );
            const data = res.data;
            setData(data);
            setError(null);
        } catch(e) {
            console.log(e);
            setError(e.response.data);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();

        // set interval + clear interval on unmount
        const id = setInterval(fetchData, n*1000)
        return () => clearInterval(id)
    }, []);

    return {data, loading, error};
}



// -------------------------------------------
// 3. useIsOnline
const useIsOnline = () => {
    const [isOnline, setIsOnline] = useState(true);
    
    
    useEffect(() => {
        const handleOffline = () => setIsOnline(false);
        const handleOnline = () => setIsOnline(true);
        window.addEventListener('offline', handleOffline);
        window.addEventListener('online', handleOnline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        }
    }, [])

    return isOnline;
}


// 4. useMousePosition
const useMousePosition = () => {
    const [position, setPosition] = useState({x:0, y:0});

    useEffect(()=>{
        const handleOnMouseMove = (e) => setPosition({x: e.clientX, y: e.clientY})

        window.addEventListener('mousemove', handleOnMouseMove);
        return () => window.removeEventListener('mousemove', handleOnMouseMove);
    }, [])

    return position;
}


// 5. useWindowSize
const useWindowSize = () => {
    const [size, setSize] = useState({x: window.innerWidth, y: window.innerHeight});

    useEffect(()=> {
        const handleResize = (e) => {
            console.log(e, e.target, e.target.innerHeight)
            setSize({x: e.target.innerWidth, y: e.target.innerHeight})
        }

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [])

    return size;
}



function MyComponent1() {
    // const {data, loading, error} = useFetch('http://localhost:5000');
    // if(error) return <p>Error loading data.</p>
    // if(loading) return <p>Loading.......</p>
    // return <p>{data}</p>

    // const {data2, loading2, error2} = usePollingFetch('http://localhost:5000', 1);
    // console.log(data2, loading2, error2);

    // const isOnline = useIsOnline();
    // console.log(isOnline);

    // const position = useMousePosition();
    // console.log(position)
    // return <p>{position.x} {position.y}</p>

    const dimension = useWindowSize();
    console.log(dimension);
    return <p>{dimension.x} {dimension.y}</p>
}





// -------------------------------------------
// 6. useDebounce 
// ------ Debouncing Concept -------
// ------ Understanding need/basic implementation of debouncing ------
function BasicUnderstanding() {
    const [query, setQuery] = useState('');


    async function fetchData() {
        try {
            if (!query) return;
            console.log('Sending request: ', query);
            // const res = await axios.get(`http://localhost:3000?query=${query}`);
            // console.log(res);
        } catch(e) {
            console.log(e);
        }
    }


    // 1. ------------------------------------
    // Simple approach :- Jab jab query change ho, each time hit new request to backend.
    // useEffect(() => {
    //     fetchData(); 
    // }, [query]);


    // 2. ------------------------------------
    // Better Approach :- When query changes, delay backend request to 500ms. Meanwhile if new request comes, clear previous request.
    useEffect(() => {
        const id = setTimeout(() => {
            fetchData();
        }, 1000);

        return () => clearTimeout(id);
    }, [query]);



    return (
        <div>
            <input type="text" name="query" onChange={(e) => setQuery(e.target.value)} style={{border: '1px solid black'}} />
        </div>
    )
}



// ------ Converting to standard methods ------
// ------ useDebounce hook ------
const useDebounce = (value, duration) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const id = setTimeout(()=>{
            setDebouncedValue(value)
        }, duration);

        return () => clearTimeout(id)
    }, [value])

    return debouncedValue;
}

function MyComponent2() {
    const [query, setQuery] = useState('');
    const debouncedValue = useDebounce(query, 2000);


    async function fetchData(query) {
        try {
            if (!query) return;
            console.log('Sending request: ', query);
            // const res = await axios.get(`http://localhost:3000?query=${query}`);
            // console.log(res);
        } catch(e) {
            console.log(e);
        }
    }

    useEffect(() => {
        fetchData(debouncedValue);
    }, [debouncedValue]);


    return (
        <div>
            <input type="text" name="query" onChange={(e) => setQuery(e.target.value)} style={{border: '1px solid black'}} />
        </div>
    )
}





// -------------------------------------------
// 7. useInterval
const useInterval = (fn, duration) => {  
    useEffect(() => {
        const id = setInterval(fn, duration*1000);

        return () => clearInterval(id)
    }, [])  
}


function MyComponent3() {
    const [count, setCount] = useState(0);

    useInterval(()=> setCount(p=>p+1), 1);

    return <p>Timer : {count}</p>
}




// --------------------------------------------
// 8. usePrevious
function usePrevious(value) {
    const ref = useRef();
  
    useEffect(() => {
      ref.current = value;
    }, [value]);
  
    return ref.current;
}


function Counter() {
    const [count, setCount] = useState(0);
    const prevCount = usePrevious(count);
  
    return (
      <>
        <h2>Current: {count}</h2>
        <h4>Previous: {prevCount}</h4>
        <button onClick={() => setCount(c => c + 1)}>Increment</button>
      </>
    );
}







export default MyComponent3;



