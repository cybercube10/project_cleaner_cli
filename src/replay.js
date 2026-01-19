import axios from "axios";
import {printReport} from "./report.js";
export async function replayRequests(url, count) {
  const results = [];

  for (let i = 1; i <= count; i++) {
    const start = Date.now();

    try {
      const res = await axios.get(url);
      const time = Date.now() - start;

      results.push({
        attempt: i,
        success: true,
        status: res.status,
        time,
      });
    } catch (err) {
      const time = Date.now() - start;

      results.push({
        attempt: i,
        success: false,
        status: err.response?.status || "NO_RESPONSE",
        time,
      });
    }
  }

  printReport(results);
}
