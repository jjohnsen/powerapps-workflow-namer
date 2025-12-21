import fetch from "node-fetch";
import fs from "fs";

// https://github.com/MicrosoftDocs/ dynamics-365-customer-engagement/tree/main/ce/customer-service/develop/reference/entities
// https://github.com/MicrosoftDocs/ powerapps-docs/tree/main/powerapps-docs/developer/data-platform/reference/entities

const OWNER = "MicrosoftDocs";
//const REPO = "powerapps-docs";
const REPO = "dynamics-365-customer-engagement";
//const PATH = "powerapps-docs/developer/data-platform/reference/entities";


const PATH = "/ce/customer-service/develop/reference/entities"

//https://github.com/MicrosoftDocs/dynamics-365-customer-engagement/blob/main/ce/customer-service/develop/add-multiple-preferred-agent-records.md

// https://api.github.com/repos/MicrosoftDocs/customer-service/contents/${PATH}
const apiUrl = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${PATH}`;
const headers = { Accept: "application/vnd.github.v3+json" };

const res = await fetch(apiUrl, { headers });
const files = await res.json();

const displayNames = {};

const result = [];

for (const file of files) {
  if (file.name.endsWith(".md")) {
    const md = await fetch(file.download_url).then(r => r.text());

    const displayName = md.match(/\|\s*\*\*DisplayName\*\*\s*\|\s*\*\*(.*?)\*\*\s*\|/)?.[1];
    const logicalName = md.match(/\|\s*\*\*LogicalName\*\*\s*\|\s*`([^`]+)`\s*\|/)?.[1];

    console.log(displayName, logicalName, file.name)

    if (displayName && logicalName) {
      result.push({
        file: file.name,
        displayName,
        logicalName
      });

      fs.writeFileSync(
        "entities.json",
        JSON.stringify(result, null, 2),
        "utf8"
      );
    }
  }
}

console.log(displayNames);