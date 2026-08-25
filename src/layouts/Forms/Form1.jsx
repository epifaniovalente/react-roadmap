import style from './styleForm1.module.css'

const Form1 = () => {
  return (
      <div className={`${style.container} w-fit mx-auto`}>
        <div className={`${style.heading}`}>SignIn to your account</div>
        <form className={`${style.form}`} action>
          <div className={`${style.input_field}`}>
            <input required autoComplete="off" type="text" name="text" id="username" />
            <label htmlFor="username">Full Name</label>
          </div>
          <div className={`${style.input_field}`}>
            <input required autoComplete="off" type="email" name="email" id="email" />
            <label htmlFor="email">Email</label>
          </div>
          <div className={`${style.input_field}`}>
            <input required autoComplete="off" type="password" name="text" id="password" />
            <label htmlFor="username">Password</label>
          </div>
          <div className={`${style.btn_container}`}>
            <button className={`${style.btn}`}>Submit</button>
            <div className={`${style.acc_text}`}>
              New here ?
              <span style={{color : '#0000ff', cursor : 'pointer'}}>Create Account</span>
            </div>
          </div>
        </form>
      </div>
  );
}


export default Form1