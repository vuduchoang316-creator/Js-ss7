let players = [
    "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P007-Đặng Văn G-Thủ môn"
];
let count=0;
const printTeamRoster = () =>{
    for(let i = 0 ; i < players.length ; i++){
        console.log(`${i+1} - ${players[i]}`);
    }
}
printTeamRoster();

let position = prompt("Nhập vị trí:");
const countPlayerByPostion = (players,position) =>{
    for(let i = 0 ; i < players.length ; i++){
        if(players[i].includes(position)){
            count++;
        }
    }
    console.log(`"${position}":${count}`);
}
countPlayerByPostion(players,position);
const hasGoalkeeper = () =>{
     for(let i = 0 ; i < players.length ; i ++){
        if(players[i].includes("Thủ môn")){
            return true;
        }
     }
     return false;
}
console.log(hasGoalkeeper());
