export const BASE_TEMPLATE1 = `<!doctype html>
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
.Preview-page1 {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
    background-color: aliceblue;
    padding: 50px 30px;
    border-radius: 20px;
}

    h1.popup-title1 {
      font-size: {{fontSize1}};
          word-break: break-word;

    }

p.popup-description1 {
    font-size: {{fontSize1}};
    text-align: center;
    display: flex;
    word-break: break-word;
}

button.popup-button1 {
    display: flex;
    width: fit-content;
    padding: 10px 20px;
    background-color: {{buttonColor1}};
    border: 2px solid #000;
    border-radius: 10px;
    font-size: {{fontSize1}};
    font-weight: 700;
    color: {{buttonTextColor1}};
    justify-content: center;
    cursor: pointer;
}
  </style>

  <body>
      <div class="Preview-page1 {{templateStyle1}} " style="background-color: {{backgroundColor1}};">
        <div class="logo1">
        <img src="{{logoUrl1}}" alt="Logo" style="max-width:100px; height:70px;"/>
</div>
        <h1 class="popup-title1">{{title1}}</h1>
        <p class="popup-description1">{{desc1}}</p>
        <button class="popup-button1">{{btn1}}</button>

          {{typographyStyles1}}

      </div>
  </body>
</html>`;