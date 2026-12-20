function countWords(sentence) {
    let words = sentence.trim().split(/\s+/);

    return sentence.trim() === "" ? 0 : words.length;
}

let result = countWords("I love learning JavaScript");

console.log("Number of words:", result);