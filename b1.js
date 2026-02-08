let playerIds=[];
let playerPositions=[];
let idPlay;
let club = prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");

for(let i = 0 ; i < club ; i++){
    do {
         idPlay = prompt("Nhập mã cầu thủ");
        
        if(playerIds.includes(idPlay)){
            alert("Mã này đã có trong danh sách");
            continue;
        }
        break; 
        
    } while (true);
    playerIds.push(idPlay);

    let position = +prompt("Nhập vị trí cầu thủ (chọn số: 1=Thủ môn, 2=Hậu vệ, 3=Tiền vệ, 4=Tiền đạo) :");
    let textPosition;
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
    playerPositions.push(textPosition);
}

const printTeamRoster = () =>{
    for (let i = 0 ; i < playerIds.length ; i++){
        console.log(`${i+1}. ${playerIds[i]} - ${playerPositions[i]}`); 
    }
}

const findPlayersByPosition = (findPlayer) =>{
    let searchPlayer = playerPositions.indexOf(findPlayer);
    for(let i = 0 ; i < playerPositions.length ; i++){
        if(searchPlayer !== 1){
            console.log(`Tìm thấy cầu thủ ở vị trí ${findPlayer} có chỉ số index : ${searchPlayer}`);
            
        }
    }
}
console.log(`Đội bóng hiện tại (${club} cầu thủ)`);
printTeamRoster();

let findPlayer = prompt("Nhập vị trí của cầu thủ cần tìm ");
findPlayersByPosition(findPlayer);