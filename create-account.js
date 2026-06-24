var API_URL = 'https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire';

// ===== Afficher les erreurs =====
function afficherErreurs(erreurs) {
  var liste = document.getElementById('errorList');
  liste.innerHTML = '';
  for (var i = 0; i < erreurs.length; i++) {
    var li = document.createElement('li');
    li.textContent = erreurs[i];
    liste.appendChild(li);
  }
}

// ===== Afficher message succès =====
function afficherSucces(msg) {
  var liste = document.getElementById('errorList');
  liste.innerHTML = '';
  var li = document.createElement('li');
  li.textContent = msg;
  li.style.color = '#43d9ad';
  liste.appendChild(li);
}

// ===== Valider le mot de passe =====
function validerMotDePasse(mdp) {
  var erreurs = [];

  if (mdp.length < 8) {
    erreurs.push('Mot de passe : au moins 8 caractères.');
  }

  if (!/[A-Z]/.test(mdp)) {
    erreurs.push('Mot de passe : au moins une lettre majuscule (A-Z).');
  }

  if (!/[a-z]/.test(mdp)) {
    erreurs.push('Mot de passe : au moins une lettre minuscule (a-z).');
  }

  if (!/[0-9]/.test(mdp)) {
    erreurs.push('Mot de passe : au moins un chiffre (0-9).');
  }

  if (!/[^A-Za-z0-9]/.test(mdp)) {
    erreurs.push('Mot de passe : au moins un caractère spécial (!@#$%...).');
  }

  return erreurs;
}

// ===== Créer le compte =====
function creerCompte() {
  // Lire les valeurs
  var nom        = document.getElementById('nom').value.trim();
  var prenom     = document.getElementById('prenom').value.trim();
  var age        = document.getElementById('age').value.trim();
  var email      = document.getElementById('email').value.trim();
  var pseudo     = document.getElementById('pseudo').value.trim();
  var pays       = document.getElementById('pays').value.trim();
  var devise     = document.getElementById('devise').value.trim();
  var couleur    = document.getElementById('couleur').value;
  var motDePasse = document.getElementById('motDePasse').value;
  var confirmer  = document.getElementById('confirmerMDP').value;

  var erreurs = [];

  // Champs obligatoires
  if (nom === '')     erreurs.push('Le nom est obligatoire.');
  if (prenom === '')  erreurs.push('Le prénom est obligatoire.');
  if (age === '')     erreurs.push('L\'âge est obligatoire.');
  if (email === '')   erreurs.push('L\'email est obligatoire.');
  if (pseudo === '')  erreurs.push('Le pseudo est obligatoire.');
  if (pays === '')    erreurs.push('Le pays est obligatoire.');
  if (devise === '')  erreurs.push('La devise est obligatoire.');
  if (couleur === '') erreurs.push('La couleur est obligatoire.');
  if (motDePasse === '') erreurs.push('Le mot de passe est obligatoire.');

  // Validation mot de passe
  if (motDePasse !== '') {
    var erreursMDP = validerMotDePasse(motDePasse);
    for (var i = 0; i < erreursMDP.length; i++) {
      erreurs.push(erreursMDP[i]);
    }
  }

  // Confirmation mot de passe
  if (motDePasse !== '' && motDePasse !== confirmer) {
    erreurs.push('Les mots de passe ne correspondent pas.');
  }

  // Arrêter si erreurs
  if (erreurs.length > 0) {
    afficherErreurs(erreurs);
    return;
  }

  // Désactiver le bouton pendant l'envoi
  var btn = document.querySelector('button');
  btn.disabled = true;
  btn.textContent = 'Création en cours...';

  // Objet à envoyer — même structure que l'API existante
  var nouvelUtilisateur = {
    nom:        nom,
    prenom:     prenom,
    age:        age,
    email:      email,
    pseudo:     pseudo,
    Pays:       pays,
    Devise:     devise,
    couleur:    couleur,
    MotDePasse: motDePasse,
    admin:      false,
    avatar:     'https://i.pravatar.cc/150?u=' + pseudo,
    photo:      'https://loremflickr.com/640/480/people'
  };

  console.log('Envoi vers API:', JSON.stringify(nouvelUtilisateur));

  // POST vers MockAPI
  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nouvelUtilisateur)
  })
  .then(function(res) {
    console.log('Status HTTP:', res.status);
    if (!res.ok) {
      throw new Error('Erreur HTTP ' + res.status);
    }
    return res.json();
  })
  .then(function(data) {
    console.log('Réponse API:', data);
    // Succès — redirection vers login
    afficherSucces('Compte créé ! Redirection...');
    setTimeout(function() {
      window.location.href = 'index.html';
    }, 1500);
  })
  .catch(function(err) {
    console.error('Erreur:', err);
    afficherErreurs(['Impossible de créer le compte : ' + err.message]);
    // Réactiver le bouton
    btn.disabled = false;
    btn.textContent = 'Créer le compte';
  });
}