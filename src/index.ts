import { MatchReader } from "./MatchReader";
import { Summary } from "./Summary";


// const reader = new MatchReader('football.csv');
// reader.read();

const matchReader = MatchReader.fromCsv('football.csv');
const summary = Summary.winAnalysisWithHtmlReport('Man United');

matchReader.load();
summary.buildAndPrintReport(matchReader.matches);