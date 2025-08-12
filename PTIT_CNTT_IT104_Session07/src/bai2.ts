class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;
    constructor(name: string, speed: number, id: number){
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(){
        return this.speed -= 10;
    }
    speedUp(){
        return this.speed += 10;
    }
    showSpeed (){
        return this.speed;
    }
}
class Bicycle extends Vehicle {
    gear: number;
    constructor(name: string, speed: number, id: number, gear: number){
        super(name, speed, id);
        this.gear = gear;
    }
    getGear(){
        return this.gear;
    }
}
const bicycle = new Bicycle("Fixed", 30, 0, 5);
bicycle.slowDown();
console.log("Speed after slow down: ", bicycle.showSpeed());
bicycle.speedUp();
console.log("Speed after speed up: ", bicycle.showSpeed());