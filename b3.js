let players = [];
let n = prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng");
let textPosition;
let position;
let playerName;
let playerId;
let info;
/**
 * @description Hàm thêm thông tin cầu thủ
 * @param {*} playerName Tên cầu thủ
 * @param {*} position Vị trí cầu thủ chơi
 */
const pushPlayer = (playerId,playerName, position) => {
    for (let i = 0; i < n; i++) {
        playerId = prompt("Nhập mã cầu thủ");
        playerName = prompt("Tên cầu thủ");
        position = +prompt("Vị trí cầu thủ (chọn số: 1=Thủ môn, 2=Hậu vệ, 3=Tiền vệ, 4=Tiền đạo → chuyển thành chuỗi)");
        switch (position) {
            case 1:
                textPosition = "Thủ môn";
                break;
            case 2:
                textPosition = "Hậu vệ";
                break;
            case 3:
                textPosition = "Tiền vệ";
                break;
            case 4:
                textPosition = "Tiền đạo";
                break;

            default:
                break;
        }
        info = `${playerId}-${playerName}-${textPosition}`;
         players.push(info);
    }
   
    
}
/**
 * @description Hàm in thông tin cầu thủ
 */
const printTeamRoster = () =>{
    for(let i = 0 ; i < players.length ; i++){
        console.log(players[i]); 
    }
}

pushPlayer( playerId,playerName, position);
printTeamRoster();
