import { BalatroAnalyzer } from "./BalatroAnalyzer";
import { DeckType } from "./enum/Deck";
import { StakeType } from "./enum/Stake";
import { Version } from "./enum/Version";
import { Configurations } from "./interface/Configurations";
import { AnalysisParams } from "./interface/AnalysisParams";
import * as fs from "fs";

function verify(seed: string) {
    // Example: run analyzer for seed "ALEEB" and save output
    const params: AnalysisParams = {
        seed,
        ante: 8,
        cardsPerAnte: [5, 5, 5, 5, 5, 5, 5, 5],
        deck: { name: DeckType.RED_DECK },
        stake: StakeType.STAKE_1,
        version: new Version("1.0.0"),
        configurations: new Configurations(),
    };
    const analyzer = new BalatroAnalyzer(
        params.ante,
        params.cardsPerAnte,
        params.deck,
        params.stake,
        params.version,
        params.configurations
    );
    const result = analyzer.performAnalysis(params);
    fs.writeFileSync("analyzer_output.json", JSON.stringify(result, null, 2));
    console.log("Analyzer output saved to analyzer_output.json");
}

verify("ALEEB");
