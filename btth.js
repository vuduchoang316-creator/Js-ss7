let choice;

const players = [];
const goals = [];

/**
 * @description Hàm thêm thông tin cầu thủ kèm theo bàn thắng;
 * @param {*} playerName Tên cầu thủ
 * @param {*} goal Số bàn thắng cảu cầu thủ đó 
 */
const addPLayer = (playerName, goal) => {

    players.push(playerName);
    goals.push(goal);
}

/**
 * @description In ra danh sách cầu thủ và bàn thắng của họ
 */
const showSquad = () => {
    //duyệt qua mamngr bất kì luôn có số lượng phần tử bằng nhau

    if (players.length === goals.length) {
        for (let i = 0; i < players.length; i++) {
            console.log(`${i + 1}. ${players[i]} - ${goals[i]}`);
        }
    } else {
        alert("Lỗi , dữ liệu không hợp lệ")
    }
}

const getTotalGoal = () => {
    let total = 0;
    for (let j = 0; j < goals.length; j++) {
        total += goals[j]
    }
    return total;
}

/**
 * @description Tìm kiếm cầu thủ ghi nhiều bàn thắng nhất 
 * @returns cầu thủ có số bàn thắng lớn nhất
 */
const findMostGoal = () => {
    let max = goals[0];
    let maxIndex = 0;
    for (let i = 0; i < goals.length; i++) {
        if (goals[i] >= max) {
            max = goals[i];

            maxIndex = i;
        } 
    }
     return players[maxIndex];
}
do {
    choice = +prompt(
        `
        --- QUẢN LÝ ĐỘI BÓNG ---
        1. Nhập cầu thủ mới
        2. Xem danh sách đội hình
        3. Xem thành tích toàn đội
        4. Tìm Vua phá lưới
        0. Thoát
        `
    );

    switch (choice) {
        case 1:
            const playerName = prompt("Nhập tên cầu thủ");
            const goal = +prompt("Nhập số bàn thắng");
            addPLayer(playerName,goal);
            alert("Thêm thông tin cầu thủ thành công");
            break;
        case 2:
            showSquad();
            alert("Hiển thị thành công");
            break;
        case 3:
            const total_1 = getTotalGoal();
            console.log(`Tổng số bàn thắng của toàn đội : ${total_1}`);

            break;
        case 4:
            const goat = findMostGoal();
            console.log(`Cầu thủ có số bàn thắng cap nhất là : ${goat}`);
            break;
        case 0:
            break;

        default:
            alert("Lựa chọn không hợp lệ. Vui lòng chọn nhập lại");
            break;
    }

} while (choice !== 0);