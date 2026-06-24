var API_URL = 'https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire';

// ===== Vérifier la session =====
window.onload = function() {
  var data = sessionStorage.getItem('utilisateur');
  
  if (data) {
    // Si l'utilisateur est connecté
    utilisateur = JSON.parse(data);
  } else {
    // Mode visiteur public (si non connecté)
    utilisateur = { 
      admin: false, 
      prenom: 'Visiteur', 
      nom: '', 
      couleur: '#ffffff' 
    };
  }

  // Appliquer les paramètres du visiteur ou de l'utilisateur
  document.body.style.backgroundColor = utilisateur.couleur || '#ffffff';
  document.getElementById('headerNom').textContent = utilisateur.prenom + ' ' + utilisateur.nom;

  construireMenu();
  afficherAccueil();
};



// ===== Déconnexion =====
function deconnecter() {
  sessionStorage.removeItem('utilisateur');
  window.location.href = 'index.html';
}

function construireMenu() {
  var pagesAdmin = [
    { id: 'accueil',           label: 'Accueil' },
    { id: 'voirProfil',        label: 'Mon Profil' },
    { id: 'modifierCouleur',   label: 'Modifier Couleur' },
    { id: 'listeUtilisateurs', label: 'Liste Utilisateurs' },
    { id: 'ajouterUtilisateur',label: 'Ajouter Utilisateur' },
    { id: 'demandesAdmin',     label: 'Demandes' }
  ];

  var pagesVisiteur = [
    { id: 'accueil',         label: 'Accueil' },
    { id: 'voirProfil',      label: 'Mon Profil' },
    { id: 'modifierCouleur', label: 'Modifier Couleur' },
    { id: 'mesDemandes',     label: 'Mes Demandes' }
  ];

  // دابا كنشوفو واش السيد Admin ولا غير Visiteur/زائر
  var pages = (utilisateur.admin === true) ? pagesAdmin : pagesVisiteur;

  var navbar  = document.getElementById('navbar');
  var sidebar = document.getElementById('sidebar');
  navbar.innerHTML  = '';
  sidebar.innerHTML = '';

  for (var i = 0; i < pages.length; i++) {
    (function(page) {
      // Navbar (horizontale)
      var aNav = document.createElement('a');
      aNav.href = '#';
      aNav.textContent = page.label;
      aNav.setAttribute('data-page', page.id);
      aNav.onclick = function(e) {
        e.preventDefault();
        naviguer(page.id);
      };
      navbar.appendChild(aNav);

      // Sidebar (verticale)
      var aSide = document.createElement('a');
      aSide.href = '#';
      aSide.textContent = page.label;
      aSide.setAttribute('data-page', page.id);
      aSide.onclick = function(e) {
        e.preventDefault();
        naviguer(page.id);
      };
      sidebar.appendChild(aSide);
    })(pages[i]);
  }
}

// ===== Navigation =====
function naviguer(pageId) {
  // Marquer le lien actif
  var liens = document.querySelectorAll('[data-page]');
  for (var i = 0; i < liens.length; i++) {
    liens[i].classList.remove('active');
    if (liens[i].getAttribute('data-page') === pageId) {
      liens[i].classList.add('active');
    }
  }

  // Afficher la bonne page
  if (pageId === 'accueil')            afficherAccueil();
  else if (pageId === 'voirProfil')        afficherProfil();
  else if (pageId === 'modifierCouleur')   afficherModifierCouleur();
  else if (pageId === 'listeUtilisateurs') afficherListeUtilisateurs();
  else if (pageId === 'ajouterUtilisateur') afficherAjouterUtilisateur();
  else if (pageId === 'mesDemandes')       afficherMesDemandes();
  else if (pageId === 'demandesAdmin')     afficherDemandesAdmin();
}

// ===== Utilitaire : écrire dans le content =====
function setContent(html) {
  document.getElementById('contentSection').innerHTML = html;
}

// ===== PAGE : Accueil =====
function afficherAccueil() {
  setContent(
    '<h2 class="page-title">Accueil</h2>' +
    '<p>Bienvenue, <strong>' + utilisateur.prenom + ' ' + utilisateur.nom + '</strong> !</p>' +
    '<p style="margin-top:10px; color:#555;">Vous êtes connecté en tant que ' +
    (utilisateur.admin ? '<strong>Administrateur</strong>' : 'Visiteur') + '.</p>'
  );
}

// ===== PAGE : Voir Mon Profil =====
function afficherProfil() {
  var u = utilisateur;
  setContent(
    '<h2 class="page-title">Mon Profil</h2>' +
    '<img src="' + u.avatar + '" class="profile-avatar" onerror="this.style.display=\'none\'" />' +
    '<div class="profile-grid">' +
      champ('Nom',      u.nom) +
      champ('Prénom',   u.prenom) +
      champ('Âge',      u.age) +
      champ('Email',    u.email) +
      champ('Pseudo',   u.pseudo) +
      champ('Pays',     u.Pays) +
      champ('Devise',   u.Devise) +
      champ('Couleur',  u.couleur) +
      champ('Admin',    u.admin ? 'Oui' : 'Non') +
    '</div>'
  );
}

function champ(label, valeur) {
  return '<div class="profile-item"><label>' + label + '</label><span>' + (valeur || '-') + '</span></div>';
}

// ===== PAGE : Modifier Couleur =====
function afficherModifierCouleur() {
  // Visiteur de moins de 15 ans => message
  if (!utilisateur.admin && parseInt(utilisateur.age) < 15) {
    setContent(
      '<h2 class="page-title">Modifier Couleur</h2>' +
      '<div class="msg-info">Vous devez avoir au moins 15 ans pour modifier votre couleur.</div>'
    );
    return;
  }

  var couleurs = ['red','blue','green','maroon','orange','purple','teal','navy','pink','gray'];
  var options = '<option value="">-- Choisir --</option>';
  for (var i = 0; i < couleurs.length; i++) {
    var sel = utilisateur.couleur === couleurs[i] ? ' selected' : '';
    options += '<option value="' + couleurs[i] + '"' + sel + '>' + couleurs[i] + '</option>';
  }

  setContent(
    '<h2 class="page-title">Modifier Couleur</h2>' +
    '<div class="form-inline">' +
      '<div class="form-group">' +
        '<label>Couleur actuelle :</label>' +
        '<span class="color-preview" id="previewCouleur" style="background:' + utilisateur.couleur + '"></span>' +
        '<span style="margin-left:8px;">' + utilisateur.couleur + '</span>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Nouvelle couleur :</label>' +
        '<select id="selectCouleur" onchange="previewColor()">' + options + '</select>' +
      '</div>' +
      '<button onclick="validerCouleur()" style="width:auto;padding:10px 28px;">Valider</button>' +
      '<p class="success-msg" id="msgCouleur"></p>' +
    '</div>'
  );
}

function previewColor() {
  var val = document.getElementById('selectCouleur').value;
  if (val) {
    document.getElementById('previewCouleur').style.background = val;
  }
}

function validerCouleur() {
  var nouvelleCouleur = document.getElementById('selectCouleur').value;
  if (!nouvelleCouleur) {
    document.getElementById('msgCouleur').style.color = '#c62828';
    document.getElementById('msgCouleur').textContent = 'Veuillez choisir une couleur.';
    return;
  }

  // Mettre à jour sessionStorage
  utilisateur.couleur = nouvelleCouleur;
  sessionStorage.setItem('utilisateur', JSON.stringify(utilisateur));

  // Changer la couleur de fond
  document.body.style.backgroundColor = nouvelleCouleur;

  // Appel API PUT
  fetch(API_URL + '/' + utilisateur.id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ couleur: nouvelleCouleur })
  })
    .then(function(res) { return res.json(); })
    .then(function() {
      document.getElementById('msgCouleur').style.color = '#2e7d32';
      document.getElementById('msgCouleur').textContent = 'Couleur modifiée avec succès !';
    })
    .catch(function(err) {
      console.log(err);
    });
}

// ===== PAGE : Liste Utilisateurs (Admin) =====
function afficherListeUtilisateurs() {
  setContent('<h2 class="page-title">Liste des Utilisateurs</h2><p>Chargement...</p>');

  fetch(API_URL)
    .then(function(res) { return res.json(); })
    .then(function(users) {
      var html = '<h2 class="page-title">Liste des Utilisateurs</h2>' +
        '<table><thead><tr>' +
          '<th>Nom</th><th>Prénom</th><th>Email</th><th>Admin</th><th>Actions</th>' +
        '</tr></thead><tbody>';

      for (var i = 0; i < users.length; i++) {
        var u = users[i];
        html += '<tr>' +
          '<td>' + u.nom + '</td>' +
          '<td>' + u.prenom + '</td>' +
          '<td>' + u.email + '</td>' +
          '<td>' + (u.admin ? 'Oui' : 'Non') + '</td>' +
          '<td>' +
            '<button class="btn-sm btn-info" onclick="afficherDetailsUtilisateur(\'' + u.id + '\')">Détails</button>' +
            '<button class="btn-sm" onclick="afficherModifierUtilisateur(\'' + u.id + '\')">Modifier</button>' +
            '<button class="btn-sm btn-danger" onclick="supprimerUtilisateur(\'' + u.id + '\')">Supprimer</button>' +
          '</td>' +
        '</tr>';
      }

      html += '</tbody></table>';
      setContent(html);
    })
    .catch(function(err) {
      setContent('<p style="color:red;">Erreur lors du chargement.</p>');
      console.log(err);
    });
}

// ===== PAGE : Détails Utilisateur =====
function afficherDetailsUtilisateur(id) {
  fetch(API_URL + '/' + id)
    .then(function(res) { return res.json(); })
    .then(function(u) {
      setContent(
        '<h2 class="page-title">Détails Utilisateur</h2>' +
        '<img src="' + u.avatar + '" class="profile-avatar" onerror="this.style.display=\'none\'" />' +
        '<div class="profile-grid">' +
          champ('Nom', u.nom) +
          champ('Prénom', u.prenom) +
          champ('Âge', u.age) +
          champ('Email', u.email) +
          champ('Pseudo', u.pseudo) +
          champ('Pays', u.Pays) +
          champ('Admin', u.admin ? 'Oui' : 'Non') +
        '</div>' +
        '<br><button onclick="afficherListeUtilisateurs()" style="width:auto;padding:8px 20px;">&#8592; Retour</button>'
      );
    })
    .catch(function(err) { console.log(err); });
}

// ===== PAGE : Modifier Utilisateur =====
function afficherModifierUtilisateur(id) {
  fetch(API_URL + '/' + id)
    .then(function(res) { return res.json(); })
    .then(function(u) {
      setContent(
        '<h2 class="page-title">Modifier Utilisateur</h2>' +
        '<div class="form-inline">' +
          '<div class="form-group"><label>Nom</label><input type="text" id="editNom" value="' + u.nom + '" /></div>' +
          '<div class="form-group"><label>Prénom</label><input type="text" id="editPrenom" value="' + u.prenom + '" /></div>' +
          '<div class="form-group"><label>Âge</label><input type="number" id="editAge" value="' + u.age + '" /></div>' +
          '<div class="form-group"><label>Email</label><input type="email" id="editEmail" value="' + u.email + '" /></div>' +
          '<button onclick="sauvegarderUtilisateur(\'' + u.id + '\')" style="width:auto;padding:10px 24px;">Sauvegarder</button>' +
          '<button onclick="afficherListeUtilisateurs()" style="width:auto;padding:10px 16px;background:#888;margin-left:8px;">Annuler</button>' +
          '<p class="success-msg" id="msgModif"></p>' +
        '</div>'
      );
    })
    .catch(function(err) { console.log(err); });
}

function sauvegarderUtilisateur(id) {
  var data = {
    nom:    document.getElementById('editNom').value.trim(),
    prenom: document.getElementById('editPrenom').value.trim(),
    age:    document.getElementById('editAge').value.trim(),
    email:  document.getElementById('editEmail').value.trim()
  };

  fetch(API_URL + '/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
    .then(function(res) { return res.json(); })
    .then(function() {
      document.getElementById('msgModif').textContent = 'Modifié avec succès !';
      setTimeout(function() { afficherListeUtilisateurs(); }, 1200);
    })
    .catch(function(err) { console.log(err); });
}

// ===== Supprimer Utilisateur =====
function supprimerUtilisateur(id) {
  if (!confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) return;

  fetch(API_URL + '/' + id, { method: 'DELETE' })
    .then(function() {
      afficherListeUtilisateurs();
    })
    .catch(function(err) { console.log(err); });
}

// ===== PAGE : Ajouter Utilisateur (Admin) =====
function afficherAjouterUtilisateur() {
  setContent(
    '<h2 class="page-title">Ajouter un Utilisateur</h2>' +
    '<div class="form-inline">' +
      '<div class="form-group"><label>Nom</label><input type="text" id="aNom" /></div>' +
      '<div class="form-group"><label>Prénom</label><input type="text" id="aPrenom" /></div>' +
      '<div class="form-group"><label>Âge</label><input type="number" id="aAge" /></div>' +
      '<div class="form-group"><label>Email</label><input type="email" id="aEmail" /></div>' +
      '<div class="form-group"><label>Pseudo</label><input type="text" id="aPseudo" /></div>' +
      '<div class="form-group"><label>Mot de passe</label><input type="password" id="aMDP" /></div>' +
      '<button onclick="ajouterUtilisateur()" style="width:auto;padding:10px 24px;">Ajouter</button>' +
      '<ul id="errorListAjout" class="error-list"></ul>' +
    '</div>'
  );
}

function ajouterUtilisateur() {
  var nom    = document.getElementById('aNom').value.trim();
  var prenom = document.getElementById('aPrenom').value.trim();
  var age    = document.getElementById('aAge').value.trim();
  var email  = document.getElementById('aEmail').value.trim();
  var pseudo = document.getElementById('aPseudo').value.trim();
  var mdp    = document.getElementById('aMDP').value;
  var erreurs = [];

  if (!nom)    erreurs.push('Nom obligatoire.');
  if (!prenom) erreurs.push('Prénom obligatoire.');
  if (!age)    erreurs.push('Âge obligatoire.');
  if (!email)  erreurs.push('Email obligatoire.');
  if (!pseudo) erreurs.push('Pseudo obligatoire.');
  if (!mdp)    erreurs.push('Mot de passe obligatoire.');

  var liste = document.getElementById('errorListAjout');
  liste.innerHTML = '';
  for (var i = 0; i < erreurs.length; i++) {
    var li = document.createElement('li');
    li.textContent = erreurs[i];
    liste.appendChild(li);
  }
  if (erreurs.length > 0) return;

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: nom, prenom: prenom, age: age, email: email, pseudo: pseudo, MotDePasse: mdp, admin: false })
  })
    .then(function(res) { return res.json(); })
    .then(function() {
      alert('Utilisateur ajouté avec succès !');
      afficherListeUtilisateurs();
    })
    .catch(function(err) { console.log(err); });
}

// ===== PAGE : Mes Demandes (Visiteur) =====
// Stockage local des demandes (localStorage par manque d'endpoint dédié)
function afficherMesDemandes() {
  var demandes = getDemandes();
  var mesDemandes = [];
  for (var i = 0; i < demandes.length; i++) {
    if (demandes[i].userId === utilisateur.id) mesDemandes.push(demandes[i]);
  }

  var html = '<h2 class="page-title">Mes Demandes</h2>' +
    '<div class="form-inline" style="margin-bottom:24px;">' +
      '<div class="form-group"><label>Titre</label><input type="text" id="dTitre" /></div>' +
      '<div class="form-group"><label>Description</label><input type="text" id="dDesc" /></div>' +
      '<button onclick="ajouterDemande()" style="width:auto;padding:9px 22px;">Ajouter une demande</button>' +
    '</div>';

  if (mesDemandes.length === 0) {
    html += '<div class="msg-info">Vous n\'avez pas encore de demandes.</div>';
  } else {
    html += '<table><thead><tr><th>Titre</th><th>Description</th><th>Statut</th><th>Action</th></tr></thead><tbody>';
    for (var i = 0; i < mesDemandes.length; i++) {
      var d = mesDemandes[i];
      var badge = '<span class="badge badge-attente">En attente</span>';
      if (d.statut === 'approuve') badge = '<span class="badge badge-approuve">Approuvée</span>';
      if (d.statut === 'rejete')   badge = '<span class="badge badge-rejete">Rejetée</span>';

      var btnAnnuler = '';
      if (d.statut === 'attente') {
        btnAnnuler = '<button class="btn-sm btn-danger" onclick="annulerDemande(' + d.id + ')">Annuler</button>';
      }

      html += '<tr><td>' + d.titre + '</td><td>' + d.description + '</td><td>' + badge + '</td><td>' + btnAnnuler + '</td></tr>';
    }
    html += '</tbody></table>';
  }

  setContent(html);
}

function ajouterDemande() {
  var titre = document.getElementById('dTitre').value.trim();
  var desc  = document.getElementById('dDesc').value.trim();
  if (!titre || !desc) { alert('Titre et description obligatoires.'); return; }

  var demandes = getDemandes();
  var newId = Date.now();
  demandes.push({ id: newId, userId: utilisateur.id, titre: titre, description: desc, statut: 'attente' });
  saveDemandes(demandes);
  afficherMesDemandes();
}

function annulerDemande(id) {
  var demandes = getDemandes();
  var nouvelles = [];
  for (var i = 0; i < demandes.length; i++) {
    if (demandes[i].id !== id) nouvelles.push(demandes[i]);
  }
  saveDemandes(nouvelles);
  afficherMesDemandes();
}

// ===== PAGE : Demandes Admin =====
function afficherDemandesAdmin() {
  var demandes = getDemandes();
  var html = '<h2 class="page-title">Gestion des Demandes</h2>';

  if (demandes.length === 0) {
    html += '<div class="msg-info">Aucune demande pour le moment.</div>';
  } else {
    html += '<table><thead><tr><th>Titre</th><th>Description</th><th>Statut</th><th>Actions</th></tr></thead><tbody>';
    for (var i = 0; i < demandes.length; i++) {
      var d = demandes[i];
      var badge = '<span class="badge badge-attente">En attente</span>';
      if (d.statut === 'approuve') badge = '<span class="badge badge-approuve">Approuvée</span>';
      if (d.statut === 'rejete')   badge = '<span class="badge badge-rejete">Rejetée</span>';

      html += '<tr>' +
        '<td>' + d.titre + '</td>' +
        '<td>' + d.description + '</td>' +
        '<td>' + badge + '</td>' +
        '<td>' +
          '<button class="btn-sm" style="background:#2e7d32;" onclick="changerStatut(' + d.id + ',\'approuve\')">Approuver</button>' +
          '<button class="btn-sm btn-danger" onclick="changerStatut(' + d.id + ',\'rejete\')">Rejeter</button>' +
        '</td>' +
      '</tr>';
    }
    html += '</tbody></table>';
  }

  setContent(html);
}

function changerStatut(id, statut) {
  var demandes = getDemandes();
  for (var i = 0; i < demandes.length; i++) {
    if (demandes[i].id === id) {
      demandes[i].statut = statut;
      break;
    }
  }
  saveDemandes(demandes);
  afficherDemandesAdmin();
}

// ===== Utilitaires Demandes (localStorage) =====
function getDemandes() {
  var data = localStorage.getItem('demandes');
  if (!data) return [];
  return JSON.parse(data);
}

function saveDemandes(demandes) {
  localStorage.setItem('demandes', JSON.stringify(demandes));
}