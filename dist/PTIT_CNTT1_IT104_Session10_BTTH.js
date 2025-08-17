"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline-sync"));
class Passenger {
    constructor(name, passport) {
        this.passengerId = Passenger.nextId++;
        this.name = name;
        this.passportNumber = passport;
    }
    getDetails() {
        return `ID: ${this.passengerId}, Họ tên: ${this.name}, Hộ chiếu: ${this.passportNumber}`;
    }
}
Passenger.nextId = 1;
class Flight {
    constructor(fn, o, d, t, c) {
        this.bookedSeats = 0;
        this.flightNumber = fn;
        this.origin = o;
        this.destination = d;
        this.departureTime = t;
        this.capacity = c;
    }
    bookSeat() { if (!this.isFull())
        this.bookedSeats++; }
    isFull() { return this.bookedSeats >= this.capacity; }
}
class DomesticFlight extends Flight {
    calculateBaggageFee(weight) { return weight * 50000; }
}
class InternationalFlight extends Flight {
    calculateBaggageFee(weight) { return weight * 10; }
}
class Booking {
    constructor(p, f, n, price) {
        this.bookingId = Booking.nextId++;
        this.passenger = p;
        this.flight = f;
        this.numberOfTickets = n;
        this.totalCost = n * price;
    }
    getDetails() {
        return `Mã vé ${this.bookingId}: ${this.passenger.name} - Chuyến bay ${this.flight.flightNumber} - Vé: ${this.numberOfTickets} - Tổng tiền: ${this.totalCost}`;
    }
}
Booking.nextId = 1;
class Repo {
    constructor() {
        this.items = [];
    }
    add(item) { this.items.push(item); }
    getAll() { return this.items; }
    find(pred) { return this.items.find(pred); }
    remove(pred) { this.items = this.items.filter(i => !pred(i)); }
}
const passengers = new Repo();
const flights = new Repo();
const bookings = new Repo();
while (true) {
    console.log("\n=== HỆ THỐNG QUẢN LÝ HÃNG HÀNG KHÔNG ===");
    console.log("1. Thêm hành khách");
    console.log("2. Thêm chuyến bay");
    console.log("3. Tạo đặt vé");
    console.log("4. Hủy đặt vé");
    console.log("5. Liệt kê chuyến bay còn chỗ");
    console.log("6. Liệt kê vé theo hành khách");
    console.log("7. Tính tổng doanh thu");
    console.log("8. Đếm số chuyến bay theo loại");
    console.log("9. Cập nhật giờ bay");
    console.log("10. Danh sách hành khách theo chuyến");
    console.log("0. Thoát");
    const ch = readline.questionInt("Chọn chức năng: ");
    switch (ch) {
        case 1:
            passengers.add(new Passenger(readline.question("Nhập họ tên: "), readline.question("Nhập số hộ chiếu: ")));
            console.log("Đã thêm hành khách!");
            break;
        case 2:
            const type = readline.question("Loại chuyến bay (noi dia/quoc te): ");
            const f = type === "noi dia"
                ? new DomesticFlight(readline.question("Mã chuyến bay: "), readline.question("Nơi đi: "), readline.question("Nơi đến: "), new Date(readline.question("Thời gian (YYYY-MM-DD HH:MM): ")), readline.questionInt("Sức chứa: "))
                : new InternationalFlight(readline.question("Mã chuyến bay: "), readline.question("Nơi đi: "), readline.question("Nơi đến: "), new Date(readline.question("Thời gian (YYYY-MM-DD HH:MM): ")), readline.questionInt("Sức chứa: "));
            flights.add(f);
            console.log("Đã thêm chuyến bay!");
            break;
        case 3:
            const pid = readline.questionInt("Nhập ID hành khách: ");
            const passenger = passengers.find(p => p.passengerId === pid);
            const fn = readline.question("Nhập mã chuyến bay: ");
            const flight = flights.find(f => f.flightNumber === fn);
            if (!passenger || !flight) {
                console.log("Không tìm thấy!");
                break;
            }
            const n = readline.questionInt("Số vé: ");
            const price = readline.questionInt("Giá vé: ");
            if (flight.bookedSeats + n > flight.capacity) {
                console.log("Không đủ ghế!");
                break;
            }
            for (let i = 0; i < n; i++)
                flight.bookSeat();
            const booking = new Booking(passenger, flight, n, price);
            bookings.add(booking);
            console.log("Đặt vé thành công:", booking.getDetails());
            break;
        case 4:
            const bid = readline.questionInt("Nhập mã đặt vé: ");
            bookings.remove(b => b.bookingId === bid);
            console.log("Đã hủy đặt vé!");
            break;
        case 5:
            const o = readline.question("Nơi đi: ");
            const d = readline.question("Nơi đến: ");
            flights.getAll()
                .filter(f => f.origin === o && f.destination === d && !f.isFull())
                .forEach(f => console.log(`${f.flightNumber} - Ghế còn: ${f.capacity - f.bookedSeats}`));
            break;
        case 6:
            const pid2 = readline.questionInt("Nhập ID hành khách: ");
            bookings.getAll()
                .filter(b => b.passenger.passengerId === pid2)
                .forEach(b => console.log(b.getDetails()));
            break;
        case 7:
            const revenue = bookings.getAll().reduce((s, b) => s + b.totalCost, 0);
            console.log("Tổng doanh thu:", revenue);
            break;
        case 8:
            const counts = flights.getAll().reduce((acc, f) => {
                if (f instanceof DomesticFlight)
                    acc.noidia++;
                else if (f instanceof InternationalFlight)
                    acc.quocte++;
                return acc;
            }, { noidia: 0, quocte: 0 });
            console.log("Chuyến bay nội địa:", counts.noidia, " | Quốc tế:", counts.quocte);
            break;
        case 9:
            const fn2 = readline.question("Nhập mã chuyến bay: ");
            const fl = flights.find(f => f.flightNumber === fn2);
            if (fl) {
                fl.departureTime = new Date(readline.question("Nhập giờ mới (YYYY-MM-DD HH:MM): "));
                console.log("Đã cập nhật giờ bay!");
            }
            break;
        case 10:
            const fn3 = readline.question("Nhập mã chuyến bay: ");
            bookings.getAll()
                .filter(b => b.flight.flightNumber === fn3)
                .map(b => b.passenger.getDetails())
                .forEach(d => console.log(d));
            break;
        case 0:
            console.log("Thoát chương trình!");
            process.exit();
    }
}
