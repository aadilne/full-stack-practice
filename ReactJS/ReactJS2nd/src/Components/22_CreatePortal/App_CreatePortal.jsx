
//import {createPortal} from 'react-dom';
//import B_PortalTest from './B_PortalTest';

import B_app_Model from './B_app_Model';

function App_CreatePortal() {
  return (
    <div className="w-100 h-100 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">
        <p className="text-3xl font-bold text-amber-400">CreatePortal</p>
        {/* {createPortal (<h1>Hi, I am using CreatePortal</h1>, document.body)} */}

        {/* <B_PortalTest /> */}

        <B_app_Model />

    </div>
  )
}

export default App_CreatePortal