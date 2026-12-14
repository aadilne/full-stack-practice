
import B_HigherOrderComponent from "./B_HigherOrderComponent"

import B_StudentInfoA from "./B_StudentInfoA"
import B_StudentInfoB from "./B_StudentInfoB"

import C_GreetinWithStyle from "./C_GreetinWithStyle"
import C_HigherOrderComponent from "./C_HigherOrderComponent"

import D_PostListWithData from "./D_APIBased/D_PostListWithData"

const StudentInfoA = B_HigherOrderComponent(B_StudentInfoA);
const StudentInfoB = B_HigherOrderComponent(B_StudentInfoB);

// C component with HOC
const GreetinWithStyle = C_HigherOrderComponent(C_GreetinWithStyle);

function AppHigherOrderComponent() {

  return (
    <div className="w-100 h-780 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">
      <StudentInfoA />
    
      <StudentInfoB />

      <GreetinWithStyle userName="John Doe" />


      <D_PostListWithData />
    </div>
  )
}

export default AppHigherOrderComponent