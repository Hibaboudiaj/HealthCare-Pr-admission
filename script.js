//Crée un tableau vide qui va stocker tous les rendez-vous ajoutés par l'utilisateur.
let myarray = [];

// # --> kandiroha bach n3yto 3la wahed element f html 3ndo id ;
// . --> kandiroha bach n3yto 3la wahed element f html 3ndo class ;
// h1/ h2/ p/ --> kandiroha bach n3yto 3la wahed element f html b tag daylo ( katkhdem ghir mea querySelector !!!) ;

// document --> howa whaed object f js kay3tin bzf dyal les fonctions li  n9edro nteb9ohom 3la html file li linked b js file fen hna khdamin
const nameEl = document.querySelector("#name");
const prenomEl = document.querySelector("#Prenom");
const teleEl = document.querySelector("#tele");
const emailEl = document.querySelector("#Email");
const motifEl = document.querySelector("#Motif");
const dateEl = document.querySelector("#Date");
const button = document.querySelector("#btn");
const tablebody = document.querySelector("#tableauBody");
const Ajouter = document.querySelector(".btn");
let p = document.querySelector("#message");

// hna fen kandiro validation dyal les champs dyal form 9bel manzidioh f array dyalna;

// addEventListener --> katrebt lina event dyal click wla mouseon (events...),  b wahed function li kandiroha as a second parametre dyal addEventListener ;

Ajouter.addEventListener("click", function (e) {
  // e.preventDefault() --> kathyed lina telechargment dyal la page (reload )  ;
  e.preventDefault();

  // hna derna declaration dyal chek bach nkhezno hadok values dyal lea champs li yajin mn form ;

  let chek = {
    nome: nameEl.value,
    prenom: prenomEl.value,
    tele: teleEl.value,
    email: emailEl.value,
    motif: motifEl.value,
    date: dateEl.value,
  };

  // hna kandiro validation dyal les champs (kanchofo values dyalhom wach khawya 9bel manzidohom) ;

  if (
    nameEl.value == "" ||
    prenomEl.value == "" ||
    teleEl.value == "" ||
    emailEl.value == "" ||
    motifEl.value == "" ||
    dateEl.value == ""
  ) {
    // textContent --> hna kan3emro  hadik paragraph b wahed text dyal error !
    p.textContent = "Remplir tous les champ.";
  } else {
    myarray.push(chek);
    // hna nadiro text dyal success f paragraph ;

    p.textContent = "Dommande Ajouter Avec Seccès";
    // kand3awdo ndiro afficher l tableau bach ybano hta hadok changes li zedna !! ;

    Afficher();
  }
  // console.log(myarray);
});

// had function kadir loop 3la array

function Afficher() {
  // let element = document.querySelector (".class") ;
  // element.textContent = "<p>Hello every1 !</p>" ---> <p>Hello every1 !</p> ;
  // element.innerHTML = "<p>Hello every1 !</p>" ---> Hello every1 ! ;

  //innerHTML -->  kankhwiw table kamel mn lowel 3ad kandiro contenu a 0 bach dema table yb9a up to date l hadok changes li kaydaro
  tablebody.innerHTML = "";
  if (myarray.length == 0) {
    tablebody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; font-weight: 600">
          Aucun Rendez-Vous Ajouté Pour L'instant
        </td>
      </tr>
    `;
  } else {
    myarray.forEach((elm, index) => {
      // elem f had lhala kay3ni kola element f table (myarray)
      // index howa index dyal kola element f table (mayarray) ; (index f had cas ghadi ybda mn zero ) ;

      // hna handiro create l wahed element jdid li howa table row (tr) bach n3emroh b datal i jaya mn table w nzidoha ka row f table dyalna
      let tr = document.createElement("tr");
      // `${variable}` ---> kaykhliwk dir wahed variable west string blama dir concatination ;

      tr.innerHTML = `
      <td>${elm.nome}</td>
      <td>${elm.prenom}</td>
      <td>${elm.tele}</td>
      <td>${elm.email}</td>
      <td>${elm.motif}</td>
      <td>${elm.date}</td>
      <td><span class="material-symbols-outlined deleteBtn"
      onclick = "deleteItem(${index})">
    delete
    </span></td>
      `;

      // appenChild --> kandiroha bach nzido wahed element (kaykon howa child ) f west dyal element akhor ( kaykon howa parent)
      tablebody.appendChild(tr);
    });
  }
}
function deleteItem(index) {
  myarray.splice(index, 1);
  // hna derna call l function dyal afficher bach mli ndiro delete l chi element yw9e3 update l tableau w nchofo changes li we93o ;

  Afficher();
}

// hna kandiro call l function dyal afficher , bach nchofo table lmera lowla be3d mandiro run l project dyalna !!
Afficher();

// const arr = [
//   {
//     name: "hiba",
//     age: 20,
//   },
//   {
//     name: "malak",
//     age: 18,
//   },
//   {
//     name: "imane",
//     age: 21,
//   },
// ];
// for (let i = 0; i < arr.length; i++) {
//   const element = arr[i].name;
//   console.log(element); // hiba ;
// }
