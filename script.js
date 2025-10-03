const score =  JSON.parse(localStorage.getItem('score')) || {
         wins: 0,
         losses: 0,
         tie: 0
      };

      updateScore();

       let result = '';

      function pickComputerMove() {
         const random = Math.random();    
         if(random >= 0 && random < 1/3 ) {
            computerMove = 'rock';
         }
         else if( random >= 1/3 && random < 2/3) {
            computerMove = 'paper';
         }
         else if (random >= 2/3 && random < 1) {
            computerMove = 'scissors';
         }

         return computerMove; 
   }

   function playerGame(playerMove) {
      computerMove = pickComputerMove();

      if(playerMove === 'scissors') {
         if(computerMove === 'rock') {
            result='you lose';
         }
         else if(computerMove === 'paper') {
            result = 'you win';
         }
         else {
            result='Tie';
         }

         if(result === 'you win') {
            score.wins += 1;
         }
         else if(result === 'you lose') {
            score.losses += 1;
         }
         else {
            score.tie +=1;
         }

         localStorage.setItem('score', JSON.stringify(score));
      }

      else if(playerMove === 'paper') {
        if(computerMove === 'rock') {
           result='you win';
        }
        else if(computerMove === 'paper') {
           result = 'Tie';
         }
         else {
            result='you lose';
         }

         if(result === 'you win') {
            score.wins += 1;
         }
         else if(result === 'you lose') {
            score.losses += 1;
         }
         else {
            score.tie +=1;
         }
      }

      else {
         if(computerMove === 'rock') {
         result='Tie';
      }
      else if(computerMove === 'paper') {
        result = 'you lose';
      }
      else {
        result='you win';
      }

       if(result === 'you win') {
            score.wins += 1;
         }
         else if(result === 'you lose') {
            score.losses += 1;
         }
         else {
            score.tie += 1;
         }
      }

      updateScore();

      document.querySelector('.js-result').innerHTML = result;
      document.querySelector('.js-moves').innerHTML = `
       You
      <img src="Images/${playerMove}-emoji.png" class="move-icon">
      <img src="Images/${computerMove}-emoji.png" class="move-icon"> Computer
      `;
   }

   function updateScore() {
      document.querySelector('.js-score').innerHTML = `wins: ${score.wins}, losses: ${score.losses}, Ties: ${score.tie}`;
   }