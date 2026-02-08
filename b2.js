let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E",
];
let newName;
 let newJerseyNumber;
let playerJerseyNumbers = [10, 7, 8, 9, 11];
/**
 * @description Hàm in thông tin cầu thủ
 */
const printTeamRoster = () => {
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. Mã cẩu thủ : ${playerIds[i]} - Tên cầu thủ : ${playerNames[i]} - áo số : ${playerJerseyNumbers[i]}`);
    }
}
/**
 * @description Hàm sửa thông tin cầu thủ
 * @param {*} playerId Mã cầu thủ
 * @param {*} newName Tên cầu thủ
 * @param {*} newJerseyNumber Số áo cầu thủ
 * @returns 
 */
const updatePlayerNameAndJersey = (playerId, newName, newJerseyNumber) => {
    let searchId = playerIds.indexOf(playerId);
    if (searchId !== -1) {
        newName = prompt("cập nhật lại tên:");
        newJerseyNumber = prompt("Cập nhật lại số áo");
        playerNames[searchId]=newName;
        playerJerseyNumbers[searchId] = newJerseyNumber;
        alert("Cập nhật thành công");
        printTeamRoster();
        return true;
        
    } else {
        alert("Không tìm thấy cầu thủ với mã này!")
        return false;
    }
}

let playerId = prompt("Nhập mã cầu thủ muốn cập nhật (vd : P001):");
const result = updatePlayerNameAndJersey(playerId, newName, newJerseyNumber);
console.log(result);
