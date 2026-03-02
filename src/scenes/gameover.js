import k from "../kaplatCtx.js";

export default function gameover(citySfx){
    citySfx.paused=true;
    let bestscore=k.getData("best-score");
    const currentscore=k.getData("current-score");

    const rankGrades=["F","E","D","C","B","A","S"];
    const rankValues=[50,80,100,200,300,400,500];

    let currentrank="F";
    let bestrank="F";

    for (let i = 0; i < rankValues.length; i++) {
        if(rankValues[i]<currentscore){
            currentrank=rankGrades[i];
        }
        if(rankValues[i]<bestscore){
            bestrank=rankGrades[i];
        }
        
    }
    if(bestscore<currentscore){
        k.setData("best-score",currentscore);
        bestscore=currentscore;
        bestrank=currentrank;
    }
    k.add([
    k.text("GAME OVER", { font: "mania", size: 96 }),
    k.anchor("center"),
    k.pos(k.center().x, k.center().y - 300),
  ]);

  k.add([
    k.text(`BEST SCORE : ${bestscore}`, {
      font: "mania",
      size: 64,
    }),
    k.anchor("center"),
    k.pos(k.center().x - 400, k.center().y - 200),
  ]);
  k.add([
    k.text(`CURRENT SCORE : ${currentscore}`, {
      font: "mania",
      size: 64,
    }),
    k.anchor("center"),
    k.pos(k.center().x + 400, k.center().y - 200),
  ]);

  const bestRankBox = k.add([
    k.rect(400, 400, { radius: 4 }),
    k.color(0, 0, 0),
    k.area(),
    k.anchor("center"),
    k.outline(6, k.Color.fromArray([255, 255, 255])),
    k.pos(k.center().x - 400, k.center().y + 50),
  ]);

  bestRankBox.add([
    k.text(bestrank, { font: "mania", size: 100 }),
    k.anchor("center"),
  ]);

  const currentRankBox = k.add([
    k.rect(400, 400, { radius: 4 }),
    k.color(0, 0, 0),
    k.area(),
    k.anchor("center"),
    k.outline(6, k.Color.fromArray([255, 255, 255])),
    k.pos(k.center().x + 400, k.center().y + 50),
  ]);

  currentRankBox.add([
    k.text(currentrank, { font: "mania", size: 100 }),
    k.anchor("center"),
  ]);

  k.wait(1, () => {
    k.add([
      k.text("Press Space/Click/Touch to Play Again", {
        font: "mania",
        size: 64,
      }),
      k.anchor("center"),
      k.pos(k.center().x, k.center().y + 350),
    ]);
    k.onButtonPress("jump", () => k.go("game"));
  });

}