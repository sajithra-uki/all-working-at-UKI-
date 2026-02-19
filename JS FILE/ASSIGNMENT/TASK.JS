//q1


 
function markdownToHtmlBold(markdownString) {
  
   

 
  return markdownString.replace(regex, '<></>');

console.log( markdownToHtmlBold("**This is bold**")); 
console.log( markdownToHtmlBold("<This is bold>")); 
}



//q2

function mostFrequent(arr) {

  const frequencyMap = {};
  
  
  let maxCount = 0;
  let mostFrequentElement = null;

  
  for (const element of arr) {
   
    const key = String(element);

    
    frequencyMap[key] = (frequencyMap[key] || 0) + 1;

    
    const currentCount = frequencyMap[key];
    if (currentCount > maxCount) {
      maxCount = currentCount;
      
      mostFrequentElement = element;
    }
  }

  return mostFrequentElement;
}
console.log( mostFrequent(["a", "b", "a", "c"])); 
console.log( mostFrequent([2, 3, 5, 2, 6, 3, 2, 7, 2, 9])); 
console.log( mostFrequent([true, false, "false", "true", false])); 
console.log( mostFrequent([40, 20, 70, 30, 10, 40, 10, 50, 40, 60])); 


//q3


function compressSentence(sentence) {
  if (!sentence) {
    return "";
  }
  
  
  const words = sentence.split(' ');
  const compressedParts = [];
  
  let i = 0;
  
  while (i < words.length) {
    const currentWord = words[i];
    let count = 1;
    let j = i + 1;

    
    while (j < words.length && words[j] === currentWord) {
      count++;
      j++;
    }

    
    if (count > 1) {
      
      compressedParts.push(`${currentWord}(${count})`);
    } else {
      
      compressedParts.push(currentWord);
    }

    
    i = j;
  }

  
  return compressedParts.join(' ');
}


console.log( compressSentence("yes yes yes please")); 
console.log( compressSentence("hello world hello world")); 
console.log( compressSentence("a a a b c c a a")); 
console.log(compressSentence("single")); 