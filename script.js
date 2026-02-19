'use strict';

/* =========================
   On load: meet requirements
   - Filter menu should appear only after clicking the button
   - Add New form should appear only after clicking the button
========================= */
document.addEventListener('DOMContentLoaded', () => {
    const filterForm = document.getElementById('filterContent');
    const newForm = document.getElementById('newContent');

    if (filterForm) filterForm.style.display = 'none'; // required: menu appears on click
    if (newForm) newForm.style.display = 'none';       // already hidden in CSS, but enforce

    // Optional: if nothing is selected, default to Opinion so the new article has a type
    const opinionRadio = document.getElementById('opinionRadio');
    const recipeRadio = document.getElementById('recipeRadio');
    const lifeRadio = document.getElementById('lifeRadio');
    if (opinionRadio && recipeRadio && lifeRadio) {
        if (!opinionRadio.checked && !recipeRadio.checked && !lifeRadio.checked) {
            opinionRadio.checked = true;
        }
    }
});

/* =========================
   Toggle menus
========================= */
function showFilter() {
    const filterForm = document.getElementById('filterContent');
    if (!filterForm) return;

    const isHidden = (getComputedStyle(filterForm).display === 'none');
    filterForm.style.display = isHidden ? 'block' : 'none';
}

function showAddNew() {
    const newForm = document.getElementById('newContent');
    if (!newForm) return;

    const isHidden = (getComputedStyle(newForm).display === 'none');
    // Your CSS for #newContent is built for flex layout
    newForm.style.display = isHidden ? 'flex' : 'none';
}

/* =========================
   Filtering
   - checkbox IDs: opinionCheckbox, recipeCheckbox, updateCheckbox
   - article classes: opinion, recipe, update
========================= */
function filterArticles() {
    const opinionOn = document.getElementById('opinionCheckbox')?.checked ?? true;
    const recipeOn  = document.getElementById('recipeCheckbox')?.checked ?? true;
    const updateOn  = document.getElementById('updateCheckbox')?.checked ?? true;

    const articles = document.querySelectorAll('article.opinion, article.recipe, article.update');

    articles.forEach(a => {
        if (a.classList.contains('opinion')) a.style.display = opinionOn ? 'block' : 'none';
        if (a.classList.contains('recipe'))  a.style.display = recipeOn  ? 'block' : 'none';
        if (a.classList.contains('update'))  a.style.display = updateOn  ? 'block' : 'none';
    });
}

/* =========================
   Add New Article
   - title input: inputHeader
   - text area: inputArticle
   - radios: opinionRadio, recipeRadio, lifeRadio
   - container: #articlesList (fallback: first #articlesArea)
   - structure must match existing articles exactly:
     <article class="TYPE" id="aN">
        <span class="marker">LABEL</span>
        <h2>TITLE</h2>
        <p>TEXT</p>
        <p><a href="moreDetails.html">Read more...</a></p>
     </article>
========================= */
function addNewArticle() {
    const titleEl = document.getElementById('inputHeader');
    const textEl  = document.getElementById('inputArticle');

    const title = (titleEl?.value ?? '').trim();
    const text  = (textEl?.value ?? '').trim();

    if (!title || !text) {
        alert('Please enter both a Title and Text.');
        return;
    }

    // Determine type based on radios
    const isOpinion = document.getElementById('opinionRadio')?.checked;
    const isRecipe  = document.getElementById('recipeRadio')?.checked;
    const isLife    = document.getElementById('lifeRadio')?.checked;

    let typeClass = 'opinion';
    let labelText = 'Opinion';

    if (isRecipe) {
        typeClass = 'recipe';
        labelText = 'Recipe';
    } else if (isLife) {
        typeClass = 'update';       // IMPORTANT: existing class is "update"
        labelText = 'Update';       // IMPORTANT: existing label uses "Update"
    } else if (isOpinion) {
        typeClass = 'opinion';
        labelText = 'Opinion';
    }

    // Find the list container that currently holds the articles
    const container =
        document.getElementById('articlesList') ||
        document.getElementById('articlesArea') ||
        document.querySelector('#showArea');

    if (!container) return;

    // Generate the next article id (a1, a2, ...)
    const existing = document.querySelectorAll('article[id^="a"]').length;
    const newId = `a${existing + 1}`;

    const article = document.createElement('article');
    article.className = typeClass;
    article.id = newId;

    const span = document.createElement('span');
    span.className = 'marker';
    span.textContent = labelText;

    const h2 = document.createElement('h2');
    h2.textContent = title;

    const pText = document.createElement('p');
    pText.textContent = text;

    const pLink = document.createElement('p');
    const a = document.createElement('a');
    a.href = 'moreDetails.html';
    a.textContent = 'Read more...';
    pLink.appendChild(a);

    article.appendChild(span);
    article.appendChild(h2);
    article.appendChild(pText);
    article.appendChild(pLink);

    // Append to the same parent that holds the other <article> cards
    // Prefer the direct article container if present
    const articleParent =
        document.getElementById('articlesList') ||
        document.getElementById('articlesArea') ||
        container;

    articleParent.appendChild(article);

    // Clear inputs
    if (titleEl) titleEl.value = '';
    if (textEl) textEl.value = '';

    // Apply current filters so it hides/shows correctly immediately
    filterArticles();
}
