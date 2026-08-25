import style from './styleLoader9.module.css'

const Loader9 = () => {
  return (
    
      <svg className={`${style.pl} ${style.pl__ring_a}`} width={240} height={240} viewBox="0 0 240 240">
        <circle className={`${style.pl__ring}`} cx={120} cy={120} r={105} fill="none" stroke="#000" strokeWidth={20} strokeDasharray="0 660" strokeDashoffset={-330} strokeLinecap="round" />
        {/* pl__ring--a */}
        <circle className={`${style.pl__ring} ${style.pl__ring_b}`} cx={120} cy={120} r={35} fill="none" stroke="#000" strokeWidth={20} strokeDasharray="0 220" strokeDashoffset={-110} strokeLinecap="round" />
        <circle className={`${style.pl__ring} ${style.pl__ring_c}`} cx={85} cy={120} r={70} fill="none" stroke="#000" strokeWidth={20} strokeDasharray="0 440" strokeLinecap="round" />
        <circle className={`${style.pl__ring} ${style.pl__ring_d}`} cx={155} cy={120} r={70} fill="none" stroke="#000" strokeWidth={20} strokeDasharray="0 440" strokeLinecap="round" />
      </svg>
    
  );
}

export default Loader9