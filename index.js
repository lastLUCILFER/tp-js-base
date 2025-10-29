
//montre la différence entre var, let et const, et comment la concaténation fonctionne avec des variables modifiables et constantes
var x = 5;
let y= 10;
const z=15;
y="he";
x="llo";
console.log(y+x);

console.log(z + x + y);


//illustration la différence de portée entre var (visible dans toute la fonction) et let (visible seulement dans le bloc où elle est déclarée)
function testScope(){
    if(true){
        var a = "var visible partout";
        let b = "let visible ici";
    }
    console.log(a);
    // console.log(b);
}
testScope();


//comparation d'une fonction classique et une fonction fléchée pour retourner un message de bienvenue à partir d'un nom fourni
function sayHello(name){
    return `Bonjour ${name}`;
}
const SH = (name) => `Bonjour ${name}`;


console.log(sayHello("hamid"));
console.log(SH("amine"));


/*Ce code montre l'utilisation de `this` dans une méthode d'objet pour accéder aux propriétés de l'objet et explique que les fonctions 
fléchées ne lient pas `this` de la même façon*/

const person ={
    name :"Sara",
    sayHello : function(){
        console.log("Bonjour" + this.name);
    },
    /* SH : () => {
        console.log("Bonjour" + this.name);
    },*/
};

person.sayHello();
// person.SH();


//illustre l'importation par défaut et nommée depuis un module externe et l'utilisation des fonctions et constantes importées
import mess, {PI, carre}  from "./mathUtils.js";
mess();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));


// Ce code montre différentes façons de modifier un tableau : ajouter, supprimer ou remplacer des éléments, et créer un nouveau tableau en utilisant l'opérateur spread

const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
//fruits.unshift("avocado");
//fruits.shift();
// fruits.pop();
fruits.splice(1,0,"avocado");
fruits.splice(1,1,"avoca");
const newf= [...fruits, "watermelon"];
console.log(fruits);
console.log(newf);


/* Ce code illustre l'utilisation des méthodes de tableau : map pour transformer les éléments, filter pour sélectionner certains éléments, 
reduce pour accumuler une valeur, find pour trouver un élément, et some/every pour tester des conditions sur les éléments
*/
const nums = [1, 2, 3, 4, 5];
console.log(nums.map(n => n * 2));
// console.log(nums.map(n => n/0));
console.log(nums.filter(n => n % 2 === 0));
// console.log(nums.filter(n => n % "2" === 0));
// console.log(nums.filter(n => n % "2" == 0));
console.log(nums.reduce((sum, n) => sum + n, 0));
console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));



// montre comment accéder aux propriétés d'un objet, utiliser la destructuration pour renommer une propriété et récupérer le reste des propriétés dans un nouvel objet
const user = { id: 1, name: "Ali", city: "Rabat" };
//const { name, city } = user;
console.log(`${user.name} habite à ${user.city}`);
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);


/* Ce code crée deux promesses : l'une qui se résout après 3 secondes avec un message, et l'autre qui exécute un console.log sans résolution,
 puis affiche les résultats des promesses avec .then()*/
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 3000);
});
const p1 = new Promise(() => {  setTimeout(()=> console.log("test"),2000);  }) 
p1.then(res => console.log(res));
p.then(console.log);


// Ce code récupère les utilisateurs depuis une API avec fetch et affiche les données, en gérant les erreurs avec try/catch
async function getUsers() {
  try {
     const res = fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => console.log(data));

  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();

/* Ce code montre l'utilisation des templates littéraux pour afficher un message, de l'opérateur spread pour étendre un tableau, 
et des paramètres rest pour additionner plusieurs nombres*/
const name1 = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name1}, il est ${hour}h`);

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));

// utilise l'opérateur de coalescence nulle (??) pour afficher "light" si settings.theme est null ou undefined
const settings = { theme: null };
console.log(settings.theme ?? "light");


// utilise l'opérateur optionnel ?. pour accéder en toute sécurité aux propriétés d'un objet, évitant les erreurs si une propriété n'existe pas
const user2 = { profile: { email: "amine@hjirt.com" } };
console.log(user2.profile?.email); 
console.log(user2.address?.city); 

console.log(user2.profile?.city);   



// filtre les produits non périmés et calcule le total des prix de tous les produits et des produits non périmés

const produits = [
    {nom:"milk",prix:4,expireDate:"2025-10-28"},
    {nom:"juce",prix:6,expireDate:"2025-10-10"},
    {nom:"eggs",prix:1.5,expireDate:"2025-11-20"}

];
 const today = new Date();
const validate = produits.filter(p => new Date(p.expireDate) > today);
const totalTousPr = produits.reduce((sum,pr) => sum + pr.prix,0);
const prNonExpire = validate.reduce((sum,pr) => sum + pr.prix,0);
console.log(validate);
console.log(totalTousPr);
console.log(prNonExpire);

