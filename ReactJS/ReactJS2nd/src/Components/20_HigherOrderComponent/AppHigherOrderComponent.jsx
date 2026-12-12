
import B_HigherOrderComponent from "./B_HigherOrderComponent"

import B_StudentInfoA from "./B_StudentInfoA"
import B_StudentInfoB from "./B_StudentInfoB"

const StudentInfoA = B_HigherOrderComponent(B_StudentInfoA);
const StudentInfoB = B_HigherOrderComponent(B_StudentInfoB);

function AppHigherOrderComponent() {

  return (
    <div>
      <StudentInfoA />
    
      <StudentInfoB />
      
    </div>
  )
}

export default AppHigherOrderComponent