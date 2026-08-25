import style from './styleMenu5.module.css';

const Menu5 = () => {
  return (
    
      <div className={`${style.plate_tooltip_container}`}>
        <div className={`${style.tooltip_trigger}`} data-tooltip="Caution: High Voltage">
          <div className={`${style.warning_symbol}`} />
        </div>
      </div>
    
  );
}

export default Menu5