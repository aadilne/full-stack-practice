
import {createPortal} from 'react-dom';

function Model({isOpen , onClose , children}) {

    if(!isOpen) return null;

  return createPortal (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
        <div className="bg-white p-5 rounded-lg min-w-[300px]">
            {children}

            <button className="mt-4" onClick={onClose}>
                Close
            </button>
        </div>
    </div> , document.getElementById('modal-root') 
  )
}

export default Model