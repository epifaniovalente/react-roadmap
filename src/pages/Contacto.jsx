import { FaPhoneAlt } from "react-icons/fa";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { GitHubSearch } from "../components/GitHubSearch";
import { SaveButton } from "../components/SaveButton";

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
            </ErrorBoundary>
        </section>
    )
}