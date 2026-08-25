import Card2 from '../layouts/cards/Card2';
import Card1 from '../layouts/cards/Card1';
import { FaHome } from 'react-icons/fa';
import Card3 from '../layouts/cards/Card3';
import Card4 from '../layouts/cards/Card4';
import Card5 from '../layouts/cards/Card5';
import Card6 from '../layouts/cards/Card6';
import Card7 from '../layouts/cards/Card7';
import Loader1 from '../layouts/loaders/Loader1';
import Loader2 from '../layouts/loaders/Loader2';
import Loader3 from '../layouts/loaders/Loader3';
import Loader4 from '../layouts/loaders/Loader4';
import Loader5 from '../layouts/loaders/Loader5';
import Loader6 from '../layouts/loaders/Loader6';
import Loader7 from '../layouts/loaders/Loader7';
import Loader8 from '../layouts/loaders/Loader8';
import Loader9 from '../layouts/loaders/Loader9';
import Loader10 from '../layouts/loaders/Loader10';
import Portfolio from '../components/Portfolio';

export function Home() {
  return (
    <section className="max-w-4xl m-auto">
      <h2 className="text-2xl text-cyan-900 text-center p-2 font-bold flex items-center gap-1 justify-center">
        Pagina Inicial <FaHome />
      </h2>
      <section className="grid grid-cols-2 items-center gap-2">
        <Card1 />
        <Card2 />
        <Card3 />
        <Card4 />
        <Card6 />
        <Card7 />
        <Loader1/>
        <Loader2/>
        <Loader3/>
        <Loader4/>
        <Loader5/>
        <Loader6/>
        <Loader7/>
        <Loader8/>
        <Loader9/>
        <Loader10/>
      </section>
      {/* <Card5/> */}

      <Portfolio/>
      
    </section>
  );
}
