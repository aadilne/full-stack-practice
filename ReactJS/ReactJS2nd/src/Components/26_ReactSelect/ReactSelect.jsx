
import Select from 'react-select';

function ReactSelect() {

    const options = [

        {value : "chocolate" , lable : "chocolate"},
        {value : "strawberry" , lable : "strawberry"},
        {value : "vanilla" , lable : "vanilla"},
    ];

  return (
    <div>
        <Select  options={options} isMulti 
        placeholder="Select your fruits" />

    </div>
  )
}

export default ReactSelect