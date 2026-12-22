
import {Component} from "react"

class A_ErrorBoundary extends Component{

    constructor(props){
        super(props)
        this.state = {hasError : false , error : null , errorInfo : null}
    }

    static getDerivedStateFromError(error){
        return {hasError : true , error : error}
    }

    render(){
        if(this.state.hasError){
            return (
                <div>
                     <h1> Something went wrong. </h1>
                     <h2> Somethig went wrong 2 </h2>
                     <p>{this.props.fallback}</p>
                     <p>{this.state.error.message}</p>

                     
                </div>
            )
        }

        return  this.props.children
    }

    
}


export default A_ErrorBoundary