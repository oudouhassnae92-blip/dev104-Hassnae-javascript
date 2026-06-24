// ===== Variables globales =====
var tentatives = 0;
var MAX_TENTATIVES = 3;
var API_URL = 'https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire';

// ===== Au chargement de la page =====
window.onload = function() {
  // Si déjà connecté => aller au layout
  var userSession = sessionStorage.getItem('utilisateur');
  if (userSession) {
    window.location.href = 'layout.html';
    return;
  }

  // Remplir automatiquement si "Se rappeler de moi" était coché
  var savedUsername = localStorage.getItem('rememberUsername');
  var savedPassword = localStorage.getItem('rememberPassword');
  if (savedUsername && savedPassword) {
    document.getElementById('username').value = savedUsername;
    document.getElementById('password').value = savedPassword;
    document.getElementById('rememberMe').checked = true;
  }
};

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

// ===== Fonction LOGIN =====
function login() {
  var username = document.getElementById('username').value.trim();
  var password = document.getElementById('password').value.trim();
  var erreurs = [];

  // Validation
  if (username === '') {
    erreurs.push('Le nom d\'utilisateur est obligatoire.');
  }
  if (password === '') {
    erreurs.push('Le mot de passe est obligatoire.');
  }

  if (erreurs.length > 0) {
    afficherErreurs(erreurs);
    return;
  }

  // Appel API
  fetch(API_URL)
    .then(function(res) { return res.json(); })
    .then(function(utilisateurs) {
      console.log('Utilisateurs récupérés:', utilisateurs.length);
      var trouve = null;

      // Chercher l'utilisateur par pseudo ou email + mot de passe
      for (var i = 0; i < utilisateurs.length; i++) {
        var u = utilisateurs[i];
        console.log('Test:', u.pseudo, '|', u.email, '|', u.MotDePasse);
        if ((u.pseudo === username || u.email === username) && u.MotDePasse === password) {
          trouve = u;
          break;
        }
      }

      if (trouve) {
        // Connexion réussie
        afficherErreurs([]);
        sessionStorage.setItem('utilisateur', JSON.stringify(trouve));

    

        // Gérer "Se rappeler de moi"
        var rememberMe = document.getElementById('rememberMe').checked;
        if (rememberMe) {
          localStorage.setItem('rememberUsername', username);
          localStorage.setItem('rememberPassword', password);
        } else {
          localStorage.removeItem('rememberUsername');
          localStorage.removeItem('rememberPassword');
        }

        // Rediriger vers le layout
        window.location.href = 'layout.html';

      } else {
        // Mauvais identifiants
        tentatives++;
        var restantes = MAX_TENTATIVES - tentatives;

        if (tentatives >= MAX_TENTATIVES) {
          document.getElementById('btnLogin').disabled = true;
          afficherErreurs(['Compte bloqué : trop de tentatives échouées.']);
        } else {
          afficherErreurs([
            'Nom d\'utilisateur ou mot de passe incorrect.',
            'Tentatives restantes : ' + restantes
          ]);
        }
      }
    })
    .catch(function(err) {
      afficherErreurs(['Erreur de connexion au serveur. Réessayez plus tard.']);
      console.log(err);
    });
}