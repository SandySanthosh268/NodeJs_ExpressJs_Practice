//FIle System
const fs = require('fs');
// mkdir
if (!fs.existsSync('./docs')) {
  fs.mkdir('./docs', (err) => {
    //mkdir is a async function
    if (err) {
      console.log(err.message);
    } else {
      console.log('successfully created...');
    }
  });
} else {
  console.log('file already exits');
}
//writeFile()
fs.writeFile('./docs/text.txt', 'hi sandy', (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log('created');
  }
});
//readFile
if (fs.existsSync('./docs/text.txt')) {
  fs.readFile('./docs/text.txt', (err, data) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log(data.toString());
    }
  });
} else {
  console.log('file not exist..');
}

if (fs.existsSync('./docs/text.txt')) {
  fs.unlink('./docs/text.txt', (err, data) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log('file deleted');
    }
  });
} else {
  console.log('file not exist..');
}


//if you want to delete folder using -> rmdir()

  fs.rmdir('./docs', (err) => {
    
    if (err) {
      console.log(err.message);
    } else {
      console.log('successfully created...');
    }
  })