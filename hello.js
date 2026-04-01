const person = {
    age: 28,
    name: 'bob',
    isstudent: true,
    greet() {
        return `Hi, I am ${this.name} and I am ${this.age} years old. Yes, he is a student: ${this.isstudent}`;
    }

}

console.log(person.greet());