import style from "./styleLoader2.module.css";

const Loader2 = () => {
  return (
    <svg viewBox="25 25 50 50" className={`${style.svg}`}>
      <circle r={20} cy={50} cx={50} className={`${style.circle}`}/>
    </svg>
  );
};

export default Loader2
