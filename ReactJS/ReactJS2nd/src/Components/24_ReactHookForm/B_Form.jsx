

import { useForm } from 'react-hook-form';
import {DevTool} from '@hookform/devtools';

function B_Form() {

    const { register , handleSubmit , control , formState } = useForm(); // input ko form se jodta hai , validation karke submit karwata hai

    const {errors} = formState;

    console.log(useForm());

    const onSubmit = (data) => {
        console.log(data);
    }

  return (
    <div>

        <form  onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">Name</label>
        <input type="text"  id="name" 
        {...register("name" ,  {
          required: 'Name is required'
        })} 
        />
        {errors.name && <p>{errors.name?.message}</p>}
        <br /> <br />

        <label htmlFor="email">Email</label>
        <input type="email"  id="email" {...register("email" , {
          required : 'Email is required' , 
          pattern : {
            value : /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
            message : 'Invalid email address'
          }
        })} />
        {errors.email && <p className='text-red-400'> {errors.email?.message} </p>}
        <br /> <br />

        <label htmlFor="password">Password</label>
        <input type="password"  id="password" {...register("password")} />
        <br /> <br />

        <label htmlFor="age">Age</label>
        <input type="number"  id="age" {...register("age")} />
        <br /> <br />

        <button type='submit'>Submit</button>
        <DevTool control={control} placement='top-right' />
        </form>

    </div>
  )
}

export default B_Form