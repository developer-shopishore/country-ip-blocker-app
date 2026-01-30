export const BASE_TEMPLATE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Live Preview</title>

   
  </head>
   <style>
    /* reset css start */
    h1,
    h2,
    h3,
    h4,
    h5,
    h6,
    p {
      margin: 0%;
    }

    /* reset css end */
.Preview-page {
    display: flex;
    width: fit-content;
    flex-direction: column;
    gap: 10px;
    align-items: center;
    background-color: aliceblue;
    padding: 50px 30px;
    border-radius: 20px;
}

    h1.popup-title {
      font-size: {{fontSize}};
          word-break: break-word;

    }

p.popup-description {
    font-size: {{fontSize}};
    text-align: center;
    display: flex;
    word-break: break-word;
}

button.popup-button {
    display: flex;
    width: fit-content;
    padding: 10px 20px;
    background-color: {{buttonColor}};
    border: 2px solid #000;
    border-radius: 10px;
    font-size: {{fontSize}};
    font-weight: 700;
    color: {{buttonTextColor}};
    justify-content: center;
    cursor: pointer;
}
    
  </style>

  <body>
  <div class="popup-wrapper" {{viewMode}}>
      <div class="Preview-page {{templateStyle}} " style="background-color: {{backgroundColor}};">
        <div class="logo">
        <img src="{{logoUrl}}" alt="Logo" style="max-width:100px; height:70px;"/>
</div>
        <h1 class="popup-title">{{title}}</h1>
        <p class="popup-description">{{desc}}</p>
        <button class="popup-button">{{btn}}</button>

          {{typographyStyles}}

      </div>
      </div>
      </body>
</html>`;