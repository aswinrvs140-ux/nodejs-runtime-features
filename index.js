const fs = require('fs');
const path = require('path');

const INPUT = path.join(__dirname, 'sample-data.txt');
const OUTPUT = path.join(__dirname, 'sample-copy.txt');

// PART 1: readWholeFile
function readWholeFile() {
  fs.readFile(INPUT, (err, data) => {
    if (err) return console.error(err.message);
    console.log(`readFile: loaded ${data.length} bytes into memory at once`);
  });
}

// PART 2: streamFile
function streamFile() {
  const readStream = fs.createReadStream(INPUT);
  const writeStream = fs.createWriteStream(OUTPUT);

  readStream.pipe(writeStream);

  writeStream.on('finish', () => {
    console.log('stream: finished copying via 64KB chunks (peak memory stays flat)');
  });
}

// PART 3: Explanation comment
/*
EXPLANATION:
fs.readFile loads the entire file into RAM at once, using memory proportional to the file size, which can cause out-of-memory errors on large files. 
In contrast, streams process the file in small chunks over time, keeping peak memory usage flat and low regardless of file size.
*/

readWholeFile();
streamFile();