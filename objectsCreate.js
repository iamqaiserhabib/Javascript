//1.Object literals {}
const user = {
    name: 'Micheal',
    age: 25,
    country: 'USA',
    Occupation: 'Engineer'
};
console.log(user.Occupation);
console.log(user.name);

//2.Constructor function:
function car(brand, modal, price){
    this.brand = brand;
    this.modal = modal;
    this.price = price;
};
const c1 = new car('BMW','520d', 540000000);
console.log(c1.brand+" "+ c1.modal);

//3.Class style:
class Customer{
    constructor(name, product){
        this.name = name;
        this.product = product;
    }

    addToCart(){
        console.log(`${this.product} added to cart`);
    }
}
//instance of the class:
const cust1 = new Customer("Qaiser", "Apple Macbook Pro");
cust1.addToCart();
console.log(cust1.name);
console.log(cust1.product);

//4.Object.create():
const employeePrototype = {
    printInfo:function(){
        console.log(`hello, emp name is ${this.name}`);
    }
};
const e1 = Object.create(employeePrototype);
e1.name = "Tome";
e1.printInfo();

//5. Using Factory Functions: returns an object
function createDepartment(deptName, hod){
    return{
        deptName: deptName,
        hod: hod,
        getDepartmentInfo:function(){
            console.log(`hello, dept name is ${this.deptName} and hod is ${this.hod}`);
        }
    }
};
const dept1 = createDepartment('Physics', 'R C Doc');
const dept2 = createDepartment('Chemistry', 'R C Roc');
dept1.getDepartmentInfo();
dept2.getDepartmentInfo();
