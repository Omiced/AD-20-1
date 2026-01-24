const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

describe("Probando la funcion add, que suma dos numeros",() => {

    test('findBy Email user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user); 
    const foundUser = userController.findByEmail("santiago@generation.org");    
    expect(foundUser.email).toBe("santiago@generation.org");
  });

  test('findBy Email user to userController', () => {    
    let user = new User(2050,"Roberto", "roberto@generation.org");
    userController.add(user); 
    const foundUser = userController.findByEmail("roberto@generation.org");    
    expect(foundUser.email).toBe("roberto@generation.org");
  });


})


describe("Probando la funcion add, que suma dos numeros",() => {

    
  test('findById user to userController', () => {    
      let user = new User(1234,"Santiago", "santiago@generation.org");
      userController.add(user); 
      userController.findByEmail(user)
      const foundUser = userController.findById(1234);
      expect(foundUser.id).toBe(1234);
    });

  test('findById user to userController', () => {    
      let user = new User(5678,"Martina", "Martina@generation.org");
      userController.add(user); 
      userController.findByEmail(user)
      const foundUser = userController.findById(5678);
      expect(foundUser.id).toBe(5678);
    });

})

