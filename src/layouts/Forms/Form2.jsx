import style from './styleForm2.module.css'

const Form2 = () => {
  return (
      <div className={`${style.form_container}`}>
        <form className={`${style.form}`}>
          <div className={`${style.form_group}`}>
            <label htmlFor="email">Company Email</label>
            <input type="text" id="email" name="email" required />
          </div>
          <div className={`${style.form_group}`}>
            <label htmlFor="textarea">How Can We Help You?</label>
            <textarea name="textarea" id="textarea" rows={10} cols={50} required defaultValue={"          "} />
          </div>
          <button className={`${style.form_submit_btn}`} type="submit">Submit</button>
        </form>
      </div>
    
  );
}


export default Form2