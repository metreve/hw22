// 1. ჯამი: შექმენი ფუნქცია, რომელიც მასივის რიცხვების ჯამს გამოთვლის reduce-ის გამოყენებით.

let numbers = [1, 2, 3, 4, 5, 6, 7];

let total = numbers.reduce((sum, v) => {
  return sum + v;
}, 0);

console.log(total);

// 2. უმაღლესი რიცხვი: დაწერე ფუნქცია, რომელიც მასივში ყველაზე მაღალ რიცხვს პოულობს reduce-ის გამოყენებით.

// let findLargest = function (table) {
//   let currentLargest = 0;
//   for (let i = 0; i < table.length; i++) {
//     let v = table[i];
//     v > currentLargest ? (currentLargest = v) : "";
//   }

//   return currentLargest;
// };

// console.log(findLargest(numbers));

let findLargest = function (table) {
  return table.reduce((largest, v) => {
    return v > largest ? v : largest;
  }, 0);
};

console.log(findLargest(numbers));

// 4. სტრიქონების გაერთიანება: დაწერე ფუნქცია, რომელიც მასივში არსებული სტრიქონების გაერთიანებას ახდენს ერთ სტრიქონად.

let unify = function (table) {
  return table.join(" ");
};

console.log(unify(numbers));

// 5. რიცხვების გამრავლება: შექმენი ფუნქცია, რომელიც მასივში არსებული რიცხვების გამრავლებას ახდენს reduce-ის მეშვეობით.

let multiplyInTable = function (table) {
  return table.reduce((sum, v) => {
    return sum * v;
  }, 1);
};

console.log(multiplyInTable(numbers));

// 7. რიცხვების სხვაობა: დაწერე ფუნქცია, რომელიც მასივში არსებული რიცხვების სხვაობას გამოთვლის reduce-ის გამოყენებით.

let reduceInTable = function (table) {
  return table.reduce((sum, v) => {
    return sum - v;
  }, 0);
};

console.log(reduceInTable(numbers));

// 8. ორმაგი მნიშვნელობები: შექმენი ფუნქცია, რომელიც მასივის თითოეულ რიცხვს გაამრავლებს ორით map-ის გამოყენებით.

let doubleNumbersInTable = function (table) {
  return table.map((v) => {
    return v * 2;
  });
};

console.log(doubleNumbersInTable(numbers));

// 9. სტრიქონების შეცვლა: გქონდეს სტრიქონების მასივი. დაწერე ფუნქცია, რომელიც თითოეულ სტრიქონს პატარა ასოებით გადააქცევს map-ის გამოყენებით.

let things = ["GAMARJOBA", "SALAMI MSOFLIO", "JAVASCRIPT IS COOL"];

let lowercaseItems = function (table) {
  return table.map((v) => {
    return v.toLowerCase();
  });
};

console.log(lowercaseItems(things));

// 11. DOM მანიპულაცია: შექმენი HTML ელემენტების მასივი. map-ის გამოყენებით თითოეულ ელემენტზე დამატებული ტექსტი ჩაწერე.
let insert = function (tag) {
  let v = document.createElement(tag);
  document.body.appendChild(v);
  return v;
};

let objects = [insert("p"), insert("h1"), insert("h3"), insert("h2")];

for (let i = 0; i < objects.length; i++) {
  let object = objects[i];
  object.textContent = object.tagName;
}

// 12. რიცხვების კვადრატები: დაწერე ფუნქცია, რომელიც მასივში არსებულ თითოეულ რიცხვს კვადრატში გაამრავლებს map-ის გამოყენებით.

let squareNumbersInTable = function (table) {
  return table.map((v) => {
    return v * v;
  });
};

console.log(squareNumbersInTable(numbers));

// 13. DOM ელემენტების აღება: დაწერე ფუნქცია, რომელიც forEach-ის გამოყენებით თითოეულ HTML ელემენტს ტექსტს მიუმატებს.

let addTextToElements = function (text) {
  let table = Array.from(document.body.children);

  table.forEach((v) => {
    v.tagName !== "SCRIPT" ? (v.textContent = v.textContent + " " + text) : "";
  });
};

addTextToElements("gamarjobaaa");

// 14. ქულების ზრდა: გქონდეს სტუდენტების მასივი, სადაც თითოეულ სტუდენტს აქვს ქულა. forEach-ის მეშვეობით თითოეულ ქულას დაუმატე 5 ქულა.

let grades = [
  { name: "niku", grade: 34.2 }, // 💔💔
  { name: "anzori", grade: 37 },
  { name: "Marko", grade: 40 },
];

grades.forEach((v) => {
  v.grade += 5;
  return v;
});

console.log(grades);

// 16. რიცხვების შებრუნება: დაწერე ფუნქცია, რომელიც for ციკლის გამოყენებით შებრუნებულ რიგითობით დააბრუნებს მასივს.

let table2 = [1, 2, 3, 4, 5, 6, 7, 8];

let returnInReverse = function (table) {
  let newTable = [];
  for (let i = table.length; 0 < i; i--) {
    let num = table2[i];
    newTable.push(num);
  }

  return newTable;
};

console.log(returnInReverse(table2));

// 17. DOM-ის შექმნა: შექმენი HTML დივ ელემენტები მასივიდან და ჩასვი ისინი გვერდზე for-ის გამოყენებით.

let divs = [insert("div"), insert("div"), insert("div"), insert("div")];

// 18. ცხრილის გამოტანა: გქონდეს რიცხვების მასივი, for-ის გამოყენებით გამოიტანე თითოეული რიცხვის განმრავლების ცხრილი.

let nums = [2, 3, 5];

for (let i = 0; i < nums.length; i++) {
  let n = nums[i];
  for (let index = 1; index <= 10; index++) {
    console.log(n + " x " + index + " = " + n * index);
  }
}

// 19. რიცხვების ფილტრაცია: დაწერე ფუნქცია, რომელიც filter-ის გამოყენებით დააბრუნებს მხოლოდ იმ რიცხვებს, რომლებიც 10-ზე მეტია.

let nums2 = [1, 2, 3, 4, 55, 64, 15, 9, 25];

let returnMoreThan10 = function (table) {
  return table.filter((v) => {
    return v > 10;
  });
};
console.log(returnMoreThan10(nums2));

// 20. DOM ელემენტების ფილტრაცია: გქონდეს HTML ელემენტების მასივი. filter-ის გამოყენებით დააბრუნე მხოლოდ ის ელემენტები, რომელთაც აქვთ კონკრეტული CSS კლასი.

let getElementsOfClass = function (Class) {
  let children = Array.from(document.body.childNodes);
  return children.filter((v) => v.classList.contains(Class));
};
