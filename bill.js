//bill.js ანგარიშის გაყოფა მეგობრებს შორის
const billText = "87"
const friends = 4
const wallet = 25 

const bill=Number(billText)
const leftover=bill % friends

console.log("ანგარიში:",bill)

console.log("ნაშთი:",leftover)

//თითოეული მეგობრის მთელი წილი 
const eachShare = (bill - leftover) / friends

//ლუწია თუ კენტი მეგობრების რაოდენობა

const isEvenFriends = friends % 2 ===0

console.log("მთელი წილი:",eachShare)
console.log("მეგობრის რაოდენობა ლუწია?:",isEvenFriends)

// && შემოწმება: საფულე >= წილზე და ანგარიში > 0
const canPayWholeShare = wallet >= eachShare && bill>0
const invalidNumber=Number("ten")
  
console.log ("საკმარისი თანხა და ანგარიში >0:", canPayWholeShare)
console.log ('Number ("ten"):', invalidNumber)

