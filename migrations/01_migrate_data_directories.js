'use strict';

var Bluebird = require('bluebird');
var fs = require('fs');
var path = require('path');
const dir = path.resolve(__dirname, '../data');

function isEmptyDirSync(dirPath) {
  return fs.readdirSync(dirPath).length === 0;
}

function removePathSync(targetPath) {
  fs.rmSync(targetPath, { recursive: true, force: true });
}

// Try fs.rename first; if source and destination are on different devices,
// fall back to copying the source to the destination and removing the source.
function movePathSync(srcPath, dstPath) {
  try {
    fs.renameSync(srcPath, dstPath);
  } catch (err) {
    if (err.code !== 'EXDEV') throw err;
    fs.cpSync(srcPath, dstPath, { recursive: true, force: true });
    removePathSync(srcPath);
  }
}

module.exports = {
  up: function () {
    return new Bluebird(function (resolve, reject) {
      console.log("MIGRATION 01_migrate_data_directories.js: Migrating old long data directories to 3 character directories.");
      // Describe how to achieve the task.
      // rename data directories to the 3 characters

      fs.readdirSync(dir).forEach(it => {
        const itsPath = path.resolve(dir, it);
        const itsStat = fs.statSync(itsPath);


        if (itsStat.isDirectory()) {
          if (isEmptyDirSync(itsPath)) {
            removePathSync(itsPath);
            console.log('Removed empty directory:  ' + itsPath);
          } else {
            var lastPath = path.basename(itsPath);
            if (lastPath.length > 3) {
              var shortendPath = itsPath.replace(lastPath, lastPath.substr(0, 3));
              if (fs.existsSync(shortendPath)) {
                // Move all file to shortend path
                fs.readdirSync(itsPath).forEach(it => {
                  var srcPath = path.resolve(itsPath, it);
                  var dstPath = path.join(shortendPath, path.basename(srcPath));
                  if (fs.existsSync(dstPath)) {
                    console.warn("File '" + dstPath + "' exists. Overwriting it!")
                  }
                  try {
                    movePathSync(srcPath, dstPath);
                    console.log('Moved file "' + srcPath + '" -> "' + dstPath + '"');
                  } catch (err) {
                    console.log(err);
                  }
                });
                if (isEmptyDirSync(itsPath)) {
                  removePathSync(itsPath);
                  console.log('Removed empty directory:  ' + itsPath);
                }
              } else {
                try {
                  movePathSync(itsPath, shortendPath);
                  console.log('Moved directory "' + itsPath + '" -> "' + shortendPath + '"');
                } catch (err) {
                  console.log(err);
                }
              }

            }
          }
        }
      });
      // Call resolve/reject at some point.
      resolve();
    });
  },

  down: function () {
    return new Bluebird(function (resolve, reject) {
      console.log("01_migrate_data_directories.js:down")
      // Describe how to revert the task.
      // Call resolve/reject at some point.
      reject();
    });
  }
};
