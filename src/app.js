
import { Command } from "commander";
import { replayRequests } from "./replay.js";

const program = new Command();

program
  .argument("<url>", "API endpoint to be tested")
  .option("-c, --count <number>", "Number of attempts", "10")
  .parse();

const url = program.args[0];
const count = parseInt(program.opts().count);

replayRequests(url, count);
