function countLanguages(list) {
  //given array of obj
  //return obj with count of langs displayed
  // { C: 2, JavaScript: 1, Ruby: 1 }
  //forEach
  
  let result = {}
  
  list.forEach(x => result[x.language] = (result[x.language] || 0 ) +1)
  
  return result 

}