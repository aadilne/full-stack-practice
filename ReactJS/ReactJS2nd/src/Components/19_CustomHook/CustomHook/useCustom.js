
import { useState } from "react";

export default function useCustom(initial = false){
    const [value , setValue] = useState(initial)

    const toggle = () => setValue(prev => !prev )

    return [value , toggle];
 }