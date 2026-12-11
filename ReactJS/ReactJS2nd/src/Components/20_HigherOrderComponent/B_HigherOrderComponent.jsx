

function B_HigherOrderComponent(WrappedComponent) {

  function newComponent(){

    return(
      <div>
        <h1>Higher Order Component</h1>

        <WrappedComponent />
 
      </div>
    )
  }

  return newComponent
}

export default B_HigherOrderComponent