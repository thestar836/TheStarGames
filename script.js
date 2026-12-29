
const search = document.getElementById("search");

if (search) {
  search.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      const query = search.value.trim().toLowerCase();

      const pages = {
        "home": "index.html",
        "gaming": "games.html",
        "games": "games.html",
        "info": "info.html",
        "gzp": "gzp.html",
        "community": "community.html",
        "updates": "updates.html",
        "fun zone": "fun.html",
        "star tycoon": "https://star-tycoon-play.base44.app/"
      };

      if (pages[query]) {
        window.location.href = pages[query];
      } else if (query) {
        alert("We couldn't find that page. Try another search!");
      }
    }
  });
}

