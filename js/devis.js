// Formulaire de devis : logique reprise telle quelle du site en ligne (devis.html).
// Affiche un champ « Précisez » quand « Autre » est choisi (Nature de l'opération, Vous êtes…).
  (function () {
    function bindAutre(selId, inpId) {
      var sel = document.getElementById(selId);
      var inp = document.getElementById(inpId);
      if (!sel || !inp) return;
      function toggle() {
        var autre = sel.value === "Autre";
        inp.style.display = autre ? "" : "none";
        inp.required = autre;
        if (!autre) inp.value = "";
      }
      sel.addEventListener("change", toggle);
      toggle();
    }
    bindAutre("nature", "nature-autre");
    bindAutre("role", "role-autre");
  })();

  // Catégorie SPS pré-calculée d'après le montant des travaux (modifiable par le client).
  // ≤ 400 000 € -> 3 ; 400 000–4 000 000 € -> 2 ; > 4 000 000 € -> 1.
  (function () {
    var montant = document.getElementById("montant");
    var cat = document.getElementById("categorie");
    var info = document.getElementById("cat-info");
    if (!montant || !cat) return;
    var touched = false;
    cat.addEventListener("change", function () { touched = true; });
    function calc() {
      var v = parseFloat((montant.value || "").replace(/[^0-9.]/g, ""));
      var c = !isFinite(v) || v <= 0 ? null : v <= 400000 ? 3 : v <= 4000000 ? 2 : 1;
      if (info) {
        info.textContent = c
          ? "Catégorie calculée d'après le montant des travaux : " + c + " (modifiable)."
          : "Calculée d'après le montant des travaux, modifiable.";
      }
      if (c && !touched) cat.value = "Catégorie " + c;
    }
    montant.addEventListener("input", calc);
    calc();
  })();

  // Case « Présence d'infrastructure » -> révèle le nombre d'étages en sous-sol.
  (function () {
    var infra = document.getElementById("infra");
    var wrap = document.getElementById("soussol-wrap");
    var inp = document.getElementById("soussol");
    if (!infra || !wrap) return;
    function toggle() {
      var on = infra.checked;
      wrap.style.display = on ? "" : "none";
      if (!on && inp) inp.value = "";
    }
    infra.addEventListener("change", toggle);
    toggle();
  })();

  // Recherche du maître d'ouvrage par SIRET OU nom (API publique
  // recherche-entreprises.api.gouv.fr, sans clé) → remplit raison sociale,
  // SIRET et adresse. Si un nom donne plusieurs résultats, on propose une liste.
  (function () {
    var input = document.getElementById("recherche");
    var btn = document.getElementById("siret-btn");
    var status = document.getElementById("siret-status");
    var results = document.getElementById("siret-results");
    var societe = document.getElementById("societe");
    var siret = document.getElementById("siret");
    var adresse = document.getElementById("adresse-moa");
    var lieu = document.getElementById("lieu");
    if (!input || !btn) return;

    function setStatus(msg, cls) {
      status.textContent = msg;
      status.className = "aide" + (cls ? " " + cls : "");
    }
    function clearResults() {
      results.innerHTML = "";
      results.hidden = true;
    }

    function fill(res) {
      var etab = (res.matching_etablissements && res.matching_etablissements[0]) || res.siege || {};
      var nom = res.nom_complet || res.nom_raison_sociale || "";
      if (nom && societe) societe.value = nom;
      if (etab.siret && siret) siret.value = etab.siret;
      if (etab.adresse && adresse) adresse.value = etab.adresse;
      var ferme = etab.etat_administratif && etab.etat_administratif !== "A";
      setStatus(
        "Entreprise retenue : " + (nom || "non renseigné") + (etab.adresse ? ", " + etab.adresse : "") +
        (ferme ? " (⚠ établissement signalé comme fermé)" : ""),
        ferme ? "warn" : "ok"
      );
      clearResults();
    }

    function renderChoices(list) {
      clearResults();
      list.forEach(function (res) {
        var etab = res.siege || {};
        var li = document.createElement("li");
        li.textContent = (res.nom_complet || res.nom_raison_sociale || "non renseigné") +
          (etab.libelle_commune ? ", " + etab.libelle_commune : "") +
          (etab.siret ? ", SIRET " + etab.siret : "");
        li.addEventListener("click", function () { fill(res); });
        results.appendChild(li);
      });
      results.hidden = list.length === 0;
      setStatus(list.length + " entreprise(s) trouvée(s) : choisissez dans la liste.");
    }

    async function lookup() {
      var q = (input.value || "").trim();
      var digits = q.replace(/[^0-9]/g, "");
      if (!q) {
        setStatus("Entrez un SIRET ou un nom d'entreprise.", "warn");
        input.focus();
        return;
      }
      var isSiret = digits.length === 14;
      btn.disabled = true;
      var label = btn.textContent;
      btn.textContent = "Recherche…";
      setStatus("Recherche en cours…");
      clearResults();
      try {
        var qParam = isSiret ? digits : q;
        var url = "https://recherche-entreprises.api.gouv.fr/search?q=" + encodeURIComponent(qParam) +
          "&page=1&per_page=" + (isSiret ? 1 : 6);
        var r = await fetch(url, { headers: { accept: "application/json" } });
        if (!r.ok) throw new Error("http");
        var data = await r.json();
        var list = (data && data.results) || [];
        if (!list.length) {
          setStatus("Aucune entreprise trouvée. Vous pouvez saisir les informations manuellement.", "warn");
          return;
        }
        if (isSiret || list.length === 1) fill(list[0]);
        else renderChoices(list);
      } catch (e) {
        setStatus("Recherche indisponible pour le moment : saisissez les informations manuellement.", "warn");
      } finally {
        btn.disabled = false;
        btn.textContent = label;
      }
    }

    btn.addEventListener("click", lookup);
    // Entrée = lancer la recherche (et non envoyer le formulaire).
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); lookup(); }
    });
    // Recherche auto dès qu'un SIRET de 14 chiffres est saisi / collé.
    input.addEventListener("change", function () {
      if ((input.value || "").replace(/[^0-9]/g, "").length === 14) lookup();
    });
  })();

  // Anti-robot : on horodate l'ouverture de la page dans le champ caché « _t ».
  // Le serveur rejette un envoi fait en moins de 3 secondes (un humain ne remplit
  // pas ce formulaire aussi vite). Posé au chargement, jamais remis à zéro ensuite.
  (function () {
    var t = document.getElementById("form-loadts");
    if (t) t.value = String(Date.now());
  })();

  // « Je ne sais pas encore » est exclusif des autres missions : le cocher décoche
  // les autres, et cocher une autre mission le décoche.
  (function () {
    var cases = document.querySelectorAll('input[name="Mission souhaitee"]');
    if (!cases.length) return;
    var nsp = null;
    Array.prototype.forEach.call(cases, function (c) {
      if (c.value === "Je ne sais pas encore") nsp = c;
    });
    if (!nsp) return;
    Array.prototype.forEach.call(cases, function (c) {
      c.addEventListener("change", function () {
        if (c === nsp) {
          if (nsp.checked) {
            Array.prototype.forEach.call(cases, function (o) { if (o !== nsp) o.checked = false; });
          }
        } else if (c.checked) {
          nsp.checked = false;
        }
      });
    });
  })();

  // Soumission du formulaire vers la fonction Graph (/api/devis) : envoi des
  // e-mails depuis contact@ag-prevention.com, puis redirection vers « Merci ».
  (function () {
    var form = document.getElementById("devis-form");
    var submit = document.getElementById("devis-submit");
    var status = document.getElementById("devis-status");
    if (!form) return;

    function setStatus(msg, cls) {
      status.textContent = msg || "";
      status.className = "aide" + (cls ? " " + cls : "");
    }

    // Contrôles AVANT envoi. Ils s'AJOUTENT au filtre serveur (api/devis/antispam.js),
    // ils ne le remplacent pas : un robot qui appelle la fonction directement est
    // arrêté côté serveur, ceux-ci guident surtout un vrai visiteur.
    var URL_RE = /(https?:\/\/|www\.)/i;
    function val(id) { var el = document.getElementById(id); return el ? (el.value || "").trim() : ""; }
    function missionCochee(v) {
      var ok = false;
      Array.prototype.forEach.call(form.querySelectorAll('input[name="Mission souhaitee"]'), function (c) {
        if (c.checked && c.value === v) ok = true;
      });
      return ok;
    }
    function validerSaisie() {
      // Nom du représentant : obligatoire et contenant des lettres.
      var nom = val("nom");
      if (!nom || !/[a-zà-ÿ]/i.test(nom)) {
        return { msg: "Indiquez le nom du représentant (il doit contenir des lettres).", focus: "nom" };
      }
      // SIRET : facultatif, mais s'il est rempli : 9 chiffres (SIREN) ou 14 (SIRET), espaces tolérés.
      var siretChiffres = val("siret").replace(/[\s.\-]/g, "");
      if (siretChiffres && !/^\d{9}$|^\d{14}$/.test(siretChiffres)) {
        return { msg: "Le SIRET doit comporter 9 chiffres (SIREN) ou 14 chiffres (SIRET).", focus: "siret" };
      }
      // Aucune adresse web dans les champs d'identité et d'adresse.
      var champs = [
        ["societe", "la raison sociale"],
        ["adresse-moa", "l'adresse du maître d'ouvrage"],
        ["nom", "le nom du représentant"],
        ["secteur", "le secteur d'activité"],
        ["lieu", "l'adresse du chantier"]
      ];
      for (var i = 0; i < champs.length; i++) {
        if (URL_RE.test(val(champs[i][0]))) {
          return { msg: "Merci de ne pas indiquer d'adresse web dans " + champs[i][1] + ".", focus: champs[i][0] };
        }
      }
      // Coordination SPS cochée : le montant des travaux doit être supérieur à 0.
      if (missionCochee("Coordination SPS")) {
        var montant = parseFloat(val("montant").replace(/[^0-9.]/g, ""));
        if (!isFinite(montant) || montant <= 0) {
          return { msg: "Pour une coordination SPS, indiquez le montant des travaux (supérieur à 0).", focus: "montant" };
        }
      }
      return null;
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault(); // (la validation « required » du navigateur a déjà eu lieu)

      // Contrôles de la page avant tout envoi (voir validerSaisie ci-dessus).
      var souci = validerSaisie();
      if (souci) {
        setStatus(souci.msg, "warn");
        var cible = document.getElementById(souci.focus);
        if (cible) cible.focus();
        return;
      }

      // Rassemble les champs (les cases multiples -> tableaux).
      var fd = new FormData(form);
      var data = {};
      fd.forEach(function (v, k) {
        if (k === "_honey") { data[k] = v; return; }
        if (data[k] !== undefined) {
          if (!Array.isArray(data[k])) data[k] = [data[k]];
          data[k].push(v);
        } else {
          data[k] = v;
        }
      });

      submit.disabled = true;
      var label = submit.textContent;
      submit.textContent = "Envoi en cours…";
      setStatus("Envoi de votre demande…");
      try {
        // Content-Type « text/plain » => requête simple, pas de préflight CORS.
        var r = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: JSON.stringify(data),
        });
        if (!r.ok) throw new Error("http " + r.status);
        window.location.href = "merci.html";
      } catch (err) {
        submit.disabled = false;
        submit.textContent = label;
        setStatus(
          "Désolé, l'envoi a échoué. Réessayez, ou écrivez-nous directement à contact@ag-prevention.com.",
          "warn"
        );
      }
    });
  })();
