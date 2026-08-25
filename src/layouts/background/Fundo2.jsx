import style from './styleFundo2.module.css';
const Fundo2 = () => {
  return (
    <div>
      <div className={`${style.island}`} />
      <div className={`${style.islandt}`} />
      <div className={`${style.hatch}`} />
      <svg height={0} width={0}>
        <filter id="octave1">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0004"
            numOctaves={8}
            seed={4}
            result="o1"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0008"
            numOctaves={8}
            seed={4}
            result="o2"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0001"
            numOctaves={8}
            seed={4}
            result="o3"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0018"
            numOctaves={8}
            seed={4}
            result="o4"
          />
          <feMerge result="finalIsland">
            <feMergeNode in="o1" />
            <feMergeNode in="o3" />
            <feMergeNode in="o1" />
            <feMergeNode in="o3" />
          </feMerge>
          <feGaussianBlur in="finalIsland" stdDeviation={5} result="noiseo" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0008"
            numOctaves={8}
            seed={4}
            result="o1"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0016"
            numOctaves={8}
            seed={4}
            result="o2"
          />
          <feMerge result="noiseo">
            <feMergeNode in="o2" />
            <feMergeNode in="o4" />
            <feMergeNode in="noiseo" />
          </feMerge>
          <feGaussianBlur in="noiseo" stdDeviation={5} result="noiseo" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0016"
            numOctaves={8}
            seed={4}
            result="o1"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.002"
            numOctaves={8}
            seed={4}
            result="o2"
          />
          <feMerge result="noiseo">
            <feMergeNode in="o1" />
            <feMergeNode in="o1" />
            <feMergeNode in="noiseo" />
          </feMerge>
          <feGaussianBlur in="noiseo" stdDeviation={5} result="noiseo" />
          <feDiffuseLighting
            in="noiseo"
            surfaceScale={12}
            diffuseConstant={1}
            lightingColor="#d7bb98"
            result="lit"
          >
            <feDistantLight azimuth={90} elevation />
          </feDiffuseLighting>
          <feBlend in="lit" in2="SourceGraphic" mode="normal" />
        </filter>
        <filter id="octave2">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0004"
            numOctaves={8}
            seed={4}
            result="o1"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0008"
            numOctaves={8}
            seed={4}
            result="o2"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0001"
            numOctaves={8}
            seed={4}
            result="o3"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0018"
            numOctaves={8}
            seed={4}
            result="o4"
          />
          <feMerge result="finalIsland">
            <feMergeNode in="o1" />
            <feMergeNode in="o3" />
            <feMergeNode in="o1" />
            <feMergeNode in="o3" />
          </feMerge>
          <feGaussianBlur in="finalIsland" stdDeviation={5} result="noiseo" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0008"
            numOctaves={8}
            seed={4}
            result="o1"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0016"
            numOctaves={8}
            seed={4}
            result="o2"
          />
          <feMerge result="noiseo">
            <feMergeNode in="o2" />
            <feMergeNode in="o4" />
            <feMergeNode in="noiseo" />
          </feMerge>
          <feGaussianBlur in="noiseo" stdDeviation={5} result="noiseo" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0016"
            numOctaves={8}
            seed={4}
            result="o1"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.002"
            numOctaves={8}
            seed={4}
            result="o2"
          />
          <feMerge result="noiseo">
            <feMergeNode in="o1" />
            <feMergeNode in="o1" />
            <feMergeNode in="noiseo" />
          </feMerge>
          <feGaussianBlur in="noiseo" stdDeviation={5} result="noiseo" />
          <feDiffuseLighting
            in="noiseo"
            surfaceScale={12}
            diffuseConstant={1}
            lightingColor="#d1bf96"
            result="lit"
          >
            <feDistantLight azimuth={-90} elevation />
          </feDiffuseLighting>
          <feBlend in="lit" in2="SourceGraphic" mode="normal" />
        </filter>
      </svg>
    </div>
  );
};

export default Fundo2;
