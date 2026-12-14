# foodex
A Pokédex-style web app for collecting Jacksonville Beaches restaurants. Mark places as tried, earn badges, filter by cuisine, and get recipes from TheMealDB API. Built with HTML, CSS and JavaScript.

Features

25 restaurants in Atlantic Beach, Neptune Beach and Jacksonville Beach, each with a numbered card
Mark as tried to track which places you've visited, with an Undo button
Saved progress that stays after you close or reload the page
Filters by cuisine and by tried or not tried
Progress bar and badges (First Bite, Regular, World Tour, Halfway There, Foodex Complete)
Pick for me chooses a random place you haven't tried yet
Cook it at home finds a related recipe from TheMealDB

Files

index.html -	The page layout: header, progress area, filters, recipe box and card area
style.css -	Colors, buttons, badges and the card layout
data.js	- The list of restaurants (name, cuisine, address, note and recipe search word)
script.js -	Everything interactive: drawing the cards, filters, badges, saving and the recipe lookup

How it works

Drawing the page: script.js keeps track of the current filters and the list of tried restaurants. Whenever one of those changes, updatePage() redraws the progress area and the cards.
Saving progress: the list of tried restaurants is saved with localStorage. Since localStorage only stores text, the list is converted with JSON.stringify() when saving and JSON.parse() when loading.
Recipes: clicking "Cook it at home" uses fetch() to search TheMealDB for the restaurant's recipeSearch word, then shows the first matching recipe. If nothing matches or the request fails, a message appears instead.

Built with

HTML
CSS
JavaScript
TheMealDB API
