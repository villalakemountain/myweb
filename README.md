# Villa Lake Mountain Project
Design file (Figma) - https://www.figma.com/design/Ductl4dn4dSqI0TbOJen35/Villa-lake-mountain-wireframes?node-id=79-98&t=yQNYTEyAUOBfHhWk-1

### Guide for developers
1.  Clone the project
2.  Run `npm install` command in the root folder to install dependencies
3.  `npm run dev` to start the project

### Branch naming convention
Use following naming convention when creating branches

`<your-name>/feat/ticket-no`

If it is a bug fix use `fix` instead of `feat` (feat means feature)

eg: `pavan/feat/20` or `pavan/fix/11 `

Current Domain : <a>https://villalakemountain.netlify.app/</a>

### Editing content
Text and photos are in `content/*.json` and `public/images`. The client edits them at https://app.pagescms.org (see [EDITING-GUIDE.md](EDITING-GUIDE.md)).

- The editing forms are set up in `.pages.yml`. If you rename a field, change it in `.pages.yml`, `content/` and the component.
- Every save is a commit to `main`, which republishes the site. Run `git pull` before you start work.
- `shrink-images.js` shrinks large photos during `npm run build`. The originals are not changed.
