
import { useForm } from "react-hook-form";
import {yupResolver} from '@hookform/resolvers/yup';
import {registerSchema} from './schema';


function Form() {

    const {register , 
        handleSubmit , formState : {errors} } = useForm(
                                                        {
                                                            resolver : yupResolver(registerSchema)

                                                        }) ;

    const onSubmit = (data) => {
        console.log(data);
    }

  return (
    <div>
        <p className="text-3xl font-bold text-amber-400">Yup Form Validation</p>
        <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Name" {...register("name")} />
        <p className="text-red-600">{errors.name?.message}</p>

        <input type="email"  placeholder="email" {...register("email")} />
        <p className="text-red-600">{errors.email?.message}</p>

        <input type="password" placeholder="password" {...register("password")} />
       <p className="text-red-600"> {errors.password?.message}</p>

       <input type="password" placeholder="confirm password" {...register("confirmPassword")}/>
       <p className="text-red-600">{errors.confirmPassword?.message}</p>

       <input type="number" placeholder="Age" {...register("age")} />
       <p className="text-red-600">{errors.age?.message}</p>

       <label >Skill:-</label>
        <label >
        <input type="checkbox" value="Reactjs" {...register("skills")} />
       Reactjs</label>
       <label >
        <input type="checkbox" value="nodejs" {...register("skills")} />
       Nodejs</label>
       <label >
        <input type="checkbox" value="mongodb" {...register("skills")} />
       MongoDB</label>
       <p className="text-red-600">{errors.skills?.message}</p>
       <br />
        <button type="submit">SubmitBtn</button>
        </form>
    </div>
  )
}

export default Form