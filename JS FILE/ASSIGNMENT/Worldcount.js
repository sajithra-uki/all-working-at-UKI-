function countWords(str) {

  let trimmedStr = str.trim();

  if (trimmedStr === "") {
    return 0;
  }
  const wordsArray = trimmedStr.split();
  return wordsArray.length;
}


const text1 = "Iam scientice in my future. very big stream in the world in our true story   ";
console.log(`"${text1}" has ${countWords(text1)} words.`); 

