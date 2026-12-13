# Optimizing Chevron’s Refineries

A static project website for the Group 6 Modeling & Optimization final project. It compares the sweet-crude benchmark with optimized cases under 10 ppm and 8 ppm gasoline sulfur caps.

## Preview

Open `index.html` in a browser. The site uses local HTML, CSS, JavaScript, and images and requires no build or install.

## GitHub Pages

Add the contents of this folder to the root of a GitHub repository. In **Settings → Pages**, select **Deploy from a branch**, then select the branch containing the site and **/ (root)**. The entry point and `.nojekyll` are already in the publishing root.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Data and photo

- The scenario explorer displays precomputed outputs based on the `Model inputs` tab of the Group 6 Release 2.0 dataset. The benchmark and 10 ppm outputs match the final notebook. The 8 ppm scenario uses the same model and inputs with the lower cap.
- The charts use USD per day, metric tonnes per day, barrels per day, and ppm by mass. Crude shares use supply as the denominator. Fuel shares use each product’s sales cap.
- The model draws on Kutz et al. (2014), *Optimizing Chevron’s Refineries*. [INFORMS paper](https://pubsonline.informs.org/doi/10.1287/inte.2013.0727)
- The hero photo depicts the Valero refinery in Port Arthur, Texas. Carol M. Highsmith, Library of Congress, Prints and Photographs Division. [Archive record](https://www.loc.gov/pictures/item/2014633835/) · [Public-domain source](https://commons.wikimedia.org/wiki/File:Industrial-720706_640.jpg)
