// ================= 1. Loops =================
// instead of writing console.log(0) ... console.log(10) by hand
function runWhile() {
  var out = [];
  var i = 0;              // 1) start
  while (i < 11) {        // 2) condition
    out.push(i);
    i++;                  // 3) step
  }
  show("loops", "while (i < 11):\n" + out.join(" "));
}

function runDoWhile() {
  var out = [];
  var i = 20;
  do {                    // runs at least once even though 20 > 10
    out.push(i);
    i++;
  } while (i <= 10);
  show("loops", "do…while with i = 20 runs once:\n" + out.join(" "));
}

function runFor() {
  var out = [];
  for (var i = 0; i < 11; i++) {
    out.push(i);
  }
  show("loops", "for (var i = 0; i < 11; i++):\n" + out.join(" "));
}

// ============ 2. Loop over an array → DOM ============
var names = ["sayed", "mohamed", "ezz", "mahmoud", "ali"];

function printNames() {
  var basket = "";
  for (var i = 0; i < names.length; i++) {   // names.length instead of a fixed number
    basket += names[i] + "<br>";
  }
  document.getElementById("demo").innerHTML = basket;   // write once, not inside the loop
}

var person = { firstName: "ahmed", lastName: "hatem", color: "black", isAdmin: true };

function printPerson() {
  var text = "";
  for (var x in person) {           // x is the key
    text += x + " : " + person[x] + "\n";   // bracket notation with a variable key
  }
  show("person", text);
}

// ================= 3. Array methods =================
var start = ["ahmed", "mohamed", "zaid", "Tamer", "Zakria", "ali", "mahmoud", "belal", "ezz", "mariam"];
var list = start.slice();

function arr(action) {
  switch (action) {
    case "pop": list.pop(); break;                         // remove last
    case "push": list.push("dina"); break;                 // add to the end
    case "shift": list.shift(); break;                     // remove first
    case "unshift": list.unshift("omar"); break;           // add to the start
    case "delete": delete list[0]; break;                  // leaves an empty hole (undefined)
    case "splice": list.splice(1, 0, "omar", "kareem"); break; // at index 1, delete 0, insert 2
    case "sort": list.sort(); break;                       // alphabetical, capital letters first!
    case "reverse": list.reverse(); break;
    case "reset": list = start.slice(); break;
  }
  renderArray();
}

function renderArray() {
  show("array",
    "names = " + JSON.stringify(list) +
    "\nnames.length = " + list.length +
    "\nnames.toString() = " + list.toString() +
    '\nnames.indexOf("mohamed") = ' + list.indexOf("mohamed"));
}

// ================= 4. Escape characters =================
var e1 = "He said \"Hello\" to me";       // \"  double quote inside double quotes
var e2 = 'It\'s my book';                 // \'  single quote inside single quotes
var e3 = "C:\\Users\\Dell\\Desktop";       // \\  backslash
var e4 = "line one\nline two";            // \n  new line
var e5 = "name:\tahmed";                  // \t  tab
show("escape", [e1, e2, e3, e4, e5].join("\n"));

function show(id, text) { document.getElementById(id).textContent = text; }
renderArray();
