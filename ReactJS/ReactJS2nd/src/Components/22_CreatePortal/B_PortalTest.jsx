
import {createPortal} from 'react-dom';

function B_PortalTest() {
  return createPortal (<h1>createPortal component</h1> , document.getElementById('test-root'))
}

export default B_PortalTest