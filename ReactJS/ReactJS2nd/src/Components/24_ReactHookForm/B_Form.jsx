

import { useForm } from 'react-hook-form';
import {DevTool} from '@hookform/devtools';
import { useEffect } from 'react';

function B_Form() {

    const { register , handleSubmit , control , formState ,
       watch , getValues , setValue , reset , trigger } = useForm({
      defaultValues : {
        name : "AAdil Nezam",
        email : "",
        password : 454522,
        age : 30,
        social : {
          facebook : "",
          twitter : ""
        },
        phonenumber : ["" , ""],
        dob : new Date()
      },
//      mode :'all'   // 
      
    }); // input ko form se jodta hai , validation karke submit karwata hai

    const {errors , dirtyFields , touchedFields , isDirty , 
            isSubmitting , isSubmitted , isSubmitSuccessful , submitCount} = formState;

    //console.log(useForm());
      console.log(isDirty , dirtyFields , touchedFields)
    console.log(isSubmitting , isSubmitted , isSubmitSuccessful , submitCount )
 

    const onSubmit = (data) => {
        console.log(data);
    }
  
    // watch()
    // const  watchForm = watch()
    // useEffect(() => {
    //   console.log(watchForm);
    // }, [watchForm])

    // getValues button name is getFormValue down side
    const getFormValue = () =>{
      const values = getValues(["name" , "email"]);
      console.log(values)
    }

    //setValue button name is setFormValue down side
    const setFormValue = () => {
      setValue("name" , "Nezam Adil" , {
        shouldValidate : true,
        shouldDirty : true,
        shouldTouch : true
      })
    }

    const onError = (errors) => {
      console.log("Error" , errors)
    }

    useEffect(() => {
      if(isSubmitSuccessful){
        reset();
      }
      
    },[isSubmitSuccessful])

  return (
    <div>
        {/* <p>{JSON.stringify(watchForm)}</p> */}

        <form  onSubmit={handleSubmit(onSubmit , onError)}>
        <label htmlFor="name">Name:-  </label>
        <input type="text"  id="name" 
        {...register("name" ,  {
          // disabled : true,
          required: 'Name is required'
        })} 
        />
        {errors.name && <p>{errors.name?.message}</p>}
        <br /> <br />

        <label htmlFor="email">Email:-  </label>
        <input type="email"  id="email" {...register("email" , {
          required : 'Email is required' , 
          disabled : watch("name") ==="",
          pattern : {
            value : /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
            message : 'Invalid email address'
          },
          validate : { 
            notAdminEmail: (value) => {
            return (
              value !== "admin@example.com" || "Enter a different email address"
            )
          },

          notBlacklistedEmail : (value) =>{
            return (
              !value.endsWith("@blacklisted.com") || "This domain not allowed"
            )
          }

        }
        })} />
        {errors.email && <p className='text-red-400'> {errors.email?.message} </p>}
        <br /> <br />

        <label htmlFor="password">Password:-  </label>
        <input type="password"  id="password" {...register("password")} />
        {errors.password && <p>{errors.password?.message}</p>}
        <br /> <br />

        <label htmlFor="age">Age:-  </label>
        <input type="number"  id="age" {...register("age" , 
          {
            valueAsNumber : true,
            required : 'Age is required',
            min:{
              value:18,
              message: 'Age must be at least 18'
            },
            max:{
              value:40,
              message: 'Age must below at most  40'
            }
          })
        } 
        />
        {errors.age && <p>{errors.age?.message}</p>}
        <br /> <br />

        <label htmlFor="gender">Gender:-</label>
        <label htmlFor="gender">
          <input type="radio" value="female" {...register("gender" , {required:true})} />
          Female
        </label>

        <label htmlFor="gender">
          <input type="radio" value="Male"  {...register("gender",  {required:true})}/>
          Male
        </label>
        {errors.gender && <p>Gender is required.</p>}

        <br /><br />

        <label htmlFor="country">Country:-  </label>
        <select id="country" {...register("country")}>
          <option value="India">India</option>
          <option value="Pakistan">Pakistan</option>
          <option value="Nepal">Nepal</option>
          <option value="Chine">Chine</option>
        </select>

        <br /> <br />

         <label htmlFor="dob">DOB:-  </label>
        <input type="date" id='dob'
        {...register("dob" , {
          valueAsDate : true
        })}
        />
        
        <br /> <br />

        <label htmlFor="skill">Skill:-</label>
        <label htmlFor="skill">
          <input type="checkbox" value="nodejs" {...register("skill")} />
          NodeJa
        </label>

        <label htmlFor="skill">
          <input type="checkbox" value="Reactjs" {...register("skill")} />
          ReactJs
        </label>

        <label htmlFor="skill">
          <input type="checkbox" value="Mongodb" {...register("skill")} />
          MongoDB
        </label>

        <label htmlFor="skill">Expressjs
          <input type="checkbox" value="expressjs" {...register("skill")}/>
        </label>


        <br /><br />

        <label htmlFor="facebook">Facebook:-  </label>
        <input type="text"  id='facebook'
        {...register("social.facebook")}
        />

        <br /><br />

        <label htmlFor="twitter">Twitter:-  </label>
        <input type="text"  id='twitter' {...register("social.twitter")}/>
        <br /><br />

        <label htmlFor="primary-number">Primary Phone Number:-  </label>
        <input type="tel" id='primary-number' 
        {...register("phonenumber.0")}
        />
        <br /><br />

        <label htmlFor="secondary-number">Secondary phone Number :-  </label>
        <input type="tel" id='secondary-number' 
        {...register("phonenumber.1")}
        />
        <br /><br />

        <button type='submit'>Submit:-  </button>
        <button type='submit' onClick={getFormValue}>--getFormValue-</button>
        <button type='submit' onClick={setFormValue}>  --SetFormValue</button>
        <button type='submit'onClick={() => trigger("name")}> --Validate--</button>
        <button type='submit' onClick={() => reset({
          name : "aadu",
          email : "aadilnezam7782@gmail.com"
        })}>--ResetBtn</button>
        
        </form>
    <DevTool control={control} placement='top-right' />
    </div>

  )
}

export default B_Form