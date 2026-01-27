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

    h1.title {
      font-size: {{fontSize}};
      color:{{textColor}};
          word-break: break-word;

    }

p.desc {
    font-size: {{fontSize}};
    color: {{textColor}};
    text-align: center;
    display: flex;
    word-break: break-word;
}

button.btn {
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
}
  </style>

  <body>
      <div class="Preview-page {{templateStyle}}" style="background-color: {{backgroundColor}};">
        <div class="logo">
        <img src="{{logoUrl}}" alt="Logo" style="max-width:100%;"/>
</div>
        <h1 class="title">{{title}}</h1>
        <p class="desc">{{desc}}</p>
        <button class="btn">{{btn}}</button>
      </div>
  </body>
</html>`;