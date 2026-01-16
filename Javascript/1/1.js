/*Escreva um programa que recebe um número real referente a uma medida em metros e
  imprima esta medida em: pés, jardas e milhas. Considere que um pé equivale 
 à 0.3048 metros; Uma jarda equivale à 0.9144 metros; Uma milha equivale à 
 1604.38 metros. Nessa questão, você deverá imprimir uma resposta 
 de saída abaixo da outra. Para isso, use o comando +"\n" 
 dentro do alert( ), exatamente no final do texto que você vai escrever. 
 Por exemplo: alert("alo mundo"+"\n"); que vai exibir a frase seguida de 
 um pulo de linha, tal como o efeito do ENTER. Para esse solução, você 
 deve usar um único comando alert( ).*/

let NumberMeters = Number(prompt("Enter a number"));
let NumberFoot, NumberYards,NumberMile; 

NumberFoot = (NumberMeters/0.3048).toFixed(3)
NumberYards = (NumberMeters/0.9144).toFixed(3)
NumberMile = (NumberMeters/1604.38).toFixed(3)

alert("Meters: "+NumberMeters+"\n"+"Foot: "+NumberFoot+"\n"+"Yards: "+NumberYards+"\n"+"Miles: "+NumberMile);

