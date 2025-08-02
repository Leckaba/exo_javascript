function inverserChaine(chaine) {
  return chaine.split("").reverse().join("");
}

function compterCaracteres(chaine) {
  return chaine.length;
}

function mettreMotsEnMajuscule(phrase) {
  return phrase
    .split(" ")
    .map((mot) => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(" ");
}

function trouverMaximum(tableau) {
  return Math.max(...tableau);
}

function trouverMinimum(tableau) {
  return Math.min(...tableau);
}

function sommeTableau(tableau) {
  return tableau.reduce((acc, val) => acc + val, 0);
}

function filtrerTableau(tableau, condition) {
  return tableau.filter(condition);
}

function factorielle(n) {
  if (n < 0) return undefined;
  if (n === 0) return 1;
  return n * factorielle(n - 1);
}

function estNombrePremier(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function suiteFibonacci(n) {
  let fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib.slice(0, n);
}

function testFonctions() {
  console.log(" inverserChaine : ", inverserChaine("bonjour"));
  console.log(" compterCaracteres : ", compterCaracteres("hello"));
  console.log(
    " mettreMotsEnMajuscule : ",
    mettreMotsEnMajuscule("salut le monde")
  );

  const tableau = [4, 2, 7, 1];
  console.log(" trouverMaximum : ", trouverMaximum(tableau));
  console.log(" trouverMinimum : ", trouverMinimum(tableau));
  console.log(" sommeTableau : ", sommeTableau(tableau));
  console.log(
    " filtrerTableau (pairs) : ",
    filtrerTableau(tableau, (x) => x % 2 === 0)
  );

  console.log(" factorielle(5) : ", factorielle(5));
  console.log(" estNombrePremier(11) : ", estNombrePremier(11));
  console.log(" suiteFibonacci(6) : ", suiteFibonacci(6));
}
testFonctions();
