
import B_HigherOrderComponent from "./B_HigherOrderComponent"

import B_StudentInfoA from "./B_StudentInfoA"
import B_StudentInfoB from "./B_StudentInfoB"

import C_GreetinWithStyle from "./C_GreetinWithStyle"
import C_HigherOrderComponent from "./C_HigherOrderComponent"

const StudentInfoA = B_HigherOrderComponent(B_StudentInfoA);
const StudentInfoB = B_HigherOrderComponent(B_StudentInfoB);

const GreetinWithStyle = C_HigherOrderComponent(C_GreetinWithStyle);

function AppHigherOrderComponent() {

  return (
    <div className="w-100 h-80 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">
      <StudentInfoA />
    
      <StudentInfoB />

      <GreetinWithStyle userName="John Doe" />

    </div>
  )
}

export default AppHigherOrderComponent