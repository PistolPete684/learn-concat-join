function bigToSmall(arr){
  // Flatten the 2D array using concat - ...arr takes all of the arrays from the 2D array
    let result = [].concat(...arr);
  // Soft the new array into decending order
    result.sort((a, b) => b - a);
  // join all of the elements using the '>' symbol as a connector 
    return result.join(">");
}

// code wars alternative solution

// function bigToSmall(arr) {
//   return [].concat(...arr).sort((a, b) => b - a).join('>');
// }