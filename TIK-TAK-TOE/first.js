// let marks = [34, 53, 4235,43 ,34, 53,]; 


// for( let idx = 0; idx < marks.length; idx++){
//     console.log(marks[idx]);
// }

// let idx = 0;

// while(idx < marks.length){
//     console.log(marks[idx]);
//     idx++;
// }

//      for-of

// let marks = [34, 53, 4235,43 ,34, 53,]; 
// for(let mark of marks){
//     console.log(mark)
// }

// let cities = ["hyderabad", "karachi", "lahore", "islamabad",  ];
 
// for(city of cities){
//     console.log(city.toUpperCase());
   
// }
//   console.log("these are the best cities ");
// let marks = [100, 80, 100, 100 ,100, 100,]; 
// let sum = 0;

// for(let val of marks){
//     sum= val;
// }
// let avg = sum / marks.length;
// console.log(avg);
// let marks = [ 85, 97, 44 , 37, 76 , 60];
 
// let sum = 0;
// for ( let val of marks){
//     sum += val;
// }
// let avg = sum / marks.length;




// console.log(`the average marks of the all students are ${avg}`); 

// let peice = [200, 300, 400, 400, 500, 700];

// let i = 0; 
 
// for( let val of  peice ){
//     console.log(`value at index  ${i} = ${val}`);

//     let offer = val / 10;

//     peice[i] = peice[i] - offer;
//     console.log(peice[i]);
//     i++;


  
    
// }
                         // loops problems

                        //  for(let  i= 0 ; i<=10 ; i++){
                        //     console.log(i);
                        //  }


//                       for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }

// }
//  let sum =0;
//           for(let i= 0; i<=10; i++ ){
//             sum+=i;

//           }
//           console.log(sum);
// let seq = 2;
// let i = 1;

// while (i <= 10) {
//     let square = i * i;
//     console.log(seq * square);
//     i++;
// }

// let sum =0;
// for(let i = 0; i<=10; i++){
//     sum+=i;
//     console.log(sum);
// }

// let items = [200, 400,500,600,220, 300,];
// for( val of items){
//   let offer =  val / 10;
//   let items = val - offer;
//     console.log(` wihtout discount ${val} and with discount ${items}`);
// }



// let heros = [" spiderman", "batman", "doctor strange"];

// heros.push("amaozon");


// console.log(heros);
                     
                //  funtioncs

            //    function myFunction(){
            //     console.log("we are kearning js ");
            //     console.lo("beleive me i am tired but iam not done yet because let me fall if i must fall the one i will become will catch me ")
            //    };


            // function live(msg){
            //     console.log(msg)

            // }
            // live("let me fall if i must fall the one i become will cathch me ")


            // function sum(x,y){
            //     console.log(x+y);
            // }

        //     function sum(x, y){
        //         let s = x + y;
              
        //         return s;
               
        //     }
        //  let val =    sum(2445,565);
        //  console.log(`this is the value i have get `,val);


        // sum function

    //    const sum = (x,y) =>{
    //       console.log(x+y);

    //     };

    //// multiply funtio

    // const mul = (a,b) =>{
    //     console.log(a*b);
    // }
           //print
        //    const print =() =>{
        //     console.log("hellow world i am programer rehman and the world is going to know me ")
        //    }


        // practice 

        // function checkvovels(str){
        //   let count =0;
        //     for(const char of str){

         
            
           
        // if(  char === "a" || char ==="e " || char ==="i" || char ==="o" || char ==="u "){
          
        //       count++
        // }
        //    }
        //    console.log(count);
 
        // }
        // function abc(){
        //     console.log("hacker bhai hacker")
        // }
        // function latter(abc){
        //     console.log(abc)
        // }


        // let  arr = ["karachi", "lahore", "islamabad","faislabad" ];
        
        //  arr.forEach( (val) => {
        //     console.log(val.toUpperCase());
            
        // });

    //    let arr = [1,2,3,4,5,6,7,8];

    //    arr.map((val) =>{
    //     console.log(val)
    //    })

    //    arr.forEach((val) => {
    //     console.log(val*val);

    //    })


                       // functions
//    function multi(x,y){
//     return x * y;
//    }

//   const mul = ( x , y) =>{
//    console.log( x * y)
//   }\
// console.log("hello !!");
// console.log(document.body.style.background = 'green');
// console.log("rehman ")

// let heading = document.getElementById("heading");
// console.dir(  heading  );
// let heading = document.getElementsByClassName("heading");
//    console.dir(heading);
//    console.log(heading);

// let element = document.querySelector("p");
// console.dir(element);

//  let h2 = document.querySelector("h2");
//   ;
//  console.dir(h2.innerText);

//  h2.innerText = h2.innerText + " "+"from apna collage ";


//  let h2 = document.querySelector("h2");

// console.dir(h2.innerText);

// // Update the <h2> text
// h2.innerText = h2.innerText + " " + h2.innerText + " from Apna College";



// let divs = document.querySelectorAll(".box"); // selects all elements with class "box"

// let idx =1;
// for ( div of divs ){
//     console.log(div.innertext);
//     div.innertext =  `new unique value of ${idx}`;
//     idx++;
// }
// div[0].innertext = " new unique value ";
// div[1].innertext = " new unique value ";
// div[2].innertext = " new unique value ";



// divs[0].innerText = "new unique value of one";
// console.log(divs[0]);
// divs[1].innerText = "other value name two";
// console.log(divs[0]);
// divs[0].innerText = "another last value for ";
// console.log(divs[0]);

// let divs = document.querySelector(".box");

// let idx = 1;
// for (div of divs) {
//     div.innerText = `new unique value ${idx}`;
//     idx++;
// }
// let divs = document.querySelectorAll(".box");

// let idx = 1;
// for (let div of divs) {
//     let p = div.querySelector("p"); // select the <p> inside each div
//     if (p) {
//         p.innerText = `new unique value ${idx}`;
//     }
//     idx++;
// }


// Select the first <p> element
// let para = document.querySelector("p");

// Get the value of the 'class' attribute
// let classValue = para.getAttribute("class");

// Print it to the console
// console.log(classValue);

// let para = document.querySelector("p");

// para.style.color = "green"
// let newBtn = document.createElement("button");
// newBtn.innerText = " java-btn";
// console.log(newBtn);
// let p = document.querySelector("p");
// p.after(newBtn);


// let heads = document.createElement("h1");

// heads.innerHTML = "<i>Hi, I am Rehman !!</i>";


// let div = document.querySelector("div");
// div.after(heads);

// let para = document.querySelector("p");
// para.remove();

// let newBTn = document.createElement("button");
// newBTn.innerText = "click me";
// newBTn.style.background = "red"
// newBTn.style.color = "white"
// console.log(newBTn);
// let div = document.querySelector("div");
// div.append(newBTn);
// let btn1 = document.querySelector("#btn1");
//  btn1.onclick = () => {
//     console.log("btn was clicked");
//     let a = 25 ;
//     a++;
//     console.log(a);
//  }
//  let box = document.querySelector(".box");
//  box.onmouseover = () => {
//     console.log("hover over the div ")
//  }
//  let div = document.querySelector("div");

// div.onmouseover = () => {
//   console.log("hover over the div");
// };


// let btn1 = document.querySelector(".btn1");

// btn1.addEventListener("click", () => {
//   console.log("button is clicked");
// });
// btn1.addEventListener("click", () => {
//   console.log("button is clicked - second time");
// });

            //  dark mode button 

// let modebtn = document.querySelector(".btn1");
// let body = document.querySelector("body");
// let currentMode = "light";

// modebtn.addEventListener("click", () => {
//   if (currentMode === "light") {
//     currentMode = "dark";
//     // document.querySelector("body").classList.add("dark");
//     body.classList.add("dark");
//     body.classList.remove("light")
//   } else {
//     currentMode = "light";
//     // document.querySelector("body").classList.add("light");
//     body.classList.add("light");
//     body.classList.remove("dark")
//   }
//   console.log(currentMode);
// });

// let boxes = document.querySelectorAll(".box");
// let resertbtn = document.querySelector(".reset")

// let turn0 = true;

// const winpatern = [
//     [0, 1, 2],
//      [0, 3, 6],
//       [0, 4, 8],
//        [1, 4, 7],
//         [2, 5, 8],
//          [2, 4, 6],
//           [3, 4, 5],
//            [6, 7, 8],

// ];

// boxes.forEach((box) => {
//     box.addEventlistener("click", () => {
//         console.log("box was clicked");
//     })
    
// });
//
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let newGameBtn = document.querySelector(".new-button")
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")

let turn0 = true;

const winpatern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const enableBoxes = () => {
  boxes.forEach(box => {
    box.disabled = false;
    box.innerText = "";
  });
};

const resetGame = () => {
  turn0 = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

const disabledboxes = () => {
  boxes.forEach(box => box.disabled = true);
};

const showWinner = (winner) => {
  msg.innerText = `🎉 Congratulations, Winner is ${winner}!`;
  msgContainer.classList.remove("hide");
  disabledboxes();

  // ✅ Auto-reset after 2 seconds
  setTimeout(() => {
    resetGame();
  }, 2000);
};

const showTie = () => {
  msg.innerText = `🤝 It's a Tie! Restarting the game...`;
  msgContainer.classList.remove("hide");
  disabledboxes();

  // ✅ Auto-reset after 2 seconds
  setTimeout(() => {
    resetGame();
  }, 2000);
};

const checkWinner = () => {
  let winnerFound = false;

  for (let pattern of winpatern) {
    let [a, b, c] = pattern;
    let pos1Val = boxes[a].innerText;
    let pos2Val = boxes[b].innerText;
    let pos3Val = boxes[c].innerText;

    if (pos1Val !== "" && pos1Val === pos2Val && pos2Val === pos3Val) {
      showWinner(pos1Val);
      winnerFound = true;
      break;
    }
  }

  // ✅ Only check tie if no winner found
  if (!winnerFound) {
    let allFilled = [...boxes].every(box => box.innerText !== "");
    if (allFilled) {
      showTie();
    }
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "0";
      turn0 = false;
    } else {
      box.innerText = "x";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

newGameBtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
