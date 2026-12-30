const fs = require('node:fs')

// We will fill in this object with our data
let vuln = {}

// The index intentionally includes vulnerabilities that only affect end-of-life
// release lines. Consumers such as nodejs.org rely on that historical data.
const createIndex = function (vulnDirectoryPath) {
  const files = fs.readdirSync(vulnDirectoryPath)
  getVulnDirectoryContents(files, vulnDirectoryPath)
  writeIndex(vuln, vulnDirectoryPath)
}

const getVulnDirectoryContents = function (files, vulnDirectoryPath) {
  for(file of files) {
    const filename = file.slice(-0, file.toString().indexOf('.json'))
    if(filename !== 'index') {
      const data = fs.readFileSync(vulnDirectoryPath + file)
      const json = JSON.parse(data)
      createVulnObject(filename, json)
    }
  }
}

const createVulnObject = function(identifier, json) {
  vuln[identifier] = json
}

const writeIndex = function(data, vulnDirectoryPath) {
  fs.writeFileSync(vulnDirectoryPath + 'index.json', JSON.stringify(data, null, 2))

  if(vulnDirectoryPath === './vuln/core/') {
    console.log('Succesfully wrote ' + vulnDirectoryPath + 'index.json for core vulnerabilities.')
  } else if(vulnDirectoryPath === './vuln/npm/') {
    console.log('Succesfully wrote ' + vulnDirectoryPath + 'index.json for npm vulnerabilities.')
  }
}

module.exports = createIndex
