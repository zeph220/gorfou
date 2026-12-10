(function () {
	var SITE_DB = "REMPLACE-MOI";

	function nomPage() {
		var chemin = location.pathname.split("/").pop();
		return chemin === "" ? "index.html" : decodeURIComponent(chemin);
	}

	function logVisite() {
		try {
			if (!SITE_DB || SITE_DB.indexOf("REMPLACE-MOI") !== -1) return;
			var page = nomPage();
			var base = SITE_DB + "/vues";
			fetch(base + "/pages/" + page + ".json")
				.then(function (r) {
					return r.json();
				})
				.then(function (n) {
					return fetch(base + "/pages/" + page + ".json", {
						method: "PUT",
						body: JSON.stringify((typeof n === "number" ? n : 0) + 1)
					});
				})
				.catch(function () {});
			fetch(base + "/visites.json", {
				method: "POST",
				body: JSON.stringify({ page: page, date: new Date().toISOString() })
			}).catch(function () {});
		} catch (e) {}
	}

	window.lireVues = function () {
		return fetch(SITE_DB + "/vues.json").then(function (r) {
			return r.json();
		});
	};

	logVisite();
})();
