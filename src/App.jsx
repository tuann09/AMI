import NavBar from "./components/NavBar";
import { BanghuuSection } from "./sections/BanghuuSection";
import { DauanSection } from "./sections/DauanSection";
import Hero from "./sections/Hero";
import { IntroductionSection } from "./sections/IntroductionSection";
import { LinhvucSection } from "./sections/LinhvucSection";
import { SumenhSection } from "./sections/SumenhSection";
import { TamnhinSection } from "./sections/TamnhinSection";

const App = () => {
    return (
        <>
            <NavBar />
            <Hero />
            <IntroductionSection />
            <TamnhinSection />
            <SumenhSection />
            <LinhvucSection />
            <DauanSection />
            <BanghuuSection />
        </>
    );
};
export default App;
