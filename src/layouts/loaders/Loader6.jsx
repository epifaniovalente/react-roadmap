import style from'./styleLoader6.module.css'

const Loader6 = () => {
  return (
      <div className={`${style.loader}`}>
        <div className={`${style.circle}`} />
        <div className={`${style.circle}`}/>
        <div className={`${style.circle}`}/>
        <div className={`${style.circle}`} />
      </div>
  );
};


export default Loader6;
