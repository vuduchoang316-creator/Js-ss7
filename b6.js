let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P007-Đặng Văn G-Thủ môn",
];

const getShortestPlayerName = () =>{
    let shortestName = "";
    let minlength = Infinity;
    for (let i = 0 ; i < players.length ; i++){
        let array = players[i].split("-");
        let name = array[1]
        if(name.length < minlength){
            minlength = name.length;
            shortestName = name ;
        }
    }
    return shortestName;
}
console.log(getShortestPlayerName());

let length = +prompt("Nhập số lượng kí tự");
const countPlayersWithPositionLengthGreaterThan = (length) => {
    let count = 0;
    for (let i = 0 ; i < players.length ; i++){
        let array = players[i].split("-");
        let position = array[2];
        if(position.length > length){
            count++;
        }
    }
    return count;
}
console.log(countPlayersWithPositionLengthGreaterThan(length));
