let estagio = 0; // 0: Semente, 1: Broto, 2: Crescendo, 3: Planta com Flor
let cliques = 0;
let maxCliques = 5; // Cliques necessários para mudar de fase

function setup() {
  createCanvas(400, 400);
}

function draw() {
  // Céu e Gramado
  background(135, 206, 235); // Céu azul
  fill(34, 139, 34); // Grama verde
  rect(0, 300, 400, 100);
  
  // Terra onde a semente está
  fill(139, 69, 19);
  ellipse(200, 310, 80, 20);

  // Instruções na tela
  fill(0);
  textSize(16);
  textAlign(CENTER);
  text("Clique na tela para regar a planta!", 200, 40);
  text("Regadas: " + cliques + " / " + maxCliques, 200, 70);

  // Desenha a planta de acordo com o estágio
  desenharPlanta();
}

function mousePressed() {
  cliques++;
  
  // Avança o estágio de crescimento
  if (cliques >= maxCliques) {
    cliques = 0;
    if (estagio < 3) {
      estagio++;
    } else {
      estagio = 0; // Reinicia o ciclo
    }
  }
}

function desenharPlanta() {
  push();
  rectMode(CENTER);
  
  if (estagio === 0) {
    // Semente na terra
    fill(101, 67, 33);
    ellipse(200, 305, 10, 15);
    fill(0);
    textSize(12);
    text("Estágio: Semente", 200, 350);
    
  } else if (estagio === 1) {
    // Pequeno broto
    stroke(0, 200, 0);
    strokeWeight(4);
    line(200, 300, 200, 270); // Caule
    
    noStroke();
    fill(0, 200, 0);
    ellipse(195, 270, 15, 10); // Folhinha esquerda
    text("Estágio: Broto", 200, 350);
    
  } else if (estagio === 2) {
    // Planta crescendo
    stroke(34, 139, 34);
    strokeWeight(6);
    line(200, 300, 200, 220); // Caule maior
    
    noStroke();
    fill(34, 139, 34);
    ellipse(190, 250, 20, 12); // Folhas
    ellipse(210, 235, 20, 12);
    text("Estágio: Crescimento", 200, 350);
    
  } else if (estagio === 3) {
    // Planta completa com Flor (Sucesso!)
    stroke(34, 139, 34);
    strokeWeight(6);
    line(200, 300, 200, 180); // Caule longo
    
    // Folhas
    noStroke();
    fill(34, 139, 34);
    ellipse(188, 240, 25, 15);
    ellipse(212, 210, 25, 15);
    
    // Pétalas da Flor
    fill(255, 215, 0); // Amarelo
    ellipse(180, 180, 30, 30);
    ellipse(220, 180, 30, 30);
    ellipse(200, 160, 30, 30);
    ellipse(200, 200, 30, 30);
    
    // Miolo da Flor
    fill(255, 69, 0); // Laranja
    ellipse(200, 180, 25, 25);
    
    fill(0, 100, 0);
    textSize(14);
    text("Pronto para a colheita sustentável!", 200, 130);
    text("Estágio: Planta Adulta", 200, 350);
  }
  pop();
}