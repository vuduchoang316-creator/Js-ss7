const players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo"
];
let positions = [];
/**
 * @description Hàm trả về mảng chứa các vị rí cầu thủ 
 */
const getAllPositions = () =>{
    let position;
    for( let i =  0 ; i < players.length ; i ++){
        let array = players[i].split("-");
        position = array[2];
        if(players.includes(position)){
            alert("Vị trí này đã có trong mảng")
        }else {
            positions.push(position);
        }
    }
    return positions;
}
console.log(
        getAllPositions()
    );

const findPlayersWithLongestName = () => {
    let longestName = "";
    for ( let i = 0 ; i < players.length ; i++){
        let arrayName = players[i].split("-");
        let name = arrayName[1];
        if (name.length > longestName.length){
             longestName=name;
        }
    }
    return longestName;
}

console.log(findPlayersWithLongestName());

let letter = prompt("Nhập vào chữ cái đầu của tên").toLowerCase();
const countPlayersStartingWithLetter = (letter) =>{
    let count = 0;
    for (let i = 0 ; i < players.length ; i++){
        let arrayName = players[i].split("-");
        let name = arrayName[1].toLowerCase();

        if(name.includes(letter)){
            count++;
        }
    }
    return count;
}
console.log(countPlayersStartingWithLetter(letter));

