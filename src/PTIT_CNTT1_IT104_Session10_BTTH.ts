import * as readline from "readline-sync";

class Passenger {
  static nextId = 1;
  passengerId: number;
  name: string;
  passportNumber: string;
  constructor(name: string, passport: string) {
    this.passengerId = Passenger.nextId++;
    this.name = name;
    this.passportNumber = passport;
  } 
  getDetails(): string {
    return `ID: ${this.passengerId}, Ten: ${this.name}, Ho chieu: ${this.passportNumber}`;
  }
}

abstract class Flight {
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: Date;
  capacity: number;
  bookedSeats: number = 0;
  constructor(fn: string, o: string, d: string, t: Date, c: number) {
    this.flightNumber = fn; this.origin = o; this.destination = d; this.departureTime = t; this.capacity = c;
  }
  bookSeat(): void { if (!this.isFull()) this.bookedSeats++; }
  isFull(): boolean { return this.bookedSeats >= this.capacity; }
  abstract calculateBaggageFee(weight: number): number;
}
class DomesticFlight extends Flight {
  calculateBaggageFee(weight: number): number { return weight * 50000; }
}
class InternationalFlight extends Flight {
  calculateBaggageFee(weight: number): number { return weight * 10; }
}

class Booking {
  static nextId = 1;
  bookingId: number;
  passenger: Passenger;
  flight: Flight;
  numberOfTickets: number;
  totalCost: number;
  constructor(p: Passenger, f: Flight, n: number, price: number) {
    this.bookingId = Booking.nextId++;
    this.passenger = p; this.flight = f; this.numberOfTickets = n;
    this.totalCost = n * price;
  }
  getDetails(): string {
    return `Ma ve ${this.bookingId}: ${this.passenger.name} - Chuyen bay ${this.flight.flightNumber} - Ve: ${this.numberOfTickets} - Tong tien: ${this.totalCost}`;
  }
}

class Repo<T> {
  items: T[] = [];
  add(item: T): void { this.items.push(item); }
  getAll(): T[] { return this.items; }
  find(pred: (i: T) => boolean): T | undefined { return this.items.find(pred); }
  remove(pred: (i: T) => boolean): void { this.items = this.items.filter(i => !pred(i)); }
}

const passengers = new Repo<Passenger>();
const flights = new Repo<Flight>();
const bookings = new Repo<Booking>();

while (true) {
  console.log("\n=== HE THONG QUAN LY HANG HANG KHONG ===");
  console.log("1. Them hanh khach");
  console.log("2. Them chuyen bay");
  console.log("3. Tao dat ve");
  console.log("4. Huy dat ve");
  console.log("5. Liet ke chuyen bay con cho");
  console.log("6. Liet ke ve theo hanh khach");
  console.log("7. Tinh tong doanh thu");
  console.log("8. Dem so chuyen bay theo loai");
  console.log("9. Cap nhat gio bay");
  console.log("10. Danh sach hanh khach theo chuyen");
  console.log("0. Thoat");
  const ch = readline.questionInt("Chon chuc nang: ");

  switch (ch) {
    case 1:
      passengers.add(new Passenger(
        readline.question("Nhap ho ten: "),
        readline.question("Nhap so ho chieu: ")
      ));
      console.log("Da them hanh khach!");
      break;

    case 2:
      const type = readline.question("Loai chuyen bay (noi dia/quoc te): ");
      const f = type === "noi dia"
        ? new DomesticFlight(
            readline.question("Ma chuyen bay: "),
            readline.question("Noi di: "),
            readline.question("Noi den: "),
            new Date(readline.question("Thoi gian (YYYY-MM-DD HH:MM): ")),
            readline.questionInt("Suc chua: ")
          )
        : new InternationalFlight(
            readline.question("Ma chuyen bay: "),
            readline.question("Noi di: "),
            readline.question("Noi den: "),
            new Date(readline.question("Thoi gian (YYYY-MM-DD HH:MM): ")),
            readline.questionInt("Suc chua: ")
          );
      flights.add(f);
      console.log("Da them chuyen bay!");
      break;

    case 3:
      const pid = readline.questionInt("Nhap ID hanh khach: ");
      const passenger = passengers.find(p => p.passengerId === pid);
      const fn = readline.question("Nhap ma chuyen bay: ");
      const flight = flights.find(f => f.flightNumber === fn);
      if (!passenger || !flight) { console.log("Khong tim thay!"); break; }
      const n = readline.questionInt("So ve: ");
      const price = readline.questionInt("Gia ve: ");
      if (flight.bookedSeats + n > flight.capacity) { console.log("Khong du ghe!"); break; }
      for (let i = 0; i < n; i++) flight.bookSeat();
      const booking = new Booking(passenger, flight, n, price);
      bookings.add(booking);
      console.log("Dat ve thanh cong:", booking.getDetails());
      break;

    case 4:
      const bid = readline.questionInt("Nhap ma dat ve: ");
      bookings.remove(b => b.bookingId === bid);
      console.log("Da huy dat ve!");
      break;

    case 5:
      const o = readline.question("Noi di: ");
      const d = readline.question("Noi den: ");
      flights.getAll()
        .filter(f => f.origin === o && f.destination === d && !f.isFull())
        .forEach(f => console.log(`${f.flightNumber} - Ghe con: ${f.capacity - f.bookedSeats}`));
      break;

    case 6:
      const pid2 = readline.questionInt("Nhap ID hanh khach: ");
      bookings.getAll()
        .filter(b => b.passenger.passengerId === pid2)
        .forEach(b => console.log(b.getDetails()));
      break;

    case 7:
      const revenue = bookings.getAll().reduce((s, b) => s + b.totalCost, 0);
      console.log("Tong doanh thu:", revenue);
      break;

    case 8:
      const counts = flights.getAll().reduce((acc, f) => {
        if (f instanceof DomesticFlight) acc.noidia++;
        else if (f instanceof InternationalFlight) acc.quocte++;
        return acc;
      }, { noidia: 0, quocte: 0 });
      console.log("Chuyen bay noi dia:", counts.noidia, " | Quoc te:", counts.quocte);
      break;

    case 9:
      const fn2 = readline.question("Nhap ma chuyen bay: ");
      const fl = flights.find(f => f.flightNumber === fn2);
      if (fl) {
        fl.departureTime = new Date(readline.question("Nhap gio moi (YYYY-MM-DD HH:MM): "));
        console.log("Da cap nhat gio bay!");
      }
      break;

    case 10:
      const fn3 = readline.question("Nhap ma chuyen bay: ");
      bookings.getAll()
        .filter(b => b.flight.flightNumber === fn3)
        .map(b => b.passenger.getDetails())
        .forEach(d => console.log(d));
      break;

    case 0:
      console.log("Thoat chuong trinh!"); process.exit();
  }
}
