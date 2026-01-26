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
    section#live-previwe {
      display: flex;
      width: fit-content;
      margin: auto;
      flex-direction: column;
      gap: 10px;
      background-color: aliceblue;
      padding: 50px 30px;
      border-radius: 10px;
    }

  

    .Preview-page {
      display: flex;
      max-width: 100%;
      width: 100%;
      flex-direction: column;
      gap: 10px;
      align-items: center;
    }

    h1.title {
      font-size: 35px;
      color: #1a1a1a;
    }

    p.desc {
      font-size: 20px;
      color: #1a1a1a;
      text-align: center;
    }

    button.btn {
      display: flex;
      width: fit-content;
      padding: 20px 100px;
      background-color: #10b981;
      border: none;
      border-radius: 10px;
      font-size: 15px;
      font-weight: 700;
      color: #fff;
    }
  </style>

  <body>
    <section id="live-previwe" class="live-previwe">
      <div class="Preview-page" style="background-color: {{backgroundColor}}; color: {{textColor}};">
        <div class="logo"></div>
        <h1 class="title" style="font-size: {{fontSize}}">{{title}}</h1>
        <p class="desc" style="font-size: {{fontSize}}">{{desc}}</p>
        <button class="btn" style="background-color: {{buttonColor}}; color: {{buttonTextColor}}">{{btn}}</button>
      </div>
    </section>
  </body>
</html>`;