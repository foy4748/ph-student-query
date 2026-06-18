import fs from "fs/promises";
function convertToCSV(arr) {
  const array = [Object.keys(arr[0])].concat(arr);

  return array
    .map((it) => {
      return Object.values(it).toString();
    })
    .join("\n");
}

async function main() {
  try {
    // [ ❗]	Edit These variables
    const fileName = "a9Submitted";
    // -----------

    const data = await fs.readFile(`./data/${fileName}.json`);
    const parsedData = JSON.parse(data);
    const csvData = convertToCSV(parsedData);
    await fs.writeFile(`./data/${fileName}.csv`, csvData);
    console.log("✅ Converting JSON to CSV - SUCCESSFUL");
  } catch (error) {
    console.log("❌ Failed Operation");
    console.log(error);
  }
}
await main();
