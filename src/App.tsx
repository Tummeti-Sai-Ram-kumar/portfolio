import type { FC, ReactElement } from "react";

import { Contact } from "./components/Contact/Contact";
import { Introduction } from "./components/Introduction/Introduction";
import { Journey } from "./components/Journey/Journey";
import { MileStones } from "./components/MileStones/MileStones";
import { Projects } from "./components/Projects/Projects";
import { Skills } from "./components/Skills/Skills";
import { Theme } from "./components/Theme/Theme";
import { PortfolioContextProvider } from "./PortfolioContext";

export const App: FC = (): ReactElement => {
  return (
    <PortfolioContextProvider>
      <>
        <Introduction />
        <Journey />
        <Skills />
        <Projects />
        <MileStones />
        <Contact />
        <Theme />
      </>
    </PortfolioContextProvider>
  );
};