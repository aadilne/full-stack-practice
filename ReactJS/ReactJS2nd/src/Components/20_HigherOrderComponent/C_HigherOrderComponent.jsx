


function C_HigherOrderComponent(WrappedComponent) {

  return  function NewComponent(prop){

    return(
        <div>
            <WrappedComponent {...prop} />
        </div>
    )

  }

}

export default C_HigherOrderComponent