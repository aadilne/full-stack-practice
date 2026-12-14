
import {useState , useEffect} from "react";

function D_HOC(WrappedComponent , url) {

    return function DNew(props) {
        const [data , setData] = useState([]);

        useEffect(() =>{
            fetch(url)
            .then((res) => res.json())
            .then((data) =>setData(data))
        } , [])

        return <WrappedComponent data = {data}/>

    }

}

export default D_HOC