/*Faça um algoritmo para ler um número indeterminado de dados, contendo cada um, 
a idade de um indivíduo. Seu programa deve calcular e 
imprimir a idade média deste grupo de indivíduos. 
O programa deve ser encerrado quando uma idade negativa for informada, e esta não deve ser
 considerada no cálculo da média. DICA: Observe que a saída de seu programa deve ter 
 duas casas decimais*/

let age,cont,sum;
age = parseInt(prompt("How old are you?"))
sum=0;
cont=0;

 while(age>=0){
    sum += age
    cont = cont + 1

    age= Number(prompt("How old are you?"))

 }

let average = (sum/cont).toFixed(2)

alert(average)