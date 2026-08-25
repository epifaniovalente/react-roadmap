import { FaFile } from "react-icons/fa";
import ExMotion from "../components/ExMotion";
import Menu4 from "../layouts/Menu/Menu4";
import PortfolioEditorial from "../components/PortfolioEdit";
import PortfolioSwiss from "../components/PortfolioSwins";


export function Sobre() {
    return(
        <section>
            <h2 className="text-2xl font-bold text-slate-700 flex items-center gap-2">
                Sobre Nós
                <FaFile/>
            </h2>
            <Menu4/>
            <ExMotion/>
            <PortfolioEditorial/>
            <PortfolioSwiss/>
        </section>
    )
}