import style from './styleLaoder6.module.css';

const Loader5 = () => {
  return (
    <div className={`${style.liquid_loader}`}>
      <div className={`${style.loading_text}`}>
        Loading
        <span className={`${style.dot}`}>.</span>
        <span className={`${style.dot}`}>.</span>
        <span className={`${style.dot}`}>.</span>
      </div>
      <div className={`${style.loader_track}`}>
        <div className={`${style.liquid_fill}`} />
      </div>
    </div>
  );
};

export default Loader5;
