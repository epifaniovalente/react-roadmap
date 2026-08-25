import { FaPhoneAlt } from "react-icons/fa";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { GitHubSearch } from "../components/GitHubSearch";
import { SaveButton } from "../components/SaveButton";
import Menu1 from "../layouts/Menu/Menu1";
import Menu2 from "../layouts/Menu/Menu2";
import Menu3 from "../layouts/Menu/Menu3";
import Menu4 from "../layouts/Menu/Menu4";
import Menu5 from "../layouts/Menu/Menu5";
import Menu6 from "../layouts/Menu/Menu6";
import Menu7 from "../layouts/Menu/Menu7";

export function Contacto() {
    return(
        <section>
            <h2 className="text-2xl text-center font-bold text-cyan-700 flex items-center gap-2">
                Contacto
                <FaPhoneAlt/>
            </h2>

            <ErrorBoundary>
                <GitHubSearch/>
                <SaveButton/>
                <Menu1/>
                <Menu2/>
                <Menu3/>
                <Menu4/>
                <Menu5/>
                <Menu6/>
                <Menu7/>
            </ErrorBoundary>
        </section>
    )
}