// import { assignmentIds } from "./assignmentIds";
import { studentEmails } from "./studentEmails";
import fs from "fs/promises";
import dotenv from "dotenv";

dotenv.config();

// const b13CourseId = "6931afa3db0aee769fbc83dc";
const uriFn = (unitId, email) => `
https://api-web.programming-hero.com/api/dashboard?page=1&unitId=${unitId}&courseId=6931afa3db0aee769fbc83dc&search=${email}`;

function writeTofile(fileName, data) {
  // Writing data to data file
  fs.writeFile(`./data/${fileName}.json`, JSON.stringify(data))
    .then(() => {
      console.log(`✅ DOWNLOAD SUCCESS - ${fileName}.json`);
    })
    .catch((err) => {
      if (err) {
        console.log(`Error writing ${fileName}.json`, err);
      }
      failedIds.push(Number(singleInstitute.Id));
    });
}

async function studentQuery() {
  // [ ❗]	Edit These variables
  const unitIdOfAssignment = "6a098c57cafe52c1645a337a";
  const isSubmittedFileName = "a9Submitted";
  const notSubmittedFileName = "a9NOTSubmittedEmail";
  // -----------

  const submittedArr = [];
  const notSubmittedArr = [];

  for (let currentStudent of studentEmails) {
    const uri = uriFn(unitIdOfAssignment, currentStudent);

    const res = await fetch(uri, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.AUTH_TOKEN}`,
        Cookie: process.env.AUTH_COOKIE,
      },
    });

    const { data } = await res.json();
    const { assignmentHistories } = data;

    const result = assignmentHistories[0];

    if (result) {
      const { isSubmitted, fullName, phone, mark, obtainMark } = result;
      const necessaryInfo = {
        isSubmitted,
        fullName,
        phone,
        mark,
        obtainMark,
        email: currentStudent,
      };
      console.log(necessaryInfo);
      if (isSubmitted) submittedArr.push(necessaryInfo);
      else notSubmittedArr.push(necessaryInfo);
    } else {
      console.log(`No data found with - ${currentStudent}`);
      notSubmittedArr.push(currentStudent);
    }
  }

  // Writing Submission Data to given Filename
  writeTofile(isSubmittedFileName, submittedArr);

  // Writing emails of students who didn't submitted assignment
  writeTofile(notSubmittedFileName, notSubmittedArr);
}

await studentQuery();
