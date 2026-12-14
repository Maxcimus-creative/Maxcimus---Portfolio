MAXCIMUS PORTFOLIO — QUICK START

OPEN THE WEBSITE
1. Extract this ZIP file.
2. Open the maxcimus_portfolio folder in Visual Studio Code.
3. Open index.html.
4. If you have the Live Server extension, right-click index.html and choose "Open with Live Server". Otherwise, double-click index.html to open it in your browser.

MAIN FILES
- index.html: website sections and navigation.
- styles.css: colors, fonts, spacing, layout, and mobile styling.
- script.js: your text, email, social links, education, skills, and all project titles/descriptions/photo paths.
- assets/maxcimus-cover.webp: the original Canva landing-page artwork.
- assets/projects/: all current portfolio images. Add new images here.

HOW TO ADD AN ARTWORK OR PHOTO
1. Copy the image into assets/projects/.
2. Open script.js.
3. Find the correct project list: illustrationProjects, photographyProjects, graphicDesignProjects, threeDProjects, or otherWorksProjects.
4. Copy an existing project object and paste it inside that list. Add a comma between project objects.
5. Change title, category, year, image, description, and tools.
6. Example image path: "assets/projects/my-new-photo.jpg".
7. Save the file and refresh the website.

HOW TO ADD 3D WORK
The threeDProjects list is currently empty because no Maya renders were included yet. Copy a render (PNG/JPG/WebP) into assets/projects/, then add a project object to threeDProjects in script.js.

HOW TO CHANGE THE WEBSITE TEXT
Edit the portfolio object near the top of script.js. Change introText, processText, outroText, email, socials, education, accolades, and skills. Do not edit the display code at the bottom unless you want to change how the website works.

HOW TO CHANGE THE LANDING ARTWORK
Replace assets/maxcimus-cover.webp with your new artwork using the same filename, or change the image path in index.html. The current cover is retained from the original project.

The website is a static HTML/CSS/JavaScript site. It does not require a database or paid framework. Publishing it online may require choosing a free static hosting provider.
