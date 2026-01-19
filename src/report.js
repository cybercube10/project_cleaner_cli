
export function printReport(results) {
  const total = results.length;
  const failed = results.filter(r => !r.success);
  const success = total - failed.length;
  let longestRequest = {attempt:null,maxTime:null};
for (const r of results) {
  if (r.time > longestRequest['maxTime'])
    longestRequest['attempt'] = r.attempt;
    longestRequest['maxTime'] = r.time
} 
  const avgTime =
    results.reduce((sum, r) => sum + r.time, 0) / total;

  console.log("\nError Reproducer Report");
  console.log("****************************");
  console.log(`Total Attempts: ${total}`);
  console.log(`Successful: ${success}`);
  console.log(`Failed: ${failed.length}`);
  console.log(`Request ${longestRequest['attempt']} took Max Response Time ${longestRequest['maxTime'].toFixed(2)} ms `)
  console.log(`Average Response Time: ${avgTime.toFixed(2)} ms`);
  console.log("****************************");
  if (failed.length > 0) {
    console.log("\nFailed Attempts:");
    failed.forEach(f =>
      console.log(
        `- Attempt ${f.attempt} → Status: ${f.status}`
      )
    );
  }
}
