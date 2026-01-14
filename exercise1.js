function printStarBox(rows, cols) {
  let box = "";
  for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
    for (let colIndex = 0; colIndex < cols; colIndex++) {
      box += "* ";
    }
    box += "\n";
  }
  console.log(box);
}

printStarBox(5, 5);
