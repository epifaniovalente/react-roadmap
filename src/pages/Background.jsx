import Fundo2 from '../layouts/background/Fundo2';
import Fundo1 from '../layouts/background/Fundo1';
import Fundo3 from '../layouts/background/Fundo3';
import { Backpack } from 'lucide-react';
import Fundo4 from '../layouts/background/Fundo4';
import Fundo7 from '../layouts/background/Fundo7';
import Fundo6 from '../layouts/background/Fundo6';
import Fundo8 from '../layouts/background/Fundo8';
import Fundo9 from '../layouts/background/Fundo9';
import Fundo10 from '../layouts/background/Fundo10';
import Fundo11 from '../layouts/background/Fundo11';
import Fundo12 from '../layouts/background/Fundo12';

export function Background() {
  return (
    <section className="max-w-4xl m-auto">
      <h2 className="text-2xl text-center font-bold text-cyan-700 flex items-center gap-2 z-20">
        Backgrounds
        <Backpack />
      </h2>
      <Fundo1/>
      <Fundo2/>
      <Fundo3/>
      <Fundo4/>
      <Fundo6/>
      <Fundo7/>
      <Fundo8/>
      <Fundo9/>
      <Fundo10/>
      <Fundo11/>
      <Fundo12/>
    </section>
  );
}

export default Background