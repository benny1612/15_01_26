import fs from "fs/promises";

export async function readData() {
  try {
    const file = await fs.readFile("./budget.json", "utf8");

    const js_file = JSON.parse(file);
    return js_file;
  } catch (error) {
    return error;
  }
}
console.log(await readData())