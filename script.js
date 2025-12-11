function confirmEnding(text, searchValue) {
  const startIndex = text.length - searchValue.length;

  if (startIndex < 0) {
    return false;
  }

  const actualSearchValue = text.substring(startIndex);

  return actualSearchValue === searchValue;
}

let result = confirmEnding('Connor', 'r');
console.log(result);
